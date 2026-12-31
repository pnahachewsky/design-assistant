import { marker } from '@colsen1991/ngx-translate-extract-marker';

import type { HeadingIssuesReport } from '../../../../../common/data.model';

import type { HeadingSection } from './heading-analysis';

export const headingCategories = {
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
const maxOutlineChars = 2400;

// Keep the outline compact and repeat the parent title when a long section spans batches.
export function headingBatches<T extends HeadingSection>(sections: T[]) {
  const batches: T[][] = [];
  let batch: T[] = [];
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
  const outline = sections.map((h) => `H${h.level} ${h.text.slice(0, 100)}`);
  if (JSON.stringify(outline).length <= maxOutlineChars) return outline;
  // Reserve space for ancestors and nearby peers before adding wider page context.
  const parents = new Map<number, number>();
  for (let i = 0; i < first; i++) {
    const level = sections[i].level;
    for (const depth of parents.keys()) if (depth >= level) parents.delete(depth);
    parents.set(level, i);
  }
  const selected = new Set<number>();
  let remaining = maxOutlineChars - 2;
  function include(i: number) {
    if (!outline[i] || selected.has(i)) return;
    const cost = JSON.stringify(outline[i]).length + (selected.size ? 1 : 0);
    if (cost > remaining) return;
    selected.add(i);
    remaining -= cost;
  }
  parents.forEach(include);
  for (let offset = 1; offset <= 4; offset++) {
    include(first - offset);
    include(last + offset);
  }
  for (let i = first; i <= last; i++) include(i);
  sections.forEach((section, i) => {
    if (section.level <= 2) include(i);
  });
  return outline.filter((_, i) => selected.has(i));
}

const normalized = (text: string) => text.normalize().replace(/\s+/g, ' ').trim();

export function redundantSuggestion(category: string, recommendation: string, section: HeadingSection) {
  if (section.panel && category === headingCategories.unnecessary) return true;
  const text = normalized(recommendation);
  const proposed = text.match(/^(?:(?:change to|rename to|replace with|use|remplacer par|renommer en)\s*:?\s*)?["'“‘«](.+)["'”’»][.!]?$/iu);
  return normalized(proposed?.[1] ?? text) === normalized(section.text);
}

function trimmed(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

export function parseHeadingFindings(content: string, batch: HeadingSection[], allowed?: readonly string[]) {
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
    if (!Object.hasOwn(headingCategories, category) || (allowed && !allowed.includes(category))) reasons.push(`Unknown or missing category: ${category.slice(0, 60)}`);
    if (!rank.includes(severity)) reasons.push(`Unknown or missing severity: ${severity.slice(0, 60)}`);
    if (!evidence) reasons.push('Expected non-empty evidence text');
    if (!recommendation) reasons.push('Expected non-empty recommendation text');
    if (!section || reasons.length) {
      rejected.push({ position, reasons });
      return;
    }
    const key = headingCategories[category as keyof typeof headingCategories];
    if (redundantSuggestion(key, recommendation, section)) return;
    const { index, level, text } = section;
    findings.push({
      heading: { index, level, text },
      category: key,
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
  const recommendations = new Set<string>();
  const chips = new Map<string, string>();
  const unique = sorted.filter((f) => {
    const key = JSON.stringify([f.heading!.index, f.category, f.ai!.evidence.toLowerCase()]);
    const recommendation = JSON.stringify([f.heading!.index, normalized(f.ai!.recommendation)]);
    if (seen.has(key) || recommendations.has(recommendation)) return false;
    recommendations.add(recommendation);
    seen.add(key);
    if (!chips.has(f.category)) chips.set(f.category, f.severity);
    return true;
  });
  report.findings.unshift(...unique);
  report.categories.unshift(...Array.from(chips, ([category, severity]) => ({ category, severity })));
  report.severity = rank.find((level) => report.categories.some((c) => c.severity === level)) ?? 'ok';
}
