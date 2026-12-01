import { Container } from '@/components/ui/Container';
import { StatCards } from '@/components/ui/StatCards';

/**
 * «Лицей в цифрах» на странице «О лицее»: тёмная полоса во всю ширину экрана,
 * внутри — те же плитки, что и на главной.
 */
export function Statistics() {
  return (
    <section aria-label="Лицей в цифрах" className="bg-navy py-[clamp(52px,5.6vw,88px)]">
      <Container>
        <StatCards size="large" />
      </Container>
    </section>
  );
}
