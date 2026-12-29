import { marker } from '@colsen1991/ngx-translate-extract-marker';

import type { HeadingIssuesReport } from '../../../../../common/data.model';

import type { HeadingSection } from './heading-analysis';

const categories = {
  vague: marker('problems.headings.ai.vague'),
  misleading: marker('problems.headings.ai.misleading'),
  hierarchy: marker('problems.headings.ai.hierarchy'),
  context: marker('problems.headings.ai.context'),
  parallel: marker('problems.headings.ai.parallel'),
  missing: marker('problems.headings.ai.missing'),
  unnecessary: marker('problems.headings.ai.unnecessary'),
  sequence: marker('problems.headings.ai.sequence'),
  wordiness: marker('problems.headings.ai.wordiness'),
  terminology: marker('problems.headings.ai.terminology'),
  capitalization: marker('problems.headings.ai.capitalization'),
};
const rank = ['high', 'medium', 'low'];
type Finding = HeadingIssuesReport['findings'][number];
const maxChars = 16000;
const maxSections = 24;

// Keep the outline compact and repeat the parent title when a long section spans batches.
export function headingBatches(sections: HeadingSection[]) {
  const batches: HeadingSection[][] = [];
  let batch: HeadingSection[] = [];
  let size = 0;
  for (const section of sections) {
    let remaining = section.content;
    do {
      let end = maxChars - 500;
      if (remaining.length > end) {
        const boundary = remaining.lastIndexOf('\n', end);
        if (boundary > end / 2) end = boundary;
        else if (remaining.lastIndexOf(' ', end) > end / 2) end = remaining.lastIndexOf(' ', end);
      }
      const part = { ...section, text: section.text.slice(0, 400), content: remaining.slice(0, end) };
      const length = part.text.length + part.content.length;
      if (batch.length && (size + length > maxChars || batch.length >= maxSections || batch.at(-1)?.index === part.index)) {
        batches.push(batch);
        batch = [];
        size = 0;
      }
      batch.push(part);
      size += length;
      remaining = remaining.slice(end);
    } while (remaining);
  }
  if (batch.length) batches.push(batch);
  return batches;
}

export function headingOutline(sections: HeadingSection[], batch: HeadingSection[]) {
  const first = sections.findIndex((h) => h.index === batch[0].index);
  const last = first + batch.length - 1;
  const outline = sections.map((h) => [h.index, h.level, h.text.slice(0, 100)]);
  if (JSON.stringify(outline).length <= 10000) return outline;
  // For very large guides include the top-level outline, ancestors and nearby peers.
  const parents = new Map<number, number>();
  for (let i = 0; i < first; i++) {
    const level = sections[i].level;
    for (const depth of parents.keys()) if (depth >= level) parents.delete(depth);
    parents.set(level, i);
  }
  const nearby = new Set(parents.values());
  const context = outline.filter((_, i) => sections[i].level <= 2 || nearby.has(i) || (i >= first - 4 && i <= last + 4));
  if (JSON.stringify(context).length <= 10000) return context;
  return outline.filter((_, i) => nearby.has(i) || (i >= first - 4 && i <= last + 4));
}

function trimmed(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

export function parseHeadingFindings(content: string, batch: HeadingSection[]) {
  const data = JSON.parse(
    content
      .trim()
      .replace(/^\x60{3}(?:json)?\s*/i, '')
      .replace(/\s*\x60{3}$/, ''),
  );
  if (!Array.isArray(data?.findings)) throw new Error('Missing heading findings');
  const findings: Finding[] = [];
  const rejected: { position: number; reasons: string[] }[] = [];
  data.findings.forEach((item: unknown, offset: number) => {
    const position = offset + 1;
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      rejected.push({ position, reasons: ['Expected a finding object'] });
      return;
    }
    const row = item as Record<string, unknown>;
    const rawIndex = row['index'];
    const id = typeof rawIndex === 'string' && /^\d+$/.test(rawIndex.trim()) ? Number(rawIndex) : rawIndex;
    const section = batch.find((h) => h.index === id);
    const category = trimmed(row['category']).toLowerCase();
    const severity = trimmed(row['severity']).toLowerCase();
    const evidence = trimmed(row['evidence']);
    const recommendation = trimmed(row['recommendation']);
    const reasons: string[] = [];
    if (typeof id !== 'number' || !Number.isSafeInteger(id) || id < 1) reasons.push('Expected a positive integer heading index');
    else if (!section) reasons.push(`Heading index ${id} is outside this batch`);
    if (!Object.hasOwn(categories, category)) reasons.push(`Unknown or missing category: ${category.slice(0, 60)}`);
    if (!rank.includes(severity)) reasons.push(`Unknown or missing severity: ${severity.slice(0, 60)}`);
    if (!evidence) reasons.push('Expected non-empty evidence text');
    if (!recommendation) reasons.push('Expected non-empty recommendation text');
    if (!section || reasons.length) {
      rejected.push({ position, reasons });
      return;
    }
    const { index, level, text } = section;
    findings.push({
      heading: { index, level, text },
      category: categories[category as keyof typeof categories],
      severity,
      guidance: '',
      params: {},
      ai: { evidence, recommendation },
    });
  });
  return { findings, rejected };
}

export function mergeHeadingFindings(report: HeadingIssuesReport, findings: Finding[]) {
  const sorted = findings.sort((a, b) => rank.indexOf(a.severity) - rank.indexOf(b.severity) || a.heading!.index - b.heading!.index);
  const seen = new Set<string>();
  const chips = new Map<string, string>();
  const unique = sorted.filter((f) => {
    const key = JSON.stringify([f.heading!.index, f.category, f.ai!.evidence.toLowerCase()]);
    if (seen.has(key)) return false;
    seen.add(key);
    if (!chips.has(f.category)) chips.set(f.category, f.severity);
    return true;
  });
  report.findings.unshift(...unique);
  report.categories.unshift(...Array.from(chips, ([category, severity]) => ({ category, severity })));
  report.severity = rank.find((level) => report.categories.some((c) => c.severity === level)) ?? 'ok';
}
