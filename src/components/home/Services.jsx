import {
  Building2,
  ShieldCheck,
  UsersRound,
  UserRound,
  BriefcaseBusiness,
} from "lucide-react";
import ServiceCard from "./ServiceCard";

const services = {
  de: [
    {
      title: "Sicherheitsdienst & Bewachung",
      image: "/images/security-service.jpg",
      icon: ShieldCheck,
    },
    {
      title: "Objektschutz",
      image: "/images/object-protection.jpg",
      icon: Building2,
    },
    {
      title: "Veranstaltungssicherheit",
      image: "/images/event-security.jpg",
      icon: UsersRound,
    },
    {
      title: "Empfangs- & Sicherheitsdienste",
      image: "/images/reception-security.jpg",
      icon: BriefcaseBusiness,
    },
    {
      title: "VIP- & Personenschutz",
      image: "/images/vip-protection.jpg",
      icon: UserRound,
    },
  ],
  en: [
    {
      title: "Security Services & Guarding",
      image: "/images/security-service.jpg",
      icon: ShieldCheck,
    },
    {
      title: "Property Protection",
      image: "/images/object-protection.jpg",
      icon: Building2,
    },
    {
      title: "Event Security",
      image: "/images/event-security.jpg",
      icon: UsersRound,
    },
    {
      title: "Reception & Security Services",
      image: "/images/reception-security.jpg",
      icon: BriefcaseBusiness,
    },
    {
      title: "VIP & Personal Protection",
      image: "/images/vip-protection.jpg",
      icon: UserRound,
    },
  ],
};

function Services({ language }) {
  const text = {
    de: {
      eyebrow: "UNSERE LEISTUNGEN",
      title: "Umfassende Sicherheitslösungen",
      subtitle: "Für Menschen, Objekte und Veranstaltungen",
    },
    en: {
      eyebrow: "OUR SERVICES",
      title: "Comprehensive security solutions",
      subtitle: "For people, properties and events",
    },
  };
  const copy = text[language] ?? text.de;

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative border-b border-white/[0.06] bg-[radial-gradient(ellipse_at_50%_0%,rgba(214,174,85,0.07),transparent_58%),linear-gradient(180deg,#0b0c0d_0%,#080909_100%)] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-[76px]"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-8 text-center sm:mb-10">
          <p className="mb-2 text-base font-semibold tracking-[0.22em] text-gold">
            {copy.eyebrow}
          </p>
          <h2 id="services-title" className="text-2xl font-semibold leading-tight text-white sm:text-3xl lg:text-[34px]">
            {copy.title}
            <span className="block mt-1 font-normal text-white/85">{copy.subtitle}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4 xl:gap-[18px]">
          {services[language].map((service) => (
          <ServiceCard
            key={service.title}
            image={service.image}
            title={service.title}
            Icon={service.icon}
            href="#contact"
          />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
