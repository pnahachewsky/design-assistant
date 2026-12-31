import { headingBatches, headingOutline } from './heading-ai';
import type { HeadingSection } from './heading-analysis';

// Local experiment guardrail on serialized user content, independent of provider token limits.
const maxPayloadBytes = 320_000;

export async function runHeadingRequests<T extends HeadingSection>(
  targets: T[],
  sections: HeadingSection[],
  language: string,
  analysis: boolean,
  current: () => boolean,
  request: (payload: string, batch: T[], index: number, canRetry: boolean) => Promise<void>,
  progress?: (completed: number, total: number) => void,
) {
  const batches = headingBatches(targets);
  const serialize = (batch: T[], index: number, total: number, contextOutline: string[]) =>
    JSON.stringify({
      language,
      ...(analysis ? { batch: index + 1, total, allowedIndexes: batch.map((s) => s.index) } : {}),
      ...(!analysis && { contextOutline }),
      sections: batch,
    });
  const blocked = (error: unknown) => error && typeof error === 'object' && 'status' in error && [0, 401, 402, 403, 429].includes(Number(error.status));
  let attempted = 0;
  // Each analysis pass needs its full target set. Rewrites start with local batches.
  if (analysis && targets.length && current()) {
    const payload = serialize(targets, 0, 1, []);
    if (new TextEncoder().encode(payload).length <= maxPayloadBytes) {
      progress?.(0, 1);
      attempted++;
      try {
        await request(payload, targets, 0, batches.length > 1);
        progress?.(1, 1);
        return { batches: 1, failed: 0, mode: 'single' };
      } catch (error) {
        if (blocked(error) || batches.length <= 1 || !current()) {
          console.warn('[Headings] Single request failed', error);
          return { batches: 1, failed: 1, mode: 'single' };
        }
        console.warn('[Headings] Single request failed, retrying in batches', error);
      }
    }
  }
  const mode = attempted ? 'fallback' : 'batched';
  let next = 0,
    completed = 0,
    failed = 0,
    consecutiveFailures = 0;
  let stopped = false;
  const worker = async () => {
    while (!stopped && next < batches.length && current()) {
      const i = next++;
      const batch = batches[i];
      const first = sections.findIndex((s) => s.index === batch[0].index);
      const last = sections.findIndex((s) => s.index === batch[batch.length - 1].index);
      const outline = analysis ? [] : headingOutline(sections, sections.slice(first, last + 1));
      try {
        await request(serialize(batch, i, batches.length, outline), batch, i, false);
        consecutiveFailures = 0;
      } catch (error) {
        failed++;
        console.warn('[Headings] Batch failed', i + 1, error);
        if (blocked(error) || (error && typeof error === 'object' && 'status' in error && ++consecutiveFailures >= 2)) stopped = true;
      }
      progress?.(++completed, batches.length);
    }
  };
  progress?.(0, batches.length);
  await Promise.all(Array.from({ length: Math.min(analysis ? 1 : 3, batches.length) }, worker));
  return { batches: batches.length, failed: failed + batches.length - next, mode };
}
