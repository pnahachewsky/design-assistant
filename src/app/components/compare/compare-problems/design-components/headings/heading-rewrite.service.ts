import { inject, Injectable } from '@angular/core';

import { OpenRouterService } from '../../../../../services/ai/openrouter.service';
import { AiPromptService } from '../../../../../services/ai/prompt.service';

import { hashString } from '../../../../../utilities/html/hash.util';
import { getUrlLang } from '../../../../../utilities/html/link.util';

import type { HeadingIssuesReport } from '../../../../../common/data.model';
import { PagePromptKey } from '../../../../../common/prompts/_prompt.enum';

import { PagePrompts } from '../../../../../common/prompts/page.prompts';
import { inspectHeadings } from './heading-analysis';
import { runHeadingRequests } from './heading-requests';
import { acceptChanges, planHeadingEdits, reconcileLevels, type Edit } from './heading-rewrite';
import { HeadingUsage } from './heading-usage';

@Injectable({ providedIn: 'root' })
export class HeadingRewriteService {
  private readonly router = inject(OpenRouterService);
  private readonly prompts = inject(AiPromptService);

  async rewrite(path: string, html: string, report: HeadingIssuesReport, model: string, isCurrent: () => boolean) {
    if (report.analyzedHtmlHash !== hashString(html)) return;
    const doc = inspectHeadings(html);
    const { edits, targets, skips, sync, advisory } = planHeadingEdits(doc, report.findings);
    const usage = new HeadingUsage();
    const sections = doc.analysis.sections;
    let rejected = 0;
    const run = await runHeadingRequests(targets, sections, getUrlLang(path) ?? 'same as page', false, isCurrent, async (payload, batch, _i, canRetry) => {
      const messages = this.prompts.composeMessages(PagePrompts[PagePromptKey.Headings], payload);
      usage.request(payload, messages[0].content);
      const response = await this.router.sendMessages(messages, model, 0, 'paid', 'heading-rewrite');
      usage.response(response);
      const choice = response.choices?.[0];
      if (!choice || (choice.finish_reason && choice.finish_reason !== 'stop')) throw new Error('Incomplete heading rewrite');

      rejected += acceptChanges(choice.message.content, batch, edits, canRetry);
    });
    usage.log('rewrite', model, run.batches + (run.mode === 'fallback' ? 1 : 0), run.mode);
    if (!isCurrent()) return;
    const failed = run.failed;
    rejected += reconcileLevels(doc, edits, skips);
    const { applyHeadingEdits } = await import('./heading-source');
    const result = applyHeadingEdits(html, doc, edits, sync);
    return { ...result, advisory, failed, rejected: rejected + result.skipped };
  }
}
