function ServiceCard({ image, title, href }) {
  return (
    <a
      href={href}
      className="group relative block h-64 overflow-hidden rounded-lg border border-gold/70 bg-card">
      <img
        src={image}
        alt={title}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent transition-colors group-hover:from-black/85" />

      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-5">
        <h3 className="text-lg md:text-xl font-semibold text-white">{title}</h3>

        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold text-gold transition-all group-hover:bg-gold group-hover:text-black">
          →
        </span>
      </div>
    </a>
  );
}

export default ServiceCard;
