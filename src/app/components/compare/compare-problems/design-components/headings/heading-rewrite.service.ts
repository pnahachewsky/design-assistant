import { inject, Injectable } from '@angular/core';

import { OpenRouterService } from '../../../../../services/ai/openrouter.service';
import { AiPromptService } from '../../../../../services/ai/prompt.service';

import { hashString } from '../../../../../utilities/html/hash.util';
import { getUrlLang } from '../../../../../utilities/html/link.util';

import type { HeadingIssuesReport } from '../../../../../common/data.model';
import { PagePromptKey } from '../../../../../common/prompts/_prompt.enum';

import { PagePrompts } from '../../../../../common/prompts/page.prompts';
import { headingBatches, headingOutline } from './heading-ai';
import { HeadingUsage } from './heading-usage';
import { inspectHeadings } from './heading-analysis';
import { acceptChanges, planHeadingEdits, reconcileLevels } from './heading-rewrite';

@Injectable({ providedIn: 'root' })
export class HeadingRewriteService {
  private readonly router = inject(OpenRouterService);
  private readonly prompts = inject(AiPromptService);

  async rewrite(path: string, html: string, report: HeadingIssuesReport, model: string, isCurrent: () => boolean) {
    if (report.analyzedHtmlHash !== hashString(html)) return;
    const doc = inspectHeadings(html);
    const { edits, targets, skips, sync, advisory } = planHeadingEdits(doc, report.findings);
    const batches = headingBatches(targets);
    const usage = new HeadingUsage();
    const sections = doc.analysis.sections;
    let next = 0;
    let failed = 0;
    let rejected = 0;
    let stopped = false;
    const worker = async () => {
      while (!stopped && next < batches.length && isCurrent()) {
        const i = next++;
        const batch = batches[i];
        // Include the original neighbours even when none of them are editable.
        const first = sections.findIndex((s) => s.index === batch[0].index);
        const last = sections.findIndex((s) => s.index === batch[batch.length - 1].index);
        const input = { language: getUrlLang(path) ?? 'same as page', contextOutline: headingOutline(sections, sections.slice(first, last + 1)), sections: batch };
        try {
          const payload = JSON.stringify(input);
          const messages = this.prompts.composeMessages(PagePrompts[PagePromptKey.Headings], payload);
          usage.request(payload, messages[0].content);
          const response = await this.router.sendMessages(messages, model, 0, 'paid', 'heading-rewrite');
          usage.response(response);
          const choice = response.choices?.[0];
          if (!choice || (choice.finish_reason && choice.finish_reason !== 'stop')) throw new Error('Incomplete heading rewrite');
          rejected += acceptChanges(choice.message.content, batch, edits);
        } catch (error) {
          failed++;
          console.warn('[Headings] Rewrite batch failed', i + 1, error);
          if (error && typeof error === 'object' && 'status' in error && [0, 401, 402, 403, 429].includes(Number(error.status))) stopped = true;
        }
      }
    };
    await Promise.all(Array.from({ length: Math.min(3, batches.length) }, worker));
    usage.log('rewrite', model, batches.length);
    if (!isCurrent()) return;
    failed += batches.length - next;
    rejected += reconcileLevels(doc, edits, skips);
    const { applyHeadingEdits } = await import('./heading-source');
    const result = applyHeadingEdits(html, doc, edits, sync);
    return { ...result, advisory, failed, rejected: rejected + result.skipped };
  }
}
