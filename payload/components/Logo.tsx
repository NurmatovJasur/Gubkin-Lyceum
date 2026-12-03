/* eslint-disable @next/next/no-img-element */

/** Логотип на странице входа в админку. */
export function Logo() {
  return (
    <div style={{ textAlign: 'center' }}>
      <img
        src="/images/logo.png"
        alt="Академический лицей имени И.М. Губкина"
        style={{ height: 88, width: 'auto', marginBottom: 12 }}
      />
      <div style={{ fontSize: 18, fontWeight: 600 }}>Академический лицей Губкина</div>
      <div style={{ fontSize: 14, opacity: 0.7 }}>Управление сайтом</div>
    </div>
  );
}

export default Logo;
