import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import type { Direction } from '@/types';
import { mapLink } from '@/site.config';
import { getDirections, getSite, type Site } from '@/lib/cms';
import { getLogo } from '@/lib/images';
import { alternatesFor, ogImage } from '@/lib/seo';
import { htmlLang, isLocale, locales, type Locale } from '@/lib/i18n/config';
import { dictionaries, type Dictionary } from '@/lib/i18n/dictionaries';
import { fmt } from '@/lib/i18n/format';
import { LocaleProvider } from '@/components/i18n/LocaleProvider';
import { JsonLd } from '@/components/seo/JsonLd';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Socials } from '@/components/sections/Socials';
import { FloatingHelp } from '@/components/layout/FloatingHelp';
import '../globals.css';

/**
 * Коды подтверждения владения сайтом в Яндекс.Вебмастере и Google Search
 * Console. Задаются переменными окружения (см. .env.example); пока их нет,
 * теги просто не выводятся.
 */
const verification = {
  google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || undefined,
  yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION?.trim() || undefined,
  // Bing Webmaster Tools: значение content мета-тега msvalidate.01.
  other: process.env.NEXT_PUBLIC_BING_VERIFICATION?.trim()
    ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_VERIFICATION.trim() }
    : undefined
};

/** Две языковые версии: русская (/…) и узбекская (/uz/…). Других адресов нет. */
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

/** Заголовок и описание для Google берутся из админки («Контакты и настройки сайта»). */
export async function generateMetadata({ params }: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const site = await getSite(lang);
  const d = dictionaries[lang];

  return {
    metadataBase: new URL(site.origin),
    title: {
      default: site.seo.title,
      template: `%s | ${d.site.titleSuffix}`
    },
    description: site.seo.description,
    keywords: [...site.seo.keywords],
    applicationName: site.name,
    authors: [{ name: site.name, url: site.origin }],
    creator: site.name,
    publisher: site.fullName,
    alternates: alternatesFor('/', lang),
    openGraph: {
      type: 'website',
      siteName: site.name,
      locale: site.seo.locale,
      title: site.seo.title,
      description: site.seo.description,
      url: lang === 'ru' ? '/' : `/${lang}`,
      images: [{ ...ogImage, alt: d.site.ogAlt }]
    },
    twitter: {
      card: 'summary_large_image',
      title: site.seo.title,
      description: site.seo.description,
      images: [ogImage.url]
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 }
    },
    formatDetection: { telephone: true, address: true, email: false },
    verification,
    /* Геометки: слабый, но бесплатный сигнал для локального поиска. */
    other: {
      'geo.region': 'UZ-TK',
      'geo.placename': d.site.locality,
      'format-detection': 'telephone=yes'
    }
  };
}

export const viewport: Viewport = {
  themeColor: '#0A1633',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover'
};


/**
 * Микроразметка. Только подтверждённые данные: название, адрес, телефон,
 * родительский вуз, соцсети, перечень направлений. Выдуманных рейтингов,
 * цен и дат основания здесь нет и быть не должно.
 */
function buildJsonLd(site: Site, directions: Direction[], logo: string | null, lang: Locale) {
  const d = dictionaries[lang];
  const orgId = `${site.origin}/#organization`;
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    '@id': orgId,
    name: site.fullName,
    alternateName: [site.name, ...site.seo.alternateNames],
    description: site.seo.description,
    url: site.origin,
    inLanguage: htmlLang[lang],
    ...(logo ? { logo: `${site.origin}${logo}` } : {}),
    image: `${site.origin}${ogImage.url}`,
    telephone: site.contacts.phone,
    hasMap: mapLink(site.contacts.mapQuery),
    ...(site.contacts.email ? { email: site.contacts.email } : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: d.site.street,
      addressLocality: d.site.locality,
      addressRegion: d.site.region,
      addressCountry: 'UZ'
    },
    areaServed: { '@type': 'City', name: d.site.locality },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'admissions',
      telephone: site.contacts.phone,
      areaServed: 'UZ',
      availableLanguage: ['Russian', 'Uzbek']
    },
    parentOrganization: {
      '@type': 'CollegeOrUniversity',
      name: site.parent.name,
      alternateName: site.parent.shortName
    },
    sameAs: [site.contacts.telegram?.href, site.contacts.instagram?.href].filter(Boolean),
    knowsAbout: directions.map((direction) => direction.title),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: d.site.directionsCatalog,
      itemListElement: directions.map((direction) => ({
        '@type': 'Course',
        name: fmt(d.site.directionName, { title: direction.title }),
        description: direction.intro,
        url: `${site.origin}${lang === 'ru' ? '' : `/${lang}`}/directions/${direction.slug}`,
        provider: { '@id': orgId }
      }))
    }
  };

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.origin}/#website`,
    url: site.origin,
    name: site.name,
    alternateName: site.shortName,
    inLanguage: htmlLang[lang],
    publisher: { '@id': orgId }
  };

  return [organization, website];
}

export default async function RootLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict: Dictionary = dictionaries[lang];
  const [site, directions, logo] = await Promise.all([getSite(lang), getDirections(lang), getLogo()]);

  return (
    <html lang={htmlLang[lang]} data-scroll-behavior="smooth">
      <head>
        {/* Без JavaScript блоки с reveal-анимацией должны остаться видимыми. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important}[data-aos]{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        <JsonLd data={buildJsonLd(site, directions, logo, lang)} />
      </head>
      <body>
        <LocaleProvider locale={lang} dict={dict}>
          <a
            href="#main"
            className="absolute top-0 left-1/2 z-200 -translate-x-1/2 -translate-y-full bg-navy px-6 py-3.5 text-[13px] tracking-[0.04em] text-white focus:translate-y-3"
          >
            {dict.a11y.skip}
          </a>

          <Navbar logo={logo} contacts={site.contacts} nameLines={site.nameLines} />
          <main id="main">{children}</main>
          <Socials />
          <Footer
            logo={logo}
            contacts={site.contacts}
            copyrightYear={site.copyrightYear}
            name={site.name}
            nameLines={site.nameLines}
            tagline={dict.site.tagline}
          />
          <FloatingHelp contacts={site.contacts} />
        </LocaleProvider>
      </body>
    </html>
  );
}
