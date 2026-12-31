import type { OpenRouterResponse } from '../../../../../services/ai/openrouter.service';

import { environment } from '../../../../../../environments/environment';

// One instance per run, shared by its concurrent workers.
export class HeadingUsage {
  private readonly models = new Set<string>();
  private sent = 0;
  private measured = 0;
  private payloadCharacters = 0;
  private systemPromptCharacters = 0;
  private inputTokens = 0;
  private outputTokens = 0;
  private totalTokens = 0;

  request(payload: string, systemPrompt: string) {
    this.sent++;
    this.payloadCharacters += payload.length;
    this.systemPromptCharacters += systemPrompt.length;
  }

  response({ model, usage }: OpenRouterResponse) {
    if (model) this.models.add(model);
    if (usage?.prompt_tokens == null || usage.completion_tokens == null) return;
    this.measured++;
    this.inputTokens += usage.prompt_tokens;
    this.outputTokens += usage.completion_tokens;
    this.totalTokens += usage.total_tokens ?? usage.prompt_tokens + usage.completion_tokens;
  }

  log(stage: 'analysis' | 'rewrite', requestedModel: string, plannedBatches: number, mode: string, review?: string) {
    if (environment.production) return;
    console.info('[Headings] Usage summary', {
      stage,
      review,
      mode,
      requestedModel,
      models: [...this.models],
      plannedBatches,
      sentBatches: this.sent,
      batchesWithoutUsage: this.sent - this.measured,
      payloadCharacters: this.payloadCharacters,
      systemPromptCharacters: this.systemPromptCharacters,
      inputTokens: this.sent && !this.measured ? null : this.inputTokens,
      outputTokens: this.sent && !this.measured ? null : this.outputTokens,
      totalTokens: this.sent && !this.measured ? null : this.totalTokens,
    });
  }
}
