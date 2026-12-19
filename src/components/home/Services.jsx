import ServiceCard from "./ServiceCard";

const services = {
  de: [
    {
      title: "Sicherheitsdienst & Bewachung",
      image: "/images/security-service.jpg",
    },
    {
      title: "Objektschutz",
      image: "/images/object-protection.jpg",
    },
    {
      title: "Veranstaltungssicherheit",
      image: "/images/event-security.jpg",
    },
    {
      title: "Empfangs- & Sicherheitsdienste",
      image: "/images/reception-security.jpg",
    },
    {
      title: "VIP- & Personenschutz",
      image: "/images/vip-protection.jpg",
    },
  ],
  en: [
    {
      title: "Security Services & Guarding",
      image: "/images/security-service.jpg",
    },
    {
      title: "Property Protection",
      image: "/images/object-protection.jpg",
    },
    {
      title: "Event Security",
      image: "/images/event-security.jpg",
    },
    {
      title: "Reception & Security Services",
      image: "/images/reception-security.jpg",
    },
    {
      title: "VIP & Personal Protection",
      image: "/images/vip-protection.jpg",
    },
  ],
};

function Services({ language }) {
  const titles = {
    de: "UNSERE LEISTUNGEN",
    en: "OUR SERVICES",
  };

  return (
    <section
      id="services"
      className="relative z-20 mx-auto -mt-16 max-w-[1500px] px-5 pb-20">
      <h2 className="mb-8 text-center text-2xl md:text-3xl font-bold tracking-wider text-gold">
        {titles[language]}
      </h2>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {services[language].map((service, index) => (
          <ServiceCard
            key={index}
            image={service.image}
            title={service.title}
            href="#contact"
          />
        ))}
      </div>
    </section>
  );
}

export default Services;
