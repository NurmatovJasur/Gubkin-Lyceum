/**
 * Помощники для текста из редактора (Lexical).
 * Нужны, чтобы достать из него обычный текст — для описания страницы в
 * Google и для списка «Мероприятия».
 */

type LexicalNode = {
  type?: string;
  text?: string;
  children?: LexicalNode[];
};

type LexicalState = { root?: LexicalNode } | null | undefined;

const textOf = (node: LexicalNode): string => {
  if (typeof node.text === 'string') return node.text;
  return (node.children ?? []).map(textOf).join('');
};

/** Абзацы обычным текстом: заголовки, списки и цитаты тоже становятся строками. */
export const lexicalToParagraphs = (state: unknown): string[] => {
  const root = (state as LexicalState)?.root;
  if (!root?.children) return [];

  const lines: string[] = [];
  for (const block of root.children) {
    if (block.type === 'list') {
      for (const item of block.children ?? []) lines.push(textOf(item).trim());
    } else {
      lines.push(textOf(block).trim());
    }
  }
  return lines.filter(Boolean);
};

/** Есть ли в тексте хоть один непустой абзац. */
export const hasRichText = (state: unknown): boolean => lexicalToParagraphs(state).length > 0;

/** Абзацы → состояние редактора. Нужно скрипту начального наполнения. */
export const paragraphsToLexical = (paragraphs: readonly string[]) => ({
  root: {
    type: 'root',
    format: '',
    indent: 0,
    version: 1,
    direction: 'ltr',
    children: paragraphs.map((text) => ({
      type: 'paragraph',
      format: '',
      indent: 0,
      version: 1,
      direction: 'ltr',
      textFormat: 0,
      textStyle: '',
      children: [
        { type: 'text', format: 0, mode: 'normal', style: '', detail: 0, version: 1, text }
      ]
    }))
  }
});
