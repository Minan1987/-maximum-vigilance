import { ArrowRight } from "lucide-react";

function ServiceCard({ id, image, title, Icon, href }) {
  return (
    <a
      href={href}
      id={id}
      className="group relative block h-[170px] overflow-hidden rounded-lg border border-gold/60 bg-card shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_12px_36px_rgba(214,174,85,0.2)] sm:h-[185px] lg:h-[150px] xl:h-[165px]"
    >
      <img
        src={image}
        alt={title}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/5 transition-colors duration-300 group-hover:from-black/95 group-hover:via-black/45" />

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 sm:p-3.5">
        <div className="min-w-0">
          {Icon && <Icon size={23} strokeWidth={1.7} aria-hidden="true" className="mb-1.5 text-gold" />}
          <h3 className="text-base font-semibold leading-snug text-white">
            {title}
          </h3>
        </div>
        <span className="mb-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold text-gold transition duration-300 group-hover:bg-gold group-hover:text-black">
          <ArrowRight size={18} aria-hidden="true" />
        </span>
      </div>
    </a>
  );
}

export default ServiceCard;
