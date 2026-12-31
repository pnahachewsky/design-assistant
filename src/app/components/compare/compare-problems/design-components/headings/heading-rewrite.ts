import type { HeadingIssuesReport } from '../../../../../common/data.model';

import { headingCategories as ai, redundantSuggestion } from './heading-ai';
import { editableLabel, rules, type HeadingDocument, type HeadingSection } from './heading-analysis';

export type Edit = { text?: string; level?: number };

type Finding = HeadingIssuesReport['findings'][number];
type Target = HeadingSection & { allowText: boolean; allowLevel: boolean; issues: { category: string; source?: number; evidence?: string }[]; parent?: number; parentText?: string };
const rename = new Set<string>([ai.vague, ai.misleading, ai.context, ai.parallel, ai.wordiness, ai.terminology, ai.capitalization, rules.duplicate.category]);

export function planHeadingEdits(doc: HeadingDocument, findings: Finding[]) {
  const edits = new Map<number, Edit>();
  const sync = new Set<number>();
  const skips = new Set<number>();
  const issues = new Map<number, Finding[]>();
  const parents = new Map<number, number | undefined>();
  const sections = new Map(doc.analysis.sections.map((section) => [section.index, section]));
  const stack: typeof doc.headings = [];
  let advisory = 0;
  for (const h of doc.headings) {
    if (sections.get(h.index)?.panel) {
      parents.set(h.index, stack.at(-1)?.index);
      continue;
    }
    while (stack.length && stack[stack.length - 1].level >= h.level) stack.pop();
    parents.set(h.index, stack.at(-1)?.index);
    stack.push(h);
  }
  const content = doc.headings.filter((h) => !h.toc);
  const blocked = new Set(findings.filter((f) => f.include === false && rename.has(f.category)).map((f) => f.heading?.index));
  for (const f of findings) {
    if (f.include === false) continue;
    const key = f.category;
    // Depth alone says nothing about whether the heading has the wrong parent.
    if (key === rules.deep.category) {
      advisory++;
      continue;
    }
    const subject = content.find((h) => h.index === f.heading?.index);
    if (!subject) {
      advisory++;
      continue;
    }
    const id = subject.index;
    const section = sections.get(id);
    if (section && f.ai && redundantSuggestion(key, f.ai.recommendation, section)) continue;
    if (key === rules.label.category) sync.add(id);
    else if (key === rules.skip.category) skips.add(id);
    else if (key === rules.punctuation.category) {
      const text = editableLabel(subject.element)?.data.trim();
      if (text && /[?!:;,]$/.test(text) && text.length > 1) edits.set(id, { text: text.slice(0, -1).trim() });
      else add(id, f);
    } else if (key === rules.duplicate.category) {
      for (const h of content.filter((h) => h.text.toLowerCase() === subject.text.toLowerCase())) add(h.index, f);
    } else if (key === ai.parallel) {
      // Only peers within the same parent may participate in the selected group.
      for (const h of content) {
        if (h.level === subject.level && h.level > 1 && parents.get(h.index) === parents.get(id) && (h.index === id || (!sections.get(h.index)?.panel && !blocked.has(h.index)))) add(h.index, f);
      }
    } else if (rename.has(key) || (key === ai.hierarchy && f.ai?.evidence.trim())) add(id, f);
    else advisory++;
  }
  function add(index: number, f: Finding) {
    if (!issues.has(index)) issues.set(index, []);
    issues.get(index)!.push(f);
  }
  const targets: Target[] = [];
  for (const section of doc.analysis.sections) {
    const selected = issues.get(section.index);
    if (!selected) continue;
    const h = doc.headings[section.index - 1];
    const label = editableLabel(h.element)?.data.trim();
    const allowText = !!label && selected.some((f) => rename.has(f.category) || f.category === rules.punctuation.category);
    const allowLevel = h.level > 1 && selected.some((f) => f.category === ai.hierarchy);
    if (!allowText && !allowLevel) {
      advisory++;
      continue;
    }
    // One decision per target, including when the source section spans multiple analysis batches.
    const excerpt = section.content.length > 3000 ? section.content.slice(0, 2200) + ' … ' + section.content.slice(-750) : section.content;
    const parent = parents.get(h.index);
    targets.push({
      ...section,
      content: excerpt,
      text: edits.get(h.index)?.text ?? label ?? h.text,
      allowText,
      allowLevel,
      parent,
      parentText: parent === undefined ? undefined : sections.get(parent)?.text,
      issues: selected.map((f) => {
        const source = f.category === ai.parallel ? f.heading?.index : undefined;
        // Saved reports may contain ready-made titles. Keep recommendations in the report only.
        const evidence = source && source !== section.index ? undefined : f.ai?.evidence;
        return { category: f.category.split('.').pop()!, source, evidence };
      }),
    });
  }
  return { targets, edits, sync, skips, advisory };
}

export function acceptChanges(raw: string, targets: Target[], edits: Map<number, Edit>, canRetry = false) {
  const data = JSON.parse(raw);
  if (!Array.isArray(data?.changes)) throw new Error('Invalid heading response');
  let rejected = 0;
  const seen = new Set<number>();
  for (const change of data.changes) {
    const target = targets.find((t) => t.index === change?.index);
    if (!target || seen.has(target.index) || (!('text' in change) && !('level' in change)) || Object.keys(change).some((key) => !['index', 'text', 'level'].includes(key))) {
      rejected++;
      continue;
    }
    const { text, level } = change;
    const id = target.index;
    const edit = { ...edits.get(id) };
    if (text !== undefined && text !== target.text) {
      const punctuationOnly = target.issues.every((issue) => issue.category === 'punctuation');
      if (
        !target.allowText ||
        typeof text !== 'string' ||
        !text.trim() ||
        /[<>\r\n]/.test(text) ||
        text.length > Math.max(target.text.length, 300) ||
        (punctuationOnly && text.trim() !== target.text.slice(0, -1).trim())
      ) {
        rejected++;
        continue;
      }
      edit.text = text.trim();
    }
    if (level !== undefined && level !== target.level) {
      if (!target.allowLevel || !Number.isInteger(level) || level < 2 || level > 6 || (level > target.level && !target.issues.some((issue) => issue.category === 'hierarchy'))) {
        rejected++;
        continue;
      }
      edit.level = level;
    }
    edits.set(id, edit);
    seen.add(id);
  }
  if (canRetry && rejected && !seen.size) throw new Error('No valid heading changes');
  return rejected;
}

// Compare the complete outline after all responses arrive. Restoring a title can
// expose another collision, so repeat until no further edits need rolling back.
function rejectSiblingCollisions(doc: HeadingDocument, edits: Map<number, Edit>) {
  const normalize = (text: string) =>
    text
      .normalize()
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/[.!?:;]+$/, '');
  let rejected = 0;
  while (true) {
    const groups = new Map<string, number[]>();
    const parents: { level: number; position: number }[] = [];
    for (const [position, h] of doc.outline.entries()) {
      const edit = h.index ? edits.get(h.index) : undefined;
      const level = edit?.level ?? h.level;
      while (parents.length && parents[parents.length - 1].level >= level) parents.pop();
      if (h.index) {
        const title = normalize(edit?.text ?? doc.headings[h.index - 1].text);
        const key = JSON.stringify([parents.at(-1)?.position, level, title]);
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key)!.push(h.index);
      }
      parents.push({ level, position });
    }
    let changed = false;
    for (const ids of groups.values()) {
      if (ids.length < 2) continue;
      for (const id of ids) {
        const edit = edits.get(id);
        if (!edit?.text || normalize(edit.text) === normalize(doc.headings[id - 1].text)) continue;
        delete edit.text;
        changed = true;
        rejected++;
      }
    }
    if (!changed) return rejected;
  }
}

// Validate against the whole outline, including protected headings and batch boundaries.
export function reconcileLevels(doc: HeadingDocument, edits: Map<number, Edit>, skips: Set<number>) {
  let rejected = 0;
  const { outline } = doc;
  const level = (h: (typeof outline)[number]) => (h.index ? (edits.get(h.index)?.level ?? h.level) : h.level);
  for (let i = 1; i < outline.length; i++) {
    const h = outline[i],
      prev = outline[i - 1];
    if (h.index && skips.has(h.index) && level(h) > level(prev) + 1) {
      edits.set(h.index, { ...edits.get(h.index), level: level(prev) + 1 });
    }
  }
  // Roll back changes that introduce a new gap or make an existing gap worse.
  for (let i = 1; i < outline.length; i++) {
    const h = outline[i],
      prev = outline[i - 1];
    if (level(h) - level(prev) <= Math.max(1, h.level - prev.level)) continue;
    const changed = level(h) > h.level ? h : prev;
    if (changed.index && edits.get(changed.index)?.level) {
      delete edits.get(changed.index)!.level;
      rejected++;
      i = Math.max(0, i - 2);
    }
  }
  return rejected + rejectSiblingCollisions(doc, edits);
}
