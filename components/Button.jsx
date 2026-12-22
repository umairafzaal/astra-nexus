// Reusable button. Props decide the text, colour and what happens on click.
export default function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  disabled = false,
  ...rest
}) {
  return (
    <button type={type} className={`button button-${variant}`} onClick={onClick} disabled={disabled} {...rest}>
      {children}
    </button>
  );
}
