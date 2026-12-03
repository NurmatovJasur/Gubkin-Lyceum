import { RichText as LexicalRichText } from '@payloadcms/richtext-lexical/react';
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical';

/**
 * Текст из редактора админки (заголовки, списки, цитаты, картинки…).
 * Оформление — правила `.richtext` в app/(site)/globals.css.
 */
export function RichText({ data }: { data: unknown }) {
  return <LexicalRichText data={data as SerializedEditorState} className="richtext" />;
}
