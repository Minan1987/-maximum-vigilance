const buttonVariants = {
  primary:
    "inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-gold bg-gradient-to-r from-[#d8aa4a] to-[#f0ca75] px-5 text-base font-semibold text-[#15110a] shadow-[0_8px_30px_rgba(214,174,85,0.2)] transition duration-300 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] disabled:cursor-wait disabled:opacity-70",
  outline:
    "inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-white/65 bg-black/20 px-5 text-base font-medium text-white backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-black/50 hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light",
  "outline-light":
    "inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-gold-dark bg-white px-5 text-base font-semibold text-[#68490f] shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#8c681f] hover:bg-[#f0e2c4] hover:text-[#3e2e0c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-dark focus-visible:ring-offset-2 focus-visible:ring-offset-cream",
  text: "inline-flex items-center gap-2 text-base font-semibold tracking-wide text-[#E7D7B5] transition-colors hover:text-[#C5A15B]",
  bare: "",
};

function Button({
  as,
  href,
  variant = "primary",
  className = "",
  type,
  loading = false,
  disabled = false,
  children,
  ...props
}) {
  const Element = as ?? (href ? "a" : "button");
  const styles = buttonVariants[variant] ?? buttonVariants.primary;
  const isDisabled = disabled || loading;

  return (
    <Element
      {...props}
      href={href}
      type={Element === "button" ? (type ?? "button") : undefined}
      disabled={Element === "button" ? isDisabled : undefined}
      aria-disabled={Element !== "button" && isDisabled ? true : undefined}
      aria-busy={loading || undefined}
      data-variant={variant}
      className={`${styles} ${isDisabled && Element !== "button" ? "pointer-events-none opacity-70" : ""} ${className}`.trim()}
    >
      {children}
    </Element>
  );
}

export default Button;
