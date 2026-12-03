/**
 * Микроразметка schema.org одним блоком <script type="application/ld+json">.
 *
 * Серверный компонент. Символ «<» экранируется, чтобы строка из данных не
 * смогла закрыть тег script раньше времени.
 */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c')
      }}
    />
  );
}
