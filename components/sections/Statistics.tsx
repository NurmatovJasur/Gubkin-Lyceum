import { Container } from '@/components/ui/Container';
import { StatCards } from '@/components/ui/StatCards';
import { getDict } from '@/lib/i18n/server';

/**
 * «Лицей в цифрах» на странице «О лицее»: тёмная полоса во всю ширину экрана,
 * внутри — те же плитки, что и на главной.
 */
export async function Statistics() {
  const dict = await getDict();
  return (
    <section aria-label={dict.sections.statistics} className="bg-navy py-section">
      <Container>
        <StatCards size="large" />
      </Container>
    </section>
  );
}
