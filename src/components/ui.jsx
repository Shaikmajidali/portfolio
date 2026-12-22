export const external = { target: '_blank', rel: 'noopener noreferrer' };

export function Button({ href, variant = 'primary', icon: Glyph, children, ...rest }) {
  const Tag = href ? 'a' : 'button';
  const newTab = href?.startsWith('http') ? external : {};
  return (
    <Tag className={`btn btn-${variant}`} href={href} type={href ? undefined : 'button'} {...newTab} {...rest}>
      <span>{children}</span>
      {Glyph && <Glyph aria-hidden="true" />}
    </Tag>
  );
}
