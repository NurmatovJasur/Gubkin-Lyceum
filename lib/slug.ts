/**
 * Адрес страницы из названия: «Научные проекты» → `nauchnye-proekty`.
 * Используется и в админке (автоадрес новостей, преподавателей, направлений),
 * поэтому не зависит ни от Next.js, ни от Payload.
 */
const latin: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z',
  и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r',
  с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'c', ч: 'ch', ш: 'sh', щ: 'sch',
  ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya',
  қ: 'q', ғ: 'g', ҳ: 'h', ў: 'u'
};

export const slugify = (value: string): string =>
  value
    .toLowerCase()
    .split('')
    .map((letter) => (letter in latin ? latin[letter] : letter))
    .join('')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
