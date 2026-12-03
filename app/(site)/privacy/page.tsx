import type { Metadata } from 'next';
import { getSite } from '@/lib/cms';
import { PageBanner } from '@/components/layout/PageBanner';
import { Container, Section } from '@/components/ui/Container';
import { PageWithAside } from '@/components/layout/PageWithAside';
import { lyceumMenu } from '@/data/asideMenus';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Политика конфиденциальности',
  description:
    'Политика конфиденциальности сайта академического лицея имени И.М. Губкина в Ташкенте.',
  path: '/privacy',
  noindex: true
});

/**
 * Политика конфиденциальности.
 *
 * Текст описывает фактическое поведение сайта: форм, регистрации,
 * аналитики и рекламных cookie на нём нет. Если появятся форма заявки или
 * счётчики (Яндекс.Метрика, Google Analytics), раздел нужно дополнить.
 * Перед публикацией текст стоит показать юристу лицея.
 */
const sections = [
  {
    title: 'Какие данные мы собираем',
    text: 'Сайт не содержит форм регистрации, заявок и комментариев и не просит посетителей сообщать личные данные. Связаться с лицеем можно по телефону, в Telegram или лично.'
  },
  {
    title: 'Технические данные',
    text: 'Как и любой сайт, при посещении сервер может фиксировать технические сведения: IP-адрес, тип браузера, дату и время запроса. Они нужны для работы и безопасности сайта и не используются, чтобы установить личность посетителя.'
  },
  {
    title: 'Cookie и память браузера',
    text: 'Сайт не использует рекламные и аналитические cookie. Выбранный язык интерфейса запоминается только в вашем браузере на время сессии.'
  },
  {
    title: 'Карта и внешние сервисы',
    text: 'Карта Яндекса загружается только после нажатия кнопки «Показать карту». При загрузке карты и переходе по ссылкам на Telegram и другие внешние ресурсы действуют правила и политики конфиденциальности этих сервисов.'
  },
  {
    title: 'Обращения в лицей',
    text: 'Если вы сообщаете лицею личные данные по телефону, в Telegram или при личной встрече — например, при подаче документов для поступления, — они обрабатываются в соответствии с законодательством Республики Узбекистан о персональных данных и используются только для рассмотрения обращения и организации приёма.'
  },
  {
    title: 'Изменения политики',
    text: 'Политика может обновляться. Актуальная версия всегда находится на этой странице.'
  }
];

export default async function PrivacyPage() {
  const { contacts } = await getSite();

  return (
    <>
      <PageBanner
        title="Политика конфиденциальности"
        crumbs={[{ label: 'О лицее', href: '/about' }, { label: 'Конфиденциальность' }]}
      />

      <PageWithAside menu={lyceumMenu}>
        <Section>
          <Container>
            <div className="grid max-w-[64ch] gap-7 text-base leading-[1.75] text-muted">
              <p className="text-ink">
                Эта страница объясняет, какие данные собирает сайт академического лицея
                имени И.М. Губкина и как они используются.
              </p>

              {sections.map((section) => (
                <div key={section.title}>
                  <h2 className="mb-2 text-[clamp(17px,1.4vw,21px)] font-bold tracking-[-0.015em] text-ink">
                    {section.title}
                  </h2>
                  <p>{section.text}</p>
                </div>
              ))}

              <p>
                По вопросам обработки данных свяжитесь с лицеем по телефону{' '}
                <a href={contacts.phoneHref} className="border-b border-current text-blue">
                  {contacts.phone}
                </a>{' '}
                или приезжайте по адресу: {contacts.addressFull}.
              </p>
            </div>
          </Container>
        </Section>
      </PageWithAside>
    </>
  );
}
