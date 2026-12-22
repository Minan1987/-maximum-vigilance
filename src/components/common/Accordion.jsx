import { ChevronDown } from "lucide-react";

function Accordion({ title, children, defaultOpen = false, name, variant = "dark", className = "" }) {
  const skin = variant === "light"
    ? "border-[#dedbd5] bg-white text-graphite open:border-gold/60"
    : "border-white/15 bg-white/[0.045] text-white open:border-gold/55 open:bg-white/[0.07]";

  return (
    <details name={name} open={defaultOpen || undefined} className={`group rounded-card border px-5 py-4 transition-colors duration-200 ${skin} ${className}`.trim()}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold marker:hidden [&::-webkit-details-marker]:hidden">
        <span>{title}</span>
        <ChevronDown size={20} aria-hidden="true" className="shrink-0 text-gold transition-transform duration-200 group-open:rotate-180" />
      </summary>
      <div className={`mt-3 pr-7 text-base leading-relaxed ${variant === "light" ? "text-graphite/75" : "text-white/75"}`}>{children}</div>
    </details>
  );
}

export default Accordion;
