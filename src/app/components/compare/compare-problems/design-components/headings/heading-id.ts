const stopWords = new Set('a an the and or for of in on to with by from at you le la les un une des du de d l et ou pour en sur au aux avec par vous'.split(' '));

export function headingId(label: string, ids: string[], used: Set<string>) {
  const matches = ids.map((id) => /^([a-z][a-z0-9_-]*?)([0-9]+)$/i.exec(id));
  const prefix = matches[0]?.[1];
  if (prefix && matches.length >= 2 && matches.every((m) => m?.[1] === prefix)) {
    const digits = matches.map((m) => m![2]);
    const width = digits.some((n) => n.startsWith('0')) ? Math.max(...digits.map((n) => n.length)) : 1;
    let n = Math.max(...digits.map(Number)) + 1;
    while (Number.isSafeInteger(n)) {
      const id = prefix + String(n++).padStart(width, '0');
      if (!used.has(id)) return id;
    }
  }
  const base =
    label
      .toLowerCase()
      .normalize('NFD')
      .replace(/\p{M}/gu, '')
      .replace(/œ/g, 'oe')
      .replace(/æ/g, 'ae')
      .split(/[^a-z0-9]+/)
      .filter((word) => !stopWords.has(word))
      .map((word) => word.replace(/[aeiou]/g, ''))
      .filter(Boolean)
      .join('_') || 'section';
  let id = base;
  for (let n = 2; used.has(id); n++) id = base + '_' + n;
  return id;
}
