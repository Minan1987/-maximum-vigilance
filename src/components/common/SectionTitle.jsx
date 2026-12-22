function SectionTitle({
  eyebrow,
  title,
  description,
  as: Heading = "h2",
  align = "center",
  tone = "dark",
  className = "",
}) {
  const isLight = tone === "light";
  const alignment = align === "left" ? "text-left" : "mx-auto text-center";

  return (
    <div className={`max-w-4xl ${alignment} ${className}`.trim()}>
      {eyebrow && <p className={`text-base font-semibold tracking-[0.16em] ${isLight ? "text-gold-dark" : "text-gold-light"}`}>{eyebrow}</p>}
      {title && <Heading className={`mt-2 text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-tight ${isLight ? "text-graphite" : "text-white"}`}>{title}</Heading>}
      {description && <p className={`mt-3 text-base leading-relaxed sm:text-lg ${isLight ? "text-graphite/75" : "text-white/75"}`}>{description}</p>}
    </div>
  );
}

export default SectionTitle;
