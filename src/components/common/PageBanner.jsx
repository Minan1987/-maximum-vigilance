function PageBanner({ image, alt = "", objectPosition = "center", overlay = false, label, children, className = "", imageClassName = "", fetchPriority = "high" }) {
  return (
    <section aria-label={label} className={`internal-page-hero relative isolate overflow-hidden bg-black ${className}`.trim()}>
      <img src={image} alt={alt} fetchPriority={fetchPriority} className={`internal-page-hero__image ${imageClassName}`.trim()} style={{ objectPosition }} />
      {overlay && <div aria-hidden="true" className="internal-page-hero__overlay" />}
      {children && <div className="relative z-10">{children}</div>}
    </section>
  );
}

export default PageBanner;
