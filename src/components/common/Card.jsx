const variants = {
  dark: "border border-white/10 bg-card text-white shadow-card",
  light: "border border-[#dedbd5] bg-white text-graphite shadow-panel",
  outline: "border border-gold/40 bg-transparent text-white",
};

function Card({ as: Element = "article", variant = "dark", className = "", children, ...props }) {
  return <Element className={`rounded-card ${variants[variant] ?? variants.dark} ${className}`.trim()} {...props}>{children}</Element>;
}

export default Card;
