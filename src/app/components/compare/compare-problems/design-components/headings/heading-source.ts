import { parseFragment, type DefaultTreeAdapterTypes as Tree } from 'parse5';

import { editableLabel, type HeadingDocument } from './heading-analysis';
import { headingId } from './heading-id';
import type { Edit } from './heading-rewrite';

type Patch = { start: number; end: number; value: string };

const normalize = (value: string) => value.replace(/\s+/g, ' ').trim();

// Pair browser nodes with source positions rather than serializing the whole DOM.
// This preserves whitespace, entities, attribute quoting and scripts outside each edit.
function locate(fragment: DocumentFragment, html: string) {
  const parsed = parseFragment(html, { sourceCodeLocationInfo: true });
  const nodes = new Map<Node, Tree.ChildNode>();
  function pair(parent: Node, source: Tree.ParentNode) {
    if (parent.childNodes.length !== source.childNodes.length) return;
    parent.childNodes.forEach((child, i) => {
      const other = source.childNodes[i];
      if (child.nodeName.toLowerCase() !== other.nodeName.toLowerCase()) return;
      if ('value' in other && child.nodeValue !== other.value) return;
      nodes.set(child, other);
      if ('childNodes' in other) pair(child, other);
    });
  }
  pair(fragment, parsed);
  return nodes;
}

export function applyHeadingEdits(html: string, doc: HeadingDocument, edits: Map<number, Edit>, sync: Set<number>) {
  const nodes = locate(doc.fragment, html);
  const patches: Patch[] = [];
  let skipped = 0;
  let scriptDependency = false;
  const scripts = Array.from(doc.fragment.querySelectorAll('script'), (script) => script.textContent ?? '');
  function replaceLabel(element: Element, text: string) {
    const node = editableLabel(element);
    const source = node && nodes.get(node);
    const loc = source?.sourceCodeLocation;
    if (!node || !loc) return false;
    const raw = html.slice(loc.startOffset, loc.endOffset);
    const value = text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
    patches.push({ start: loc.startOffset + raw.length - raw.trimStart().length, end: loc.endOffset - raw.length + raw.trimEnd().length, value });
    return true;
  }

  const changed: HeadingDocument['headings'] = [];
  for (const h of doc.headings) {
    const edit = edits.get(h.index);
    if (!edit && !sync.has(h.index)) continue;
    const source = nodes.get(h.element);
    const loc = source && 'tagName' in source ? source.sourceCodeLocation : null;
    if (!loc?.startTag || !loc.endTag || h.toc) {
      skipped++;
      continue;
    }
    const beforeHeading = patches.length;
    if (edit?.level && edit.level !== h.level) {
      if ((edit.level === 2) !== (h.level === 2)) changed.push(h);
      const start = loc.startTag.startOffset + 2;
      const end = loc.endTag.startOffset + 3;
      for (const pos of [start, end]) patches.push({ start: pos, end: pos + 1, value: String(edit.level) });
    }
    const oldLabel = normalize(editableLabel(h.element)?.data ?? h.text);
    const newLabel = edit?.text ?? oldLabel;
    const rename = !!edit?.text && newLabel !== oldLabel;
    const before = patches.length;
    if (rename && !replaceLabel(h.element, newLabel)) {
      skipped++;
      continue;
    }
    for (const link of doc.links.get(h.index) ?? []) {
      const original = normalize(link.textContent ?? '');
      if (original === newLabel || (!sync.has(h.index) && (!rename || original !== oldLabel))) continue;
      if (!replaceLabel(link, newLabel)) {
        // A heading and the navigation labels that depend on it change together.
        patches.length = before;
        skipped++;
        break;
      }
    }
    if (patches.length > beforeHeading && scripts.some((s) => (oldLabel && s.includes(oldLabel)) || (!!h.element.id && s.includes(h.element.id)))) scriptDependency = true;
  }

  const navigationReview = !syncNavigation();

  function syncNavigation() {
    const menus = doc.headings.filter((h) => h.toc);
    if (!menus.length || !changed.length) return true;
    const list = menus[0].element.nextElementSibling;
    if (menus.length !== 1 || !list?.matches('ul,ol') || list.closest('.wb-subway,.wb-steps') || scripts.some((s) => /hText|querySelectorAll.*h2|toc\b/i.test(s))) return false;
    const entries = doc.headings.filter((h) => doc.links.has(h.index));
    const items = Array.from(list.children);
    if (!entries.length || items.length !== entries.length) return false;
    const ids: string[] = [];
    for (const [i, h] of entries.entries()) {
      const links = doc.links.get(h.index)!;
      const item = items[i];
      if (
        h.level !== 2 ||
        links.length !== 1 ||
        !item.matches('li') ||
        item.children.length !== 1 ||
        item.firstElementChild !== links[0] ||
        !h.element.id ||
        links[0].getAttribute('href') !== '#' + h.element.id ||
        !nodes.get(item)?.sourceCodeLocation ||
        normalize(item.textContent ?? '') !== normalize(links[0].textContent ?? '')
      )
        return false;
      ids.push(h.element.id);
    }
    const used = new Set<string>();
    const duplicates = new Set<string>();
    for (const node of Array.from(doc.fragment.querySelectorAll('[id],a[name]'))) {
      for (const id of new Set([node.id, node.getAttribute('name')])) {
        if (!id) continue;
        if (used.has(id)) duplicates.add(id);
        used.add(id);
      }
    }
    const additions: Patch[] = [];
    const removals: Patch[] = [];
    const kept = entries.filter((h) => !changed.includes(h));
    if (!kept.length) return false;
    for (const h of changed) {
      const item = items[entries.indexOf(h)];
      if (h.level === 2) {
        if (!item) continue;
        if (item.attributes.length || item.firstElementChild!.attributes.length !== 1 || item.querySelector('a *')) return false;
        const loc = nodes.get(item)!.sourceCodeLocation!;
        removals.push({ start: loc.startOffset, end: loc.endOffset, value: '' });
        continue;
      }
      const node = nodes.get(h.element);
      const loc = node && 'tagName' in node && node.sourceCodeLocation;
      const text = editableLabel(h.element);
      if (!loc || !loc.startTag || !loc.endTag || !text || duplicates.has(h.element.id)) return false;
      const label = edits.get(h.index)?.text ?? normalize(text.data);
      let id = h.element.id;
      if (!id) {
        if (h.element.hasAttribute('id') || h.element.querySelector('a[id],a[name]')) return false;
        id = headingId(label, ids, used);
        used.add(id);
        const pos = loc.startTag.startOffset + 3;
        additions.push({ start: pos, end: pos, value: ' id="' + id + '"' });
      }
      const next = kept.find((entry) => entry.index > h.index);
      const anchor = items[entries.indexOf(next ?? kept[kept.length - 1])];
      const position = nodes.get(anchor)!.sourceCodeLocation!;
      const pos = next ? position.startOffset : position.endOffset;
      const separator = html.slice(0, position.startOffset).match(/\r?\n[ \t]*$/)?.[0] ?? '';
      const link = document.createElement('a');
      link.setAttribute('href', '#' + encodeURIComponent(id));
      link.textContent = label;
      const entry = '<li>' + link.outerHTML + '</li>';
      additions.push({ start: pos, end: pos, value: next ? entry + separator : separator + entry });
    }
    for (const removal of removals) {
      for (let i = patches.length - 1; i >= 0; i--) {
        if (patches[i].start >= removal.start && patches[i].end <= removal.end) patches.splice(i, 1);
      }
    }
    patches.push(...removals, ...additions.reverse());
    return true;
  }

  let result = html;
  let boundary = html.length;
  for (const patch of patches.sort((a, b) => b.start - a.start || b.end - a.end)) {
    if (patch.start < 0 || patch.start > patch.end || patch.end > boundary) throw new Error('Conflicting heading changes');
    result = result.slice(0, patch.start) + patch.value + result.slice(patch.end);
    boundary = patch.start;
  }
  return { html: result, skipped, scriptDependency, navigationReview };
}
