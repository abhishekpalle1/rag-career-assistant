// A deliberately small, safe Markdown subset for assistant answers. The output is plain data
// rendered as React elements, so model text can never become HTML.

export interface InlineSegment {
  text: string;
  bold: boolean;
}

export type AnswerBlock =
  | { kind: 'heading'; text: string }
  | { kind: 'paragraph'; text: string }
  | { kind: 'list'; ordered: boolean; start: number; items: string[][] };

type ListBlock = Extract<AnswerBlock, { kind: 'list' }>;

const HEADING = /^#{1,3}\s+(.+)$/;
const UNORDERED_ITEM = /^[-*]\s+(.+)$/;
const ORDERED_ITEM = /^(\d{1,3})[.)]\s+(.+)$/;
const BOLD = /\*\*(\S(?:[^*]*?\S)?)\*\*/g;

/**
 * Lines starting with "- ", "* ", or "1. " become list items; an indented line directly under an
 * item continues it. Lists are only ever built from explicit list markers.
 */
export function parseAnswer(text: string): AnswerBlock[] {
  const blocks: AnswerBlock[] = [];
  let list: ListBlock | null = null;
  let afterBlank = false;

  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line) {
      afterBlank = true;
      continue;
    }

    const unordered = UNORDERED_ITEM.exec(line);
    const ordered = unordered ? null : ORDERED_ITEM.exec(line);
    const itemText = unordered?.[1] ?? ordered?.[2];
    if (itemText !== undefined) {
      const isOrdered = ordered !== null;
      if (!list || list.ordered !== isOrdered) {
        list = { kind: 'list', ordered: isOrdered, start: Number(ordered?.[1] ?? 1), items: [] };
        blocks.push(list);
      }
      list.items.push([itemText]);
    } else if (list && !afterBlank && /^\s/.test(raw)) {
      list.items[list.items.length - 1]?.push(line);
    } else {
      list = null;
      const heading = HEADING.exec(line);
      blocks.push(
        heading?.[1] ? { kind: 'heading', text: heading[1] } : { kind: 'paragraph', text: line },
      );
    }
    afterBlank = false;
  }
  return blocks;
}

/** Splits "**bold**" spans out of a line; unmatched asterisks stay literal. */
export function parseInline(text: string): InlineSegment[] {
  const segments: InlineSegment[] = [];
  let last = 0;
  for (const match of text.matchAll(BOLD)) {
    const index = match.index ?? 0;
    if (index > last) segments.push({ text: text.slice(last, index), bold: false });
    segments.push({ text: match[1] ?? '', bold: true });
    last = index + match[0].length;
  }
  if (last < text.length) segments.push({ text: text.slice(last), bold: false });
  return segments;
}
