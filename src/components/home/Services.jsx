import {
  Building2,
  ShieldCheck,
  UsersRound,
  UserRound,
  BriefcaseBusiness,
  Handshake,
  Clock3,
  Gem,
  MapPin,
} from "lucide-react";
import ServiceCard from "./ServiceCard";

const services = {
  de: [
    {
      id: "service-security",
      title: "Sicherheitsdienst & Bewachung",
      image: "/images/security-service.webp",
      icon: ShieldCheck,
    },
    {
      id: "service-property-protection",
      title: "Objektschutz",
      image: "/images/object-protection.webp",
      icon: Building2,
    },
    {
      id: "service-event-security",
      title: "Veranstaltungssicherheit",
      image: "/images/event-security.webp",
      icon: UsersRound,
    },
    {
      id: "service-reception",
      title: "Empfangs- & Sicherheitsdienste",
      image: "/images/reception-security.webp",
      icon: BriefcaseBusiness,
    },
    {
      id: "service-vip-protection",
      title: "VIP- & Personenschutz",
      image: "/images/vip-protection.webp",
      icon: UserRound,
    },
  ],
  en: [
    {
      id: "service-security",
      title: "Security Services & Guarding",
      image: "/images/security-service.webp",
      icon: ShieldCheck,
    },
    {
      id: "service-property-protection",
      title: "Property Protection",
      image: "/images/object-protection.webp",
      icon: Building2,
    },
    {
      id: "service-event-security",
      title: "Event Security",
      image: "/images/event-security.webp",
      icon: UsersRound,
    },
    {
      id: "service-reception",
      title: "Reception & Security Services",
      image: "/images/reception-security.webp",
      icon: BriefcaseBusiness,
    },
    {
      id: "service-vip-protection",
      title: "VIP & Personal Protection",
      image: "/images/vip-protection.webp",
      icon: UserRound,
    },
  ],
};

function Services({ language }) {
  const text = {
    de: {
      eyebrow: "UNSERE LEISTUNGEN",
    },
    en: {
      eyebrow: "OUR SERVICES",
    },
  };
  const copy = text[language] ?? text.de;

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative flex flex-col border-b border-white/[0.06] bg-[#080909] px-5 pb-0 pt-3 sm:px-8 sm:pt-4 lg:h-full lg:min-h-0 lg:px-12 lg:pt-2"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center">
        <div className="mb-3 text-center sm:mb-4">
          <p className="text-base font-semibold tracking-[0.12em] text-gold sm:text-lg">
            {copy.eyebrow}
          </p>
          <h2 id="services-title" className="sr-only">{copy.eyebrow}</h2>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4 xl:gap-[18px]">
          {services[language].map((service) => (
          <ServiceCard
            key={service.title}
            id={service.id}
            image={service.image}
            title={service.title}
            Icon={service.icon}
            href="#contact"
          />
          ))}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-y-3 border-t border-gold/40 bg-black px-2 py-3 sm:grid-cols-3 lg:mt-3 lg:grid-cols-5 lg:px-4 lg:py-2">
          {[
            [Handshake, language === "de" ? "Professionell" : "Professional"],
            [ShieldCheck, language === "de" ? "Zuverlässig" : "Reliable"],
            [Gem, language === "de" ? "Diskret" : "Discreet"],
            [Clock3, language === "de" ? "24/7 Einsatzbereit" : "Available 24/7"],
            [MapPin, language === "de" ? "Frankfurt a. M. & Rhein-Main" : "Frankfurt & Rhine-Main"],
          ].map(([Icon, label]) => (
            <div key={label} className="flex min-h-10 items-center justify-center gap-2 text-base text-white">
              <Icon size={23} strokeWidth={1.8} className="shrink-0 text-gold" aria-hidden="true" />
              <span className="leading-tight">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
