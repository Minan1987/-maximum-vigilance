import { ArrowRight } from "lucide-react";

function ServiceCard({ image, title, Icon, href }) {
  return (
    <a
      href={href}
      className="group relative block h-[250px] overflow-hidden rounded-xl border border-white/20 bg-card shadow-[0_12px_30px_rgba(0,0,0,0.28)] transition duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_12px_36px_rgba(214,174,85,0.2)] sm:h-[270px] lg:h-[250px] xl:h-[270px]"
    >
      <img
        src={image}
        alt={title}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/5 transition-colors duration-300 group-hover:from-black/95 group-hover:via-black/45" />

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-[18px]">
        <div className="min-w-0">
          {Icon && <Icon size={28} strokeWidth={1.7} aria-hidden="true" className="mb-3 text-gold" />}
          <h3 className="text-base font-semibold leading-snug text-white sm:text-[17px]">
            {title}
          </h3>
        </div>
        <span className="mb-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold text-gold transition duration-300 group-hover:bg-gold group-hover:text-black">
          <ArrowRight size={18} aria-hidden="true" />
        </span>
      </div>
    </a>
  );
}

export default ServiceCard;
