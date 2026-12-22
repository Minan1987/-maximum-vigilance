function Breadcrumbs({ items = [], label = "Breadcrumb", tone = "dark", className = "" }) {
  const textColor = tone === "light" ? "text-graphite/75" : "text-white/70";
  const currentColor = tone === "light" ? "text-graphite" : "text-white";

  return (
    <nav aria-label={label} className={`flex flex-wrap items-center gap-2 text-base ${textColor} ${className}`.trim()}>
      {items.map((item, index) => {
        const isCurrent = index === items.length - 1;
        return (
          <span key={`${item.label}-${index}`} className="inline-flex items-center gap-2">
            {index > 0 && <span aria-hidden="true" className="text-gold">/</span>}
            {item.href && !isCurrent
              ? <a href={item.href} className="transition-colors hover:text-gold-light">{item.label}</a>
              : <span aria-current={isCurrent ? "page" : undefined} className={isCurrent ? currentColor : undefined}>{item.label}</span>}
          </span>
        );
      })}
    </nav>
  );
}

export default Breadcrumbs;
