import { inject, Injectable, signal } from '@angular/core';

import { TranslateService } from '@ngx-translate/core';

import { MessageService } from 'primeng/api';

import { OpenRouterService } from '../../../../../services/ai/openrouter.service';
import { AiPromptService } from '../../../../../services/ai/prompt.service';
import { ProjectStateService } from '../../../../../services/project-state.service';

import { hashString } from '../../../../../utilities/html/hash.util';
import { getUrlLang } from '../../../../../utilities/html/link.util';

import { HeadingIssuesReport } from '../../../../../common/data.model';

import { mergeHeadingFindings, parseHeadingFindings } from './heading-ai';
import { analyzeHeadings, rules } from './heading-analysis';
import { runHeadingRequests } from './heading-requests';
import { headingReviews } from './heading-reviews';
import { HeadingUsage } from './heading-usage';

@Injectable({ providedIn: 'root' })
export class HeadingAnalysisService {
  private readonly project = inject(ProjectStateService);
  private readonly router = inject(OpenRouterService);
  private readonly prompts = inject(AiPromptService);
  private readonly pending = new Map<string, Promise<void>>();
  private readonly progress = signal<Partial<Record<string, { current: number; total: number }>>>({});
  private readonly messages = inject(MessageService);
  private readonly translate = inject(TranslateService);

  getReport(path: string) {
    return path ? this.project.getHeadingIssuesReport(path) : null;
  }

  setIncluded(path: string, include: boolean, target?: HeadingIssuesReport['findings'][number]): void {
    const report = this.getReport(path);
    if (!report) return;
    let changed = false;
    const findings = report.findings.map((finding) => {
      // Older reports have no include flag and default to selected.
      if ((target && finding !== target) || (finding.include !== false) === include) return finding;
      changed = true;
      return { ...finding, include };
    });
    if (changed) this.project.setHeadingIssuesReport(path, { ...report, findings });
  }

  private key(path: string) {
    return JSON.stringify([this.project.getProject().id, path]);
  }

  getProgress(path: string) {
    return this.progress()[this.key(path)];
  }

  async analyze(path: string, html: string, model: string, force = false): Promise<void> {
    const key = this.key(path);
    const active = this.pending.get(key);
    if (active) return active;
    if (!path || !html.trim() || (!force && this.getReport(path))) return;
    const task = this.run(key, path, html, model).finally(() => {
      this.pending.delete(key);
      this.progress.update((state) => {
        const next = { ...state };
        delete next[key];
        return next;
      });
    });
    this.pending.set(key, task);
    return task;
  }

  private async run(key: string, path: string, html: string, model: string) {
    const { sections, ...local } = analyzeHeadings(html);
    const report: HeadingIssuesReport = { ...local, analyzedHtmlHash: hashString(html) };
    const usage = new HeadingUsage();
    const results: HeadingIssuesReport['findings'][] = [];
    const models = new Set<string>();
    let failed = 0;
    let partial = 0;
    let rejectedFindings = 0;
    const longSections = new Set(local.findings.flatMap((f) => (f.category === rules.long.category && f.heading ? [f.heading.index] : [])));
    const reviews = headingReviews(sections, longSections);
    let next = 0,
      batches = 0,
      planned = 0;
    let blocked = false;
    const current = () => key === this.key(path) && !blocked;
    const progress = reviews.map(() => ({ current: 0, total: 1 }));
    const update = () =>
      this.progress.update((state) => ({ ...state, [key]: progress.reduce((sum, p) => ({ current: sum.current + p.current, total: sum.total + p.total }), { current: 0, total: 0 }) }));
    const worker = async () => {
      while (current() && next < reviews.length) {
        const index = next++;
        const review = reviews[index];
        const passUsage = new HeadingUsage();
        const findings: HeadingIssuesReport['findings'][] = [];
        const run = await runHeadingRequests(
          review.items,
          sections,
          getUrlLang(path) ?? 'same as page',
          true,
          current,
          async (payload, batch, i, canRetry) => {
            const messages = this.prompts.composeMessages(review.prompt, payload);
            usage.request(payload, messages[0].content);
            passUsage.request(payload, messages[0].content);
            const response = await this.router.sendMessages(messages, model, 0, 'paid', 'heading-analysis / ' + review.name).catch((error) => {
              if ([0, 401, 402, 403, 429].includes(Number(error?.status))) blocked = true;
              throw error;
            });
            passUsage.response(response);
            usage.response(response);

            const choice = response.choices?.[0];
            if (!choice || (choice.finish_reason && choice.finish_reason !== 'stop')) throw new Error(`Incomplete heading analysis: ${choice?.finish_reason ?? 'no choice'}`);
            const parsed = parseHeadingFindings(choice.message.content, batch, review.checks);
            if (canRetry && parsed.rejected.length && !parsed.findings.length) throw new Error('No valid heading findings');
            if (parsed.rejected.length) {
              rejectedFindings += parsed.rejected.length;
              if (parsed.findings.length) partial++;
              else failed++;
              const details = parsed.rejected.map(({ position, reasons }) => `#${position} ${reasons.join('; ')}`).join(' | ');
              console.info(`[Headings] ${review.name} batch ${i + 1} · kept ${parsed.findings.length} · rejected ${parsed.rejected.length} · ${details.replace(/\s+/g, ' ')} · ${response.id}`);
            }

            findings[i] = parsed.findings;
            models.add(response.model || model);
          },
          (current, total) => {
            progress[index] = { current, total };
            update();
          },
        );
        results[index] = findings.flat();
        batches += run.batches;
        failed += run.failed;
        const requests = run.batches + (run.mode === 'fallback' ? 1 : 0);
        planned += requests;
        passUsage.log('analysis', model, requests, run.mode, review.name);
      }
    };
    update();
    await Promise.all(Array.from({ length: Math.min(3, reviews.length) }, worker));
    if (key !== this.key(path)) return;
    const unsent = reviews.length - next;
    failed += unsent;
    batches += unsent;
    usage.log('analysis', model, planned + unsent, 'targeted');
    mergeHeadingFindings(report, results.flat());
    for (const finding of report.findings) finding.include = true;
    report.ai = { batches, failed, partial, rejectedFindings, models: [...models], analyzedAt: new Date().toISOString() };
    const stored = this.project.setHeadingIssuesReport(path, report);
    if (!stored || !(await this.project.saveProject())) this.showSaveError();
  }

  async clear(path: string): Promise<void> {
    if (!path || this.pending.has(this.key(path)) || !this.project.clearIssueReport(path, 'headings')) return;
    if (!(await this.project.saveProject())) this.showSaveError();
  }

  private showSaveError(): void {
    this.messages.add({
      severity: 'error',
      summary: this.translate.instant('common.error'),
      detail: this.translate.instant('problems.headings.saveError'),
      sticky: true,
    });
  }
}
