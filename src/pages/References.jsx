import { Building2, ConciergeBell, ShieldCheck, UsersRound, ArrowRight } from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import ServicesCTA from "../components/services/ServicesCTA";
import "./References.css";

const content = {
  de: {
    home: "Startseite",
    page: "Referenzen",
    eyebrow: "UNSERE REFERENZEN",
    title: "SICHERHEIT, DIE VERTRAUEN SCHAFFT",
    description: "MV SECURITY bietet maßgeschneiderte Sicherheitslösungen für Unternehmen, Immobilien, Veranstaltungen und den persönlichen Schutz – in Frankfurt am Main und der gesamten Rhein-Main-Region.",
    sectionTitle: "EINBLICKE IN UNSERE EINSATZBEREICHE",
    cards: ["Objektschutz", "Veranstaltungssicherheit", "Empfangs- & Sicherheitsdienste", "VIP- & Personenschutz"],
  },
  en: {
    home: "Home",
    page: "References",
    eyebrow: "OUR REFERENCES",
    title: "SECURITY THAT BUILDS TRUST",
    description: "MV SECURITY provides tailored security solutions for businesses, properties, events and personal protection in Frankfurt am Main and across the Rhine-Main region.",
    sectionTitle: "A LOOK AT OUR AREAS OF WORK",
    cards: ["Property Protection", "Event Security", "Reception & Security Services", "VIP & Personal Protection"],
  },
};

const cards = [
  { image: "/images/object-protection.webp", icon: Building2, href: "/services#service-property-protection", alt: { de: "Modernes Bürogebäude als Beispiel für Objektschutz", en: "Modern office building representing property protection" } },
  { image: "/images/event-security.webp", icon: UsersRound, href: "/services#service-event-security", alt: { de: "Sicherheitskraft bei einer Veranstaltung mit Gästen im Hintergrund", en: "Security professional at an event with guests in the background" } },
  { image: "/images/reception-security.webp", icon: ConciergeBell, href: "/services#service-reception", alt: { de: "Empfangssituation in einer eleganten Lobby", en: "Reception area in an elegant lobby" } },
  { image: "/images/vip-protection.webp", icon: ShieldCheck, href: "/services#service-vip-protection", alt: { de: "Personenschützer neben einem Fahrzeug", en: "Personal protection professional beside a vehicle" } },
];

function References({ language, setLanguage }) {
  const copy = content[language] ?? content.de;

  return (
    <>
      <Header language={language} setLanguage={setLanguage} />
      <main>
        <section aria-label={language === "de" ? "Sicherheitskraft in Frankfurt am Main" : "Security professional in Frankfurt am Main"} className="internal-page-hero relative isolate overflow-hidden bg-[#080808] pt-[64px] lg:pt-[72px]">
          <img src="/images/references-banner.webp" alt="" fetchPriority="high" className="internal-page-hero__image references-hero-image object-center" />
        </section>

        <section className="references-content bg-[#0b0c0d] px-5 pb-14 pt-5 text-white sm:px-8 sm:pb-16 sm:pt-7 lg:px-12 lg:pb-20">
          <div className="mx-auto max-w-[1440px]">
            <nav aria-label={language === "de" ? "Brotkrumennavigation" : "Breadcrumb"} className="mb-4 flex items-center gap-2 text-base text-white/70">
              <a href="/" className="transition-colors hover:text-gold-light">{copy.home}</a>
              <span aria-hidden="true" className="text-gold">/</span>
              <span aria-current="page" className="text-white">{copy.page}</span>
            </nav>
            <p className="text-base font-semibold tracking-[0.16em] text-gold-light">{copy.eyebrow}</p>
            <h1 className="mt-2 text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight tracking-wide text-white">{copy.title}</h1>
            <p className="mt-2 max-w-[1050px] text-base leading-relaxed text-white/80 sm:text-lg">{copy.description}</p>

            <div className="mt-6 border-t border-white/15 pt-5 sm:mt-7 sm:pt-6">
              <div className="mb-5 h-[3px] w-14 bg-gold" />
              <h2 className="text-2xl font-semibold leading-tight sm:text-3xl">{copy.sectionTitle}</h2>
              <div className="references-grid mt-5 grid gap-4 sm:grid-cols-2 sm:gap-5">
                {cards.map(({ image, icon: Icon, href, alt }, index) => (
                  <a key={href} href={href} className="references-card group relative isolate block overflow-hidden rounded-xl border border-gold/45 bg-[#141414] shadow-[0_8px_24px_rgba(0,0,0,.25)] transition duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_14px_32px_rgba(214,174,85,.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light">
                    <img src={image} alt={alt[language] ?? alt.de} loading="lazy" className="references-card__image aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-[1.025]" />
                    <div className="flex min-h-[58px] items-center gap-3 border-t border-gold/25 bg-gradient-to-r from-[#111] to-[#1d1b17] px-4 sm:min-h-[62px] sm:px-5">
                      <Icon aria-hidden="true" className="h-7 w-7 shrink-0 text-gold" strokeWidth={1.7} />
                      <span className="min-w-0 flex-1 border-l border-gold/60 pl-3 text-base font-semibold leading-snug text-white sm:pl-4">{copy.cards[index]}</span>
                      <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0 text-gold transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <ServicesCTA language={language} />
      </main>
      <Footer language={language} />
    </>
  );
}

export default References;
