import type { Field, GlobalConfig } from 'payload';
import { isAuthed } from './access';
import { afterGlobalChangeRefresh } from './hooks';
import { areaField, listField, paragraphsField, photoField, textField } from './fields';

const base = (config: Omit<GlobalConfig, 'access' | 'hooks'>): GlobalConfig => ({
  ...config,
  access: { read: isAuthed, update: isAuthed },
  hooks: { afterChange: [afterGlobalChangeRefresh] }
});

const group = (name: string, label: string, fields: Field[], description?: string): Field => ({
  name,
  label,
  type: 'group',
  admin: { description },
  fields
});

const rows = (
  name: string,
  label: string,
  item: string,
  fields: Field[],
  o: { min?: number; max?: number; description?: string } = {}
): Field => ({
  name,
  label,
  type: 'array',
  minRows: o.min,
  maxRows: o.max,
  labels: { singular: item, plural: `${item} (список)` },
  admin: { description: o.description, initCollapsed: true },
  fields
});

/* --- Главная страница ------------------------------------------------------- */

export const HomePage = base({
  slug: 'home-page',
  label: 'Главная страница',
  admin: {
    group: 'Страницы и тексты',
    description:
      'Заголовки и тексты секций на первой странице. Фотографии и фоны меняются в разделе «Фото и фоны на страницах».'
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'О лицее и «Почему»',
          fields: [
            areaField('aboutShort', 'Короткий текст «О лицее»', {
              required: true,
              maxLength: 190,
              description: 'Рамка показывает три строки, это около 150 знаков.'
            }),
            group('why', 'Блок «Почему выбирают лицей»', [
              textField('heading', 'Заголовок', { required: true }),
              paragraphsField('paragraphs', 'Текст'),
              listField('closing', 'Завершающая фраза (две строки)', { item: 'Строка', max: 2 })
            ]),
            group('manifesto', 'Манифест (крупная фраза на странице)', [
              rows(
                'lines',
                'Строки манифеста',
                'Строка',
                [
                  textField('text', 'Обычный текст'),
                  textField('accent', 'Выделенное цветом продолжение', {
                    description: 'Необязательно: эта часть строки окрасится в акцентный цвет.'
                  })
                ],
                { description: 'Обычно три строки.' }
              ),
              textField('label', 'Подпись: название'),
              textField('place', 'Подпись: город'),
              textField('source', 'Подпись: источник')
            ])
          ]
        },
        {
          label: 'Секции',
          fields: [
            group('programsIntro', 'Секция «Направления и программы»', [
              textField('heading', 'Первая часть заголовка', { required: true }),
              textField('headingAccent', 'Вторая часть (цветная)', { required: true })
            ]),
            group('teachersIntro', 'Секция «Преподаватели»', [
              listField('heading', 'Заголовок (две строки)', { item: 'Строка', max: 2 }),
              areaField('text', 'Подводка', { maxLength: 280 })
            ]),
            group('partnersIntro', 'Секция «Партнёры»', [
              textField('heading', 'Первая часть заголовка'),
              textField('headingAccent', 'Вторая часть (цветная)')
            ]),
            group('socialsIntro', 'Секция «Соцсети»', [
              textField('headingLine1', 'Первая строка заголовка'),
              textField('headingLine2', 'Связка перед цветным словом'),
              textField('headingAccent', 'Цветное слово'),
              textField('text', 'Подпись')
            ]),
            group('directorWord', 'Слово директора', [
              textField('title', 'Заголовок', { maxLength: 60 }),
              areaField('quote', 'Цитата', {
                maxLength: 320,
                description: 'Рамка фиксированной высоты: больше 290 знаков не поместится.'
              })
            ])
          ]
        },
        {
          label: 'Преимущества',
          fields: [
            rows(
              'advantages',
              'Преимущества лицея',
              'Преимущество',
              [
                textField('number', 'Номер', { description: '01, 02, 03…' }),
                textField('title', 'Название', { required: true }),
                areaField('lead', 'Главная мысль (1–2 предложения)', { required: true }),
                areaField('text', 'Пояснение (2–3 предложения)', { required: true })
              ],
              { description: 'Четыре крупных блока. Порядок меняется перетаскиванием.' }
            )
          ]
        },
        {
          label: 'Фоны с подписями',
          fields: [
            rows(
              'lifeFrames',
              'Подписи на фоновых фотографиях',
              'Подпись',
              [
                areaField('text', 'Текст поверх фото', { required: true, maxLength: 220 }),
                {
                  name: 'overlay',
                  label: 'Затемнение фото (0 — нет, 1 — полностью чёрное)',
                  type: 'number',
                  min: 0,
                  max: 1,
                  defaultValue: 0.5,
                  admin: { step: 0.05 }
                }
              ],
              {
                max: 3,
                description:
                  'Три полноширинных фото между секциями. Сами фото меняются в «Фото и фоны на страницах».'
              }
            )
          ]
        },
        {
          label: 'Жизнь в лицее',
          fields: [
            group('campusIntro', 'Заголовок секции', [
              textField('lead', 'Первая часть заголовка', { description: 'Например: «Жизнь в».' }),
              textField('accent', 'Цветное слово', { description: 'Например: «лицее».' }),
              areaField('text', 'Подводка')
            ]),
            rows(
              'campusWindows',
              'Арки с фотографиями',
              'Арка',
              [
                textField('title', 'Подпись', { required: true }),
                textField('href', 'Куда ведёт', {
                  description: 'Адрес страницы на сайте, например /campus/sport. Пусто — арка без ссылки.'
                }),
                photoField('image', 'Фото', { description: 'Вертикальный кадр 4:5.' })
              ],
              { max: 6 }
            )
          ]
        }
      ]
    }
  ]
});

/* --- О лицее ---------------------------------------------------------------- */

export const AboutPage = base({
  slug: 'about-page',
  label: 'Страница «О лицее»',
  admin: {
    group: 'Страницы и тексты',
    description: 'Главный текст страницы «О лицее», цифры и подпись к 3D-галерее.'
  },
  fields: [
    listField('heading', 'Крупный заголовок (три строки)', { item: 'Строка', max: 3 }),
    paragraphsField('paragraphs', 'Основной текст', 'Первый абзац набирается крупнее остальных.'),
    group('flightGalleryIntro', 'Галерея «Лицей в кадре»', [
      textField('heading', 'Заголовок'),
      areaField('text', 'Подводка')
    ]),
    group(
      'stats',
      'Лицей в цифрах',
      [
        textField('students', 'Сколько учащихся', { description: 'Только число, например 500.' }),
        {
          name: 'studentsApprox',
          label: 'Число округлённое (поставить «~»)',
          type: 'checkbox',
          defaultValue: true
        },
        textField('studentsLabel', 'Подпись', { description: 'Например: «учащихся».' }),
        textField('directionsLabel', 'Подпись к числу направлений'),
        textField('teachersLabel', 'Подпись к числу преподавателей'),
        textField('groupSize', 'Размер группы (число)'),
        textField('groupSizeLabel', 'Подпись к размеру группы')
      ],
      'Число направлений и число преподавателей считаются сами — по спискам «Направления» и «Преподаватели».'
    )
  ]
});

/* --- Поступление ------------------------------------------------------------ */

export const AdmissionPage = base({
  slug: 'admission-page',
  label: 'Поступление',
  admin: {
    group: 'Страницы и тексты',
    description:
      'Шаги поступления и тексты страниц «Поступление» и «Направления». Вопросы и ответы — в разделе «Частые вопросы».'
  },
  fields: [
    group('intro', 'Вступление', [
      listField('heading', 'Заголовок (две строки)', { item: 'Строка', max: 2 }),
      areaField('text', 'Текст под заголовком')
    ]),
    rows(
      'steps',
      'Шаги поступления',
      'Шаг',
      [
        textField('number', 'Номер', { description: '01, 02…' }),
        textField('title', 'Название шага', { required: true, maxLength: 60 }),
        areaField('lead', 'Главная мысль', { required: true }),
        areaField('text', 'Пояснение', { required: true })
      ],
      { description: 'Порядок меняется перетаскиванием.' }
    ),
    group('directionsPageIntro', 'Страница «Направления обучения»', [
      areaField('lead', 'Вводный абзац'),
      areaField('text', 'Второй абзац')
    ]),
    textField('phoneNote', 'Подпись у телефона приёмной комиссии', {
      description: 'Необязательно. Пример: «Пн–Пт, с 9:00 до 18:00».'
    })
  ]
});

/* --- Жизнь в лицее: спорт и территория ------------------------------------- */

export const CampusPages = base({
  slug: 'campus-pages',
  label: 'Жизнь в лицее: спорт и территория',
  admin: {
    group: 'Страницы и тексты',
    description: 'Тексты страницы «Спорт» и блока «Территория лицея».'
  },
  fields: [
    group('sport', 'Страница «Спорт»', [
      textField('title', 'Заголовок', { required: true }),
      textField('menuLabel', 'Название в меню'),
      areaField('lead', 'Крупный вводный абзац'),
      areaField('text', 'Основной текст'),
      group('facts', 'Плитки с цифрами', [
        rows(
          'items',
          'Плитки',
          'Плитка',
          [
            textField('count', 'Цифра'),
            textField('label', 'Подпись'),
            {
              name: 'icon',
              label: 'Значок',
              type: 'select',
              defaultValue: 'gym',
              options: [
                { label: 'Спортзал', value: 'gym' },
                { label: 'Медаль', value: 'medal' },
                { label: 'Кубок', value: 'trophy' }
              ]
            }
          ],
          { max: 4 }
        )
      ]),
      textField('benefitsTitle', 'Заголовок «Зачем спорт»'),
      rows(
        'benefits',
        'Преимущества спорта',
        'Преимущество',
        [
          {
            name: 'icon',
            label: 'Значок',
            type: 'select',
            defaultValue: 'heart',
            options: [
              { label: 'Сердце', value: 'heart' },
              { label: 'Фокус', value: 'focus' },
              { label: 'Команда', value: 'team' },
              { label: 'Цель', value: 'target' }
            ]
          },
          textField('title', 'Название', { maxLength: 40 }),
          areaField('text', 'Описание', { maxLength: 160 })
        ],
        { max: 6 }
      ),
      textField('partnersTitle', 'Заголовок «Спортивные школы-партнёры»'),
      areaField('partnersText', 'Текст про партнёров'),
      textField('joinTitle', 'Заголовок «Как записаться в секцию»'),
      areaField('joinText', 'Текст')
    ]),
    group('grounds', 'Блок «Территория лицея»', [
      textField('title', 'Заголовок'),
      paragraphsField('paragraphs', 'Текст'),
      rows(
        'stats',
        'Цифры о территории',
        'Цифра',
        [
          textField('label', 'Что считаем', { description: 'Например: «Деревья».' }),
          textField('count', 'Сколько', { description: 'Если не знаете — пусто (будет прочерк).' }),
          {
            name: 'icon',
            label: 'Значок',
            type: 'select',
            defaultValue: 'tree',
            options: [
              { label: 'Дерево', value: 'tree' },
              { label: 'Цветы', value: 'flower' },
              { label: 'Плодовое дерево', value: 'fruit' },
              { label: 'Ель', value: 'fir' }
            ]
          }
        ],
        { max: 6 }
      )
    ]),
    textField('facilitiesGroupTitle', 'Название группы «Учебные помещения»')
  ]
});

/* --- Контакты и настройки ---------------------------------------------------- */

export const SiteSettings = base({
  slug: 'site-settings',
  label: 'Контакты и настройки сайта',
  admin: {
    group: 'Настройки',
    description: 'Телефон, адрес, соцсети и тексты для Google. Меняются сразу везде на сайте.'
  },
  fields: [
    group('contacts', 'Контакты', [
      textField('phone', 'Телефон', { required: true, description: 'Как написать на сайте: +998 (71) 295-77-31.' }),
      textField('addressFull', 'Адрес полностью', { required: true }),
      listField('addressLines', 'Адрес в две строки (для шапки и подвала)', { item: 'Строка', max: 3 }),
      textField('city', 'Город и страна'),
      textField('email', 'E-mail', { description: 'Необязательно.' }),
      textField('mapQuery', 'Что искать на карте', {
        description: 'Название или адрес для Яндекс.Карт. Чем точнее, тем точнее метка.'
      })
    ]),
    group(
      'socials',
      'Соцсети',
      [
        textField('telegramLabel', 'Telegram: как показать', { description: 'Например: @akademiclitsey_UNG_uz' }),
        textField('telegramHref', 'Telegram: ссылка', { description: 'https://t.me/…' }),
        textField('instagramLabel', 'Instagram: как показать'),
        textField('instagramHref', 'Instagram: ссылка', {
          description: 'Пока пусто — значок Instagram не показывается.'
        })
      ],
      'Если ссылка пустая, значок этой соцсети на сайте не показывается.'
    ),
    group('seo', 'Как сайт выглядит в Google', [
      textField('title', 'Заголовок главной в поиске', { maxLength: 70 }),
      areaField('description', 'Описание главной в поиске', {
        maxLength: 170,
        description: 'Лучше 120–160 знаков: что за лицей и чем он хорош.'
      })
    ]),
    {
      name: 'seeded',
      type: 'checkbox',
      defaultValue: false,
      admin: { hidden: true }
    }
  ]
});

export const globals = [HomePage, AboutPage, AdmissionPage, CampusPages, SiteSettings];
