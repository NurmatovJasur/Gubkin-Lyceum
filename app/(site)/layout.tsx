import type { Metadata, Viewport } from 'next';
import type { Direction } from '@/types';
import { site as staticSite } from '@/site.config';
import { getDirections, getSite, type Site } from '@/lib/cms';
import { getLogo } from '@/lib/images';
import { ogImage } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Socials } from '@/components/sections/Socials';
import { FloatingHelp } from '@/components/layout/FloatingHelp';
import './globals.css';

/**
 * Коды подтверждения владения сайтом в Яндекс.Вебмастере и Google Search
 * Console. Задаются переменными окружения (см. .env.example); пока их нет,
 * теги просто не выводятся.
 */
const verification = {
  google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || undefined,
  yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION?.trim() || undefined
};

/** Заголовок и описание для Google берутся из админки («Контакты и настройки сайта»). */
export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();

  return {
    metadataBase: new URL(site.origin),
    title: {
      default: site.seo.title,
      template: '%s | Академический лицей Губкина'
    },
    description: site.seo.description,
    keywords: [...site.seo.keywords],
    applicationName: site.name,
    authors: [{ name: site.name, url: site.origin }],
    creator: site.name,
    publisher: site.fullName,
    alternates: { canonical: '/' },
    openGraph: {
      type: 'website',
      siteName: site.name,
      locale: site.seo.locale,
      title: site.seo.title,
      description: site.seo.description,
      url: '/',
      images: [ogImage]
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
      'geo.placename': 'Ташкент',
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

const orgId = `${staticSite.origin}/#organization`;

/**
 * Микроразметка. Только подтверждённые данные: название, адрес, телефон,
 * родительский вуз, соцсети, перечень направлений. Выдуманных рейтингов,
 * цен и дат основания здесь нет и быть не должно.
 */
function buildJsonLd(site: Site, directions: Direction[], logo: string | null) {
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    '@id': orgId,
    name: site.fullName,
    alternateName: [site.name, ...site.seo.alternateNames],
    description: site.seo.description,
    url: site.origin,
    inLanguage: 'ru',
    ...(logo ? { logo: `${site.origin}${logo}` } : {}),
    image: `${site.origin}${ogImage.url}`,
    telephone: site.contacts.phone,
    ...(site.contacts.email ? { email: site.contacts.email } : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'м-в Водник, 84',
      addressLocality: 'Ташкент',
      addressRegion: 'Бектемирский район',
      addressCountry: 'UZ'
    },
    areaServed: { '@type': 'City', name: 'Ташкент' },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'admissions',
      telephone: site.contacts.phone,
      areaServed: 'UZ',
      availableLanguage: ['Russian']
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
      name: 'Направления обучения',
      itemListElement: directions.map((direction) => ({
        '@type': 'Course',
        name: `Направление «${direction.title}»`,
        description: direction.intro,
        url: `${site.origin}/directions/${direction.slug}`,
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
    inLanguage: 'ru',
    publisher: { '@id': orgId }
  };

  return [organization, website];
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [site, directions, logo] = await Promise.all([getSite(), getDirections(), getLogo()]);

  return (
    <html lang="ru" data-scroll-behavior="smooth">
      <head>
        {/* Без JavaScript блоки с reveal-анимацией должны остаться видимыми. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important}[data-aos]{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        <JsonLd data={buildJsonLd(site, directions, logo)} />
      </head>
      <body>
        <a
          href="#main"
          className="absolute top-0 left-1/2 z-200 -translate-x-1/2 -translate-y-full bg-navy px-6 py-3.5 text-[13px] tracking-[0.04em] text-white focus:translate-y-3"
        >
          Перейти к содержанию
        </a>

        <Navbar logo={logo} contacts={site.contacts} />
        <main id="main">{children}</main>
        <Socials />
        <Footer logo={logo} contacts={site.contacts} copyrightYear={site.copyrightYear} name={site.name} />
        <FloatingHelp contacts={site.contacts} />
      </body>
    </html>
  );
}
