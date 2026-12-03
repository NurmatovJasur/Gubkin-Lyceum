/**
 * Памятка на главной странице админки: что где лежит, обычными словами.
 * Показывается над списком разделов.
 */
const steps: { title: string; text: string }[] = [
  {
    title: 'Написать новость',
    text: 'Слева «Новости и события» → «Новости» → «Создать». Текст пишется как в Notion: в пустой строке нажмите «/».'
  },
  {
    title: 'Заменить фото или фон',
    text: '«Файлы» → «Фото и фоны на страницах». Откройте нужное фото и загрузите новый файл.'
  },
  {
    title: 'Поправить направление, преподавателя, вопрос',
    text: 'Разделы «Обучение» и «Люди». Порядок карточек меняется перетаскиванием в списке.'
  },
  {
    title: 'Изменить заголовки и тексты страниц',
    text: '«Страницы и тексты». Там же телефон, адрес и соцсети — в «Настройки → Контакты».'
  }
];

export function Welcome() {
  return (
    <section
      style={{
        marginBottom: 32,
        padding: '24px 28px',
        borderRadius: 10,
        border: '1px solid var(--theme-elevation-100)',
        background: 'var(--theme-elevation-50)'
      }}
    >
      <h2 style={{ margin: '0 0 6px', fontSize: 22 }}>Здравствуйте! Что нужно сделать?</h2>
      <p style={{ margin: '0 0 18px', opacity: 0.75 }}>
        Все изменения появляются на сайте сразу после нажатия «Сохранить». Ничего ломать не страшно:
        ошибку всегда можно поправить, а лишнюю новость — спрятать, сняв галочку «Показывать на сайте».
      </p>
      <ol style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 10 }}>
        {steps.map((step) => (
          <li key={step.title}>
            <strong>{step.title}.</strong> {step.text}
          </li>
        ))}
      </ol>
      <p style={{ margin: '18px 0 0' }}>
        <a href="/" target="_blank" rel="noreferrer">
          Открыть сайт в новой вкладке →
        </a>
      </p>
    </section>
  );
}

export default Welcome;
