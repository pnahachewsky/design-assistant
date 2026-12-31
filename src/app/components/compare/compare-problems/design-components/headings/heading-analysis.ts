import { marker } from '@colsen1991/ngx-translate-extract-marker';

export const rules = {
  missing: { severity: 'high', category: marker('problems.headings.missing'), guidance: marker('problems.headings.missingAdvice') },
  multiple: { severity: 'medium', category: marker('problems.headings.multiple'), guidance: marker('problems.headings.multipleAdvice') },
  empty: { severity: 'high', category: marker('problems.headings.empty'), guidance: marker('problems.headings.emptyAdvice') },
  skip: { severity: 'high', category: marker('problems.headings.skip'), guidance: marker('problems.headings.skipAdvice') },
  deep: { severity: 'low', category: marker('problems.headings.deep'), guidance: marker('problems.headings.deepAdvice') },
  adjacent: { severity: 'low', category: marker('problems.headings.adjacent'), guidance: marker('problems.headings.adjacentAdvice') },
  punctuation: { severity: 'low', category: marker('problems.headings.punctuation'), guidance: marker('problems.headings.punctuationAdvice') },
  duplicate: { severity: 'medium', category: marker('problems.headings.duplicate'), guidance: marker('problems.headings.duplicateAdvice') },
  long: { severity: 'low', category: marker('problems.headings.long'), guidance: marker('problems.headings.longAdvice') },
  toc: { severity: 'low', category: marker('problems.headings.toc'), guidance: marker('problems.headings.tocAdvice') },
  broken: { severity: 'high', category: marker('problems.headings.broken'), guidance: marker('problems.headings.brokenAdvice') },
  label: { severity: 'medium', category: marker('problems.headings.label'), guidance: marker('problems.headings.labelAdvice') },
} as const;

type Rule = keyof typeof rules;
export type HeadingSection = { index: number; level: number; text: string; content: string; panel?: boolean };
type Heading = HeadingSection & { element: Element; words: number; toc: boolean };
type Finding = (typeof rules)[Rule] & {
  heading?: Pick<Heading, 'index' | 'level' | 'text'>;
  params: Record<string, string | number>;
  levels?: { level: number; count: number }[];
  depth?: number;
};
const selector = 'h1,h2,h3,h4,h5,h6';
const tocTitle = /^(on this page|table of contents|sur cette page|dans cette page|table des matières|sommaire)\s*:?$/i;
const normalize = (text: string) => text.normalize().replace(/\s+/g, ' ').trim();
const label = (element: Element) => normalize(element.textContent ?? '');

export type HeadingDocument = ReturnType<typeof inspectHeadings>;

// Only replace a single unambiguous text node. Keep nested anchors, icons and title context.
export function editableLabel(element: Element): Text | undefined {
  if (element.matches('[aria-label],[aria-labelledby]') || element.querySelector('button,input,select,textarea,script,style')) return;
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  let editable: Text | undefined;
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    if (!node.data.trim() || node.parentElement?.closest('.wb-inv,.sr-only,[hidden],[aria-hidden="true"],svg')) continue;
    if (editable) return;
    editable = node;
  }
  return editable;
}

export function analyzeHeadings(html: string) {
  return inspectHeadings(html).analysis;
}

export function inspectHeadings(html: string) {
  // Template content stays inert, including embedded scripts and remote resources.
  const template = document.createElement('template');
  template.innerHTML = html;
  const root = template.content.querySelector('main') ?? template.content;
  const headings: Heading[] = [];
  const links = new Map<number, Element[]>();
  const outline: { level: number; index?: number }[] = [];
  const findings: Finding[] = [];
  const byElement = new Map<Element, Heading>();
  const byText = new Map<string, Heading[]>();
  const deepLevels = new Map<number, Heading[]>();
  const categories = new Set<Rule>();
  function report(rule: Rule, heading?: Heading, params: Finding['params'] = {}) {
    categories.add(rule);
    // Keep live DOM elements out of the saved project.
    const location = heading && { index: heading.index, level: heading.level, text: heading.text };
    const finding: Finding = { ...rules[rule], heading: location, params };
    findings.push(finding);
    return finding;
  }

  // Ordinary CMS wrappers are transparent. A panel owns its headings only within its boundary.
  let current: Heading | undefined;
  let hasInterveningContent = false;
  let previousLevel = 0;
  function visit(node: Node, protectedContent = false) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (current && !protectedContent && !current.toc) {
        const text = node.textContent ?? '';
        current.words += text.match(/\S+/g)?.length ?? 0;
        current.content += text;
      }
      return;
    }
    if (!(node instanceof Element)) return;
    if (node.matches('script,style,noscript,template,.pagedetails,[hidden],[aria-hidden="true"]')) return;
    if (node.matches(selector)) {
      // Protected components still contribute to the outline between editable headings.
      const from = previousLevel;
      const level = Number(node.tagName[1]);
      previousLevel = level;
      if (protectedContent) {
        outline.push({ level });
        current = undefined;
        return;
      }
      const text = label(node);
      const toc = tocTitle.test(text) || !!node.closest('.mwsinpagetoc');
      // CMS wrappers can separate two headings without introducing any content.
      if (current && !current.toc && !toc && level > current.level && !current.words && !hasInterveningContent) {
        report('adjacent', current, { next: text });
      }
      hasInterveningContent = false;
      current = { index: headings.length + 1, text, level, element: node, words: 0, content: '', toc };
      if (from && level > from + 1) report('skip', current, { from, to: level, next: from + 1 });
      headings.push(current);
      outline.push({ level, index: current.index });
      byElement.set(node, current);
      return;
    }
    const protect = protectedContent || node.matches('.alert,form,table,details,figure,.gc-srvinfo');
    if (protect || node.matches('img:not([alt=""]),video,audio,iframe,object,embed,canvas,svg[role="img"],input,select,textarea,button')) {
      hasInterveningContent = true;
    }
    if (current && node.matches('p,div,li,br,dd,dt,section')) current.content += '\n';
    const enclosing = current;
    node.childNodes.forEach((child) => visit(child, protect));
    if ((node.classList.contains('panel') || (protect && !protectedContent)) && current !== enclosing) {
      current = enclosing;
      hasInterveningContent = true;
      if (current) current.content += '\n';
    }
  }
  root.childNodes.forEach((child) => visit(child));

  const titles = headings.filter((h) => h.level === 1);
  if (!titles.length && html.trim()) report('missing');
  if (titles.length > 1 && !(titles.length === 2 && root.querySelector('.gc-subway'))) report('multiple', titles[1], { count: titles.length });
  const mainSections = headings.filter((h) => h.level === 2 && !h.toc);
  const menus = headings.filter((h) => h.toc);
  if (!menus.length && mainSections.length > 2) report('toc', undefined, { count: mainSections.length });

  headings.forEach((h) => {
    if (!h.text && !h.element.getAttribute('aria-label')?.trim() && !h.element.querySelector('img[alt]:not([alt=""])')) report('empty', h);
    if (h.level >= 5) {
      if (!deepLevels.has(h.level)) deepLevels.set(h.level, []);
      deepLevels.get(h.level)!.push(h);
    }
    if (h.toc) return;
    if (/[.!?:;,]$/.test(h.text)) report('punctuation', h);
    if (h.words > 200) report('long', h, { count: h.words });
    const key = h.text.toLowerCase();
    if (key) {
      if (!byText.has(key)) byText.set(key, []);
      byText.get(key)!.push(h);
    }
  });

  for (const group of byText.values()) {
    if (group.length < 2) continue;
    const counts = new Map<number, number>();
    for (const h of group) counts.set(h.level, (counts.get(h.level) ?? 0) + 1);
    report('duplicate', group[0], { count: group.length }).levels = Array.from(counts, ([level, count]) => ({ level, count })).sort((a, b) => a.level - b.level);
  }
  for (const [level, group] of deepLevels) {
    if (group.length === 1) report('deep', group[0]);
    else report('deep', undefined, { count: group.length }).depth = level;
  }

  for (const menu of menus) {
    const list = menu.element.nextElementSibling;
    const container = menu.element.closest('nav,.mwsinpagetoc') ?? (list?.matches('ul,ol,div') ? list : null);
    for (const link of Array.from(container?.querySelectorAll('a[href^="#"]') ?? [])) {
      const fragment = link.getAttribute('href')!.slice(1);
      let id = fragment;
      try {
        id = decodeURIComponent(fragment);
      } catch {
        /* Check the literal ID for malformed escapes. */
      }
      const target = template.content.getElementById(id);
      if (!target) {
        report('broken', menu, { target: '#' + fragment });
        continue;
      }
      const element = target.closest(selector) ?? target.querySelector(selector);
      const heading = element && byElement.get(element);
      if (heading && !heading.toc) {
        if (!links.has(heading.index)) links.set(heading.index, []);
        links.get(heading.index)!.push(link);
      }
      if (heading && label(link) !== heading.text) report('label', heading, { label: label(link) });
    }
  }
  const rank = { high: 0, medium: 1, low: 2 };
  findings.sort((a, b) => rank[a.severity] - rank[b.severity] || (a.heading?.index ?? 0) - (b.heading?.index ?? 0));
  const severity = findings[0]?.severity ?? 'ok';
  const sections = headings
    .filter((h) => !h.toc && h.text)
    .map(({ index, level, text, content, element }) => ({
      index,
      level,
      text,
      ...(element.closest('.panel') ? { panel: true } : {}),
      content: content.split('\n').map(normalize).filter(Boolean).join('\n'),
    }));
  const analysis = { sections, count: headings.length, findings, categories: Array.from(categories, (key) => rules[key]), severity };
  return { analysis, headings, links, outline, fragment: template.content };
}
