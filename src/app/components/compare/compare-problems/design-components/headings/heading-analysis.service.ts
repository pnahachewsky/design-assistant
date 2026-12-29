import { inject, Injectable, signal } from '@angular/core';

import { TranslateService } from '@ngx-translate/core';

import { MessageService } from 'primeng/api';

import { OpenRouterService } from '../../../../../services/ai/openrouter.service';
import { ProjectStateService } from '../../../../../services/project-state.service';

import { hashString } from '../../../../../utilities/html/hash.util';
import { getUrlLang } from '../../../../../utilities/html/link.util';

import { HeadingIssuesReport } from '../../../../../common/data.model';
import { ProblemsPromptKey } from '../../../../../common/prompts/_prompt.enum';

import { ProblemPrompts } from '../../../../../common/prompts/problems.prompts';
import { headingBatches, headingOutline, mergeHeadingFindings, parseHeadingFindings } from './heading-ai';
import { analyzeHeadings } from './heading-analysis';

@Injectable({ providedIn: 'root' })
export class HeadingAnalysisService {
  private readonly project = inject(ProjectStateService);
  private readonly router = inject(OpenRouterService);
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
    const batches = headingBatches(sections);
    const findings: HeadingIssuesReport['findings'] = [];
    const models = new Set<string>();
    let failed = 0;
    let partial = 0;
    let rejectedFindings = 0;
    let consecutiveRequestFailures = 0;
    for (const [i, batch] of batches.entries()) {
      if (key !== this.key(path)) return;
      this.progress.update((state) => ({ ...state, [key]: { current: i + 1, total: batches.length } }));
      try {
        const input = { language: getUrlLang(path) ?? 'same as page', batch: i + 1, total: batches.length, outlineIndexLevelText: headingOutline(sections, batch), sections: batch };
        const response = await this.router.sendToAI(ProblemPrompts[ProblemsPromptKey.HeadingIssues], JSON.stringify(input), model);
        consecutiveRequestFailures = 0;
        const choice = response.choices?.[0];
        if (!choice || (choice.finish_reason && choice.finish_reason !== 'stop')) throw new Error(`Incomplete heading analysis: ${choice?.finish_reason ?? 'no choice'}`);
        const parsed = parseHeadingFindings(choice.message.content, batch);
        if (parsed.rejected.length) {
          rejectedFindings += parsed.rejected.length;
          if (parsed.findings.length) partial++;
          else failed++;
          console.warn('Heading findings rejected', { batch: i + 1, requestId: response.id, retained: parsed.findings.length, rejected: parsed.rejected });
        }
        findings.push(...parsed.findings);
        models.add(response.model || model);
      } catch (error) {
        failed++;
        console.warn('Heading analysis batch failed', i + 1, error);
        // An invalid model answer only affects its own batch. Avoid repeating blocked requests.
        if (error && typeof error === 'object' && 'status' in error) {
          consecutiveRequestFailures++;
          if ([0, 401, 402, 403, 429].includes(Number(error.status)) || consecutiveRequestFailures >= 2) {
            failed += batches.length - i - 1;
            break;
          }
        }
      }
    }
    if (key !== this.key(path)) return;
    mergeHeadingFindings(report, findings);
    for (const finding of report.findings) finding.include = true;
    report.ai = { batches: batches.length, failed, partial, rejectedFindings, models: [...models], analyzedAt: new Date().toISOString() };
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
