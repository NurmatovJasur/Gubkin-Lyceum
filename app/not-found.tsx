import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { PageBanner } from '@/components/layout/PageBanner';

export const metadata: Metadata = {
  title: 'Страница не найдена',
  robots: { index: false, follow: true }
};

export default function NotFound() {
  return (
    <>
      <PageBanner title="Страница не найдена" crumbs={[{ label: 'Ошибка 404' }]} />

      <section className="flex min-h-[40vh] items-center py-16">
        <Container>
          <p className="mb-8 max-w-[42ch] text-lead text-muted">
            Возможно, ссылка устарела или адрес введён с ошибкой.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <Button href="/">На главную</Button>
            <Button href="/directions" variant="ghost">
              Направления
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
