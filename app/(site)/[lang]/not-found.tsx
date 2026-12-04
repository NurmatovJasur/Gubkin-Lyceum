import type { Metadata } from 'next';
import { getI18n } from '@/lib/i18n/server';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { PageBanner } from '@/components/layout/PageBanner';

export async function generateMetadata(): Promise<Metadata> {
  const { dict } = await getI18n();
  return { title: dict.pages.notFound.title, robots: { index: false, follow: true } };
}

export default async function NotFound() {
  const { dict } = await getI18n();
  const d = dict.pages.notFound;

  return (
    <>
      <PageBanner title={d.title} crumbs={[{ label: d.crumb }]} />

      <section className="flex min-h-[40vh] items-center py-16">
        <Container>
          <p className="mb-8 max-w-[42ch] text-lead text-muted">{d.text}</p>
          <div className="flex flex-wrap gap-3.5">
            <Button href="/">{d.home}</Button>
            <Button href="/directions" variant="ghost">
              {d.directions}
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
