import { Link } from '@/components/i18n/Link';
import type { Contact } from '@/types';
import { getDict } from '@/lib/i18n/server';
import { Brand } from '@/components/layout/Brand';
import { Container } from '@/components/ui/Container';

/** Большой подвал сайта. */
export async function Footer({
  logo,
  contacts,
  copyrightYear,
  name,
  nameLines,
  tagline
}: {
  logo: string | null;
  contacts: Contact;
  copyrightYear: number;
  name: string;
  nameLines: readonly string[];
  tagline: string;
}) {
  const dict = await getDict();
  const columns = [
    {
      title: dict.footer.lyceum,
      links: [
        { label: dict.nav.about, href: '/about' },
        { label: dict.nav.administration, href: '/administration' },
        { label: dict.nav.directions, href: '/directions' },
        { label: dict.nav.teachers, href: '/teachers' },
        { label: dict.nav.news, href: '/news' }
      ]
    },
    {
      title: dict.footer.admission,
      links: [
        { label: dict.footer.howToApply, href: '/admission' },
        { label: dict.footer.documents, href: '/admission#faq' },
        { label: dict.footer.faq, href: '/admission#faq' }
      ]
    }
  ];

  return (
    <footer className="relative z-[2] bg-navy pt-section pb-[clamp(28px,3vw,40px)] text-white">
      <Container>
        <div className="grid gap-9 border-b border-white/15 pb-[clamp(40px,5vw,76px)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,2fr)] lg:gap-[clamp(36px,5vw,90px)]">
          <div>
            <Brand
              logo={logo}
              nameLines={nameLines}
            />
            <p className="mt-5 max-w-[34ch] text-sm leading-relaxed text-white/70">
              {tagline} {contacts.city}.
            </p>
          </div>

          <nav
            aria-label={dict.footer.navLabel}
            className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[clamp(24px,3vw,48px)]"
          >
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="mb-4 text-label font-normal text-white/60 uppercase">
                  {column.title}
                </h2>
                <ul className="grid gap-2.5 text-[15px]">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-white/70 transition-colors duration-200 ease-brand hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h2 className="mb-4 text-label font-normal text-white/60 uppercase">{dict.footer.contacts}</h2>
              <ul className="grid gap-2.5 text-[15px]">
                <li>
                  <a
                    href={contacts.phoneHref}
                    className="text-white/70 transition-colors duration-200 ease-brand hover:text-white"
                  >
                    {contacts.phone}
                  </a>
                </li>
                <li>
                  <Link
                    href="/contacts"
                    className="text-white/70 transition-colors duration-200 ease-brand hover:text-white"
                  >
                    {contacts.addressFull}
                  </Link>
                </li>
                <li>
                  {contacts.telegram ? (
                    <a
                      href={contacts.telegram.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/70 transition-colors duration-200 ease-brand hover:text-white"
                    >
                      Telegram
                    </a>
                  ) : null}
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="flex flex-wrap justify-between gap-3 pt-6 pr-[clamp(0px,4vw,72px)] text-[13.5px] text-white/60">
          <p>
            © {copyrightYear} {name}
          </p>
          <Link
            href="/privacy"
            className="border-b border-transparent transition-colors duration-200 ease-brand hover:border-white/50 hover:text-white"
          >
            {dict.footer.privacy}
          </Link>
        </div>
      </Container>
    </footer>
  );
}
