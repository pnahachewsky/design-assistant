import { headingReviewPrompt, type HeadingCheck } from '../../../../../common/prompts/problems.prompts';
import type { HeadingSection } from './heading-analysis';

type ReviewSection = HeadingSection & { parent?: string; parentIndex?: number };

export function headingReviews(sections: HeadingSection[], longSections: ReadonlySet<number>) {
  const stack: HeadingSection[] = [];
  const counts = new Map<string, number>();
  const grouped = new Map<string, ReviewSection[]>();
  const targets = sections.map((section) => {
    const key = section.text.toLowerCase();
    counts.set(key, (counts.get(key) ?? 0) + 1);
    // A panel title cannot become the parent of the next ordinary section.
    if (!section.panel) while (stack.length && stack[stack.length - 1].level >= section.level) stack.pop();
    const parent = stack.at(-1);
    const target = { ...section, parent: parent?.text, parentIndex: parent?.index };
    if (!section.panel) {
      stack.push(section);
      if (section.level > 1) {
        const group = [parent?.index, section.level].join('/');
        if (!grouped.has(group)) grouped.set(group, []);
        grouped.get(group)!.push(target);
      }
    }
    return target;
  });
  const repeated = (s: HeadingSection) => counts.get(s.text.toLowerCase())! > 1;
  const outline = (s: ReviewSection) => ({ ...s, content: '' });
  const review = (name: string, items: ReviewSection[], checks: HeadingCheck[], focus: string) => ({ name, items, checks, prompt: headingReviewPrompt(checks, focus) });
  return [
    review(
      'hierarchy',
      targets.map((s) => ({ ...outline(s), parent: undefined })),
      ['hierarchy', 'sequence', 'unnecessary'],
      'Review the ordered outline only. Keep panel headings as component labels. Never report a panel as unnecessary or critique its wording. Depth alone is not an error. Check subsequent headings before recommending a different parent.',
    ),
    review(
      'clarity',
      targets.filter((s) => !repeated(s)),
      ['vague', 'misleading', 'context', 'wordiness', 'terminology'],
      'Compare each unique heading with its own content. Keep clear task labels. Do not flag a heading merely because it omits context already established by the page or parent. Do not assess hierarchy or infer meaning from nearby sections.',
    ),
    review(
      'repeated',
      targets.filter(repeated),
      ['vague', 'misleading', 'context', 'wordiness', 'terminology'],
      'Evaluate each repeated label independently. Review Examples as well as Notes. Identify what distinguishes each example using only its own content. Keep intentional repetition when it helps readers.',
    ),
    review(
      'parallel',
      [...grouped.values()]
        .filter((group) => new Set(group.map((s) => s.text.toLowerCase())).size > 1)
        .flat()
        .map(outline),
      ['parallel'],
      'Compare headings only within the same parentIndex and level. Report one issue per inconsistent group. Describe the grammatical pattern and preserve each distinct subject, audience and condition. Never prescribe one shared title.',
    ),
    review(
      'missing',
      targets.filter((s) => !s.panel && longSections.has(s.index)),
      ['missing'],
      'Inspect paragraph boundaries within each long section for distinct tasks needing a subheading. Quote the transition. Do not recommend introductory text or report adjacent headings.',
    ),
  ].filter((review) => review.items.length);
}
