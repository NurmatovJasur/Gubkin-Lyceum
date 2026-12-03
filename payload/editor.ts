import {
  BlockquoteFeature,
  BoldFeature,
  FixedToolbarFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  InlineToolbarFeature,
  ItalicFeature,
  LinkFeature,
  OrderedListFeature,
  ParagraphFeature,
  UnderlineFeature,
  UnorderedListFeature,
  UploadFeature,
  lexicalEditor
} from '@payloadcms/richtext-lexical';

/**
 * Редактор текста новости — «как в Notion».
 *
 * Работает так:
 *  • в пустой строке нажмите «/» — откроется меню: заголовок, список,
 *    цитата, разделитель, картинка;
 *  • выделите слово — всплывёт панель: жирный, курсив, подчёркивание, ссылка;
 *  • сверху есть постоянная панель с теми же кнопками.
 *
 * Набор команд намеренно короткий: редактор не должен пугать, а сайт —
 * выглядеть по-разному от новости к новости.
 */
export const articleEditor = lexicalEditor({
  features: [
    ParagraphFeature(),
    HeadingFeature({ enabledHeadingSizes: ['h2', 'h3'] }),
    BoldFeature(),
    ItalicFeature(),
    UnderlineFeature(),
    LinkFeature(),
    UnorderedListFeature(),
    OrderedListFeature(),
    BlockquoteFeature(),
    HorizontalRuleFeature(),
    UploadFeature({ collections: { media: { fields: [] } } }),
    InlineToolbarFeature(),
    FixedToolbarFeature()
  ]
});
