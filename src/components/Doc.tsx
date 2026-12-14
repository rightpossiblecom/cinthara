export function Doc({
  title,
  lede,
  children,
}: {
  title: string;
  lede?: string;
  children?: React.ReactNode;
}) {
  return (
    <article className="cinthara-doc">
      <h1>{title}</h1>
      {lede ? <p>{lede}</p> : null}
      {children}
    </article>
  );
}
