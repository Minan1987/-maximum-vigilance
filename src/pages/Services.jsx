import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  Gem,
  ShieldCheck,
  Target,
  UserRound,
  UsersRound,
} from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import Button from "../components/common/Button";

const services = [
  {
    id: "service-security",
    Icon: ShieldCheck,
    image: "/images/security-service.webp",
    title: { de: "Sicherheitsdienst & Bewachung", en: "Security Services & Guarding" },
    description: {
      de: "Zuverlässige Sicherheitskräfte für den Schutz von Personen, Werten und Einrichtungen.",
      en: "Reliable security personnel to protect people, assets, and facilities.",
    },
    details: {
      de: ["Zugangskontrollen und Kontrollgänge", "Präsenz an vereinbarten Einsatzorten", "Schutz von Personen, Werten und Einrichtungen"],
      en: ["Access control and patrols", "Presence at agreed locations", "Protection for people, assets, and facilities"],
    },
  },
  {
    id: "service-property-protection",
    Icon: Building2,
    image: "/images/object-protection.webp",
    title: { de: "Objektschutz", en: "Property Protection" },
    description: {
      de: "Umfassender Schutz für Gebäude, Anlagen und Unternehmensstandorte.",
      en: "Comprehensive protection for buildings, facilities, and business locations.",
    },
    details: {
      de: ["Zugänge für befugte Personen koordinieren", "Gebäude und Anlagen im Blick behalten", "Abläufe an Standort und Nutzung anpassen"],
      en: ["Coordinate access for authorised visitors", "Monitor buildings and facilities", "Adapt procedures to each site and its use"],
    },
  },
  {
    id: "service-event-security",
    Icon: UsersRound,
    image: "/images/event-security.webp",
    title: { de: "Veranstaltungssicherheit", en: "Event Security" },
    description: {
      de: "Professionelle Sicherheitskonzepte für Events, Messen und Veranstaltungen.",
      en: "Professional security concepts for events, trade fairs, and gatherings.",
    },
    details: {
      de: ["Einlass und Besucherströme begleiten", "Präsenz in Veranstaltungsbereichen", "Einsatzplanung mit dem Veranstaltungsteam abstimmen"],
      en: ["Support entry and visitor flows", "Maintain a visible presence at event areas", "Coordinate deployment plans with event teams"],
    },
  },
  {
    id: "service-reception",
    Icon: BriefcaseBusiness,
    image: "/images/reception-security.webp",
    title: { de: "Empfangs- & Sicherheitsdienste", en: "Reception & Security Services" },
    description: {
      de: "Repräsentativer Empfang kombiniert mit professioneller Sicherheitskompetenz.",
      en: "A welcoming reception combined with professional security expertise.",
    },
    details: {
      de: ["Gäste professionell empfangen", "Besucher anmelden und Zugänge koordinieren", "Service und Sicherheit am Empfang verbinden"],
      en: ["Welcome guests professionally", "Register visitors and coordinate access", "Bring service and security together at reception"],
    },
  },
  {
    id: "service-vip-protection",
    Icon: UserRound,
    image: "/images/vip-protection.webp",
    title: { de: "VIP- & Personenschutz", en: "VIP & Personal Protection" },
    description: {
      de: "Diskreter und professioneller Schutz für Führungskräfte, Persönlichkeiten und Gäste.",
      en: "Discreet, professional protection for executives, public figures, and guests.",
    },
    details: {
      de: ["Persönliche Schutzbedarfe besprechen", "Begleitung diskret planen", "Abläufe und Wege an den Anlass anpassen"],
      en: ["Discuss individual protection needs", "Plan discreet close protection", "Adapt movements and arrangements to the occasion"],
    },
  },
];

const pageCopy = {
  de: {
    breadcrumbHome: "Startseite",
    breadcrumbServices: "Leistungen",
    heroTitle: "UNSERE SICHERHEITSLEISTUNGEN",
    heroDescription: "Individuelle Sicherheitslösungen für Unternehmen, Veranstaltungen und anspruchsvolle Einsatzbereiche.",
    request: "BERATUNG ANFORDERN",
    introEyebrow: "UNSERE LEISTUNGEN",
    introTitle: "Sicherheitslösungen, die zu Ihrem Bedarf passen",
    introDescription: "Entdecken Sie unsere Leistungsbereiche und erfahren Sie mehr über die jeweiligen Einsatzmöglichkeiten.",
    learnMore: "MEHR ERFAHREN",
    requestService: "LEISTUNG ANFRAGEN",
    benefitsEyebrow: "IHR VORTEIL",
    benefitsTitle: "WARUM MV SECURITY?",
    benefitsIntro: "Sicherheitsdienst mit Verantwortung und klarer Abstimmung",
    benefitsDescription: "Wir richten unsere Sicherheitsleistungen an den konkreten Anforderungen des Einsatzes aus. Persönliche Abstimmung und klare Aufgaben bilden die Grundlage für eine passende Zusammenarbeit.",
    benefitsPoints: ["Bedarf und Einsatzbereich gemeinsam klären", "Sicherheitskonzept auf die Situation abstimmen", "Aufgaben und Abläufe verständlich vereinbaren", "Während des Einsatzes aufmerksam begleiten"],
    aboutButton: "MEHR ÜBER UNS",
    benefits: [
      ["Individuelle Sicherheitskonzepte", "Lösungen passend zu Ihrem Bedarf und Einsatzbereich."],
      ["Qualifiziertes Personal", "Professionelles Auftreten und abgestimmte Aufgaben."],
      ["Zuverlässige Präsenz", "Aufmerksame Begleitung während des vereinbarten Einsatzes."],
      ["Diskretion & Vertrauen", "Ein respektvoller und verantwortungsbewusster Umgang."],
    ],
    ctaTitle: "Sie suchen den passenden Sicherheitspartner?",
    ctaDescription: "Wir beraten Sie persönlich und entwickeln eine passende Lösung.",
    ctaButton: "JETZT KONTAKTIEREN",
    imageAlt: "Sicherheitsdienst in Frankfurt am Main",
  },
  en: {
    breadcrumbHome: "Home",
    breadcrumbServices: "Services",
    heroTitle: "OUR SECURITY SERVICES",
    heroDescription: "Tailored security solutions for businesses, events, and demanding environments.",
    request: "REQUEST A CONSULTATION",
    introEyebrow: "OUR SERVICES",
    introTitle: "Security solutions shaped around your needs",
    introDescription: "Explore our service areas and learn more about the ways each can support your needs.",
    learnMore: "LEARN MORE",
    requestService: "REQUEST THIS SERVICE",
    benefitsEyebrow: "YOUR BENEFITS",
    benefitsTitle: "WHY MV SECURITY?",
    benefitsIntro: "Security services built on responsibility and clear coordination",
    benefitsDescription: "We shape our security services around the specific requirements of each assignment. Personal consultation and clearly agreed responsibilities form the basis of working together.",
    benefitsPoints: ["Discuss needs and the assignment together", "Adapt the security concept to the situation", "Agree responsibilities and procedures clearly", "Provide attentive support during the assignment"],
    aboutButton: "MORE ABOUT US",
    benefits: [
      ["Tailored security concepts", "Solutions shaped around your needs and environment."],
      ["Qualified personnel", "Professional conduct and clearly aligned responsibilities."],
      ["Reliable presence", "Attentive support throughout the agreed assignment."],
      ["Discretion & trust", "A respectful and responsible approach."],
    ],
    ctaTitle: "Looking for the right security partner?",
    ctaDescription: "We will advise you personally and develop a suitable solution.",
    ctaButton: "CONTACT US NOW",
    imageAlt: "Security services in Frankfurt am Main",
  },
};

function ServiceOverviewCard({ service, language, learnMore }) {
  const Icon = service.Icon;

  return (
    <article className="flex min-h-[300px] flex-col rounded-xl border border-[#C5A15B]/50 bg-[#080808] shadow-[0_12px_30px_rgba(0,0,0,0.12)] sm:min-h-[320px]">
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <Icon size={28} strokeWidth={1.7} aria-hidden="true" className="text-[#C5A15B]" />
        <h3 className="mt-4 text-xl font-semibold leading-snug text-white">{service.title[language]}</h3>
        <p className="mt-3 flex-1 text-base leading-relaxed text-white/70">{service.description[language]}</p>
      <Button href={`#${service.id}`} variant="text" className="mt-5 min-h-11">
          {learnMore}<ArrowRight size={17} aria-hidden="true" />
      </Button>
      </div>
    </article>
  );
}

function Services({ language, setLanguage }) {
  const copy = pageCopy[language] ?? pageCopy.de;

  return (
    <>
      <Header language={language} setLanguage={setLanguage} />
      <main>
        <section aria-label={language === "de" ? "Sicherheitsdienst in Frankfurt" : "Security services in Frankfurt"} className="internal-page-hero relative isolate overflow-hidden bg-[#080808] pt-[64px] lg:pt-[72px]">
          <img src="/images/frankfurt-security-watch.webp" alt="" fetchPriority="high" className="internal-page-hero__image object-[0%_top]" />
          <div className="internal-page-hero__overlay" />
        </section>

        <section className="border-b border-white/[0.06] bg-[#0b0c0d] px-5 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
          <div className="mx-auto w-full max-w-[1440px]">
            <nav aria-label={language === "de" ? "Brotkrumennavigation" : "Breadcrumb"} className="mb-7 flex items-center gap-2 text-base text-white/75">
              <a href="/" className="transition-colors hover:text-gold-light">{copy.breadcrumbHome}</a>
              <span aria-hidden="true" className="text-gold">/</span>
              <span aria-current="page" className="text-white">{copy.breadcrumbServices}</span>
            </nav>
            <div>
              <p className="mb-4 text-base font-semibold tracking-[0.2em] text-gold-light">MV SECURITY</p>
              <h1 className="text-[clamp(2rem,4.5vw,4.2rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-white">{copy.heroTitle}</h1>
              <p className="mt-5 max-w-[900px] text-lg leading-relaxed text-white/80 sm:text-xl">{copy.heroDescription}</p>
              <Button href="/#contact" className="mt-7">
                {copy.request}<ArrowRight size={18} aria-hidden="true" />
              </Button>
            </div>
          </div>
        </section>

        <section className="bg-[#E7D7B5] px-5 py-14 text-[#171717] sm:px-8 sm:py-16 lg:px-12 lg:py-20">
          <div className="mx-auto max-w-[1440px]">
            <div className="mx-auto mb-9 max-w-3xl text-center sm:mb-12">
              <p className="mb-3 text-base font-semibold tracking-[0.2em] text-[#C5A15B]">{copy.introEyebrow}</p>
              <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">{copy.introTitle}</h2>
              <p className="mt-4 text-base leading-relaxed text-[#171717]/75">{copy.introDescription}</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {services.map((service) => (
                <ServiceOverviewCard key={service.id} service={service} language={language} learnMore={copy.learnMore} />
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#171717] px-5 py-14 text-white sm:px-8 sm:py-16 lg:px-12 lg:py-20">
          <div className="mx-auto grid max-w-[1440px] items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div>
              <p className="mb-3 text-base font-semibold tracking-[0.2em] text-gold">{copy.benefitsEyebrow}</p>
              <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">{copy.benefitsTitle}</h2>
              <h3 className="mt-5 text-2xl font-semibold leading-snug text-gold-light sm:text-3xl">{copy.benefitsIntro}</h3>
              <p className="mt-5 text-lg leading-relaxed text-white/75">{copy.benefitsDescription}</p>
              <ul className="mt-6 space-y-3">
                {copy.benefitsPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-base leading-relaxed text-white/85">
                    <BadgeCheck size={20} strokeWidth={1.8} aria-hidden="true" className="mt-0.5 shrink-0 text-gold" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <Button href="/about" className="mt-7">
                {copy.aboutButton}<ArrowRight size={18} aria-hidden="true" />
              </Button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {copy.benefits.map(([title, description], index) => {
                const Icon = [Target, UsersRound, ShieldCheck, Gem][index];
                return (
                  <article key={title} className="min-h-[190px] rounded-xl border border-gold/20 bg-[#080808] p-5 sm:p-6">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gold/10">
                      <Icon size={27} strokeWidth={1.7} aria-hidden="true" className="text-gold" />
                    </span>
                    <h3 className="mt-4 text-xl font-semibold text-white">{title}</h3>
                    <p className="mt-2 text-base leading-relaxed text-white/70">{description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-[#080808] px-5 py-16 text-center sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <img src="/images/frankfurt-security-watch.webp" alt="" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,8,8,0.9),rgba(8,8,8,0.72),rgba(8,8,8,0.9))]" />
          <div className="mx-auto max-w-3xl">
            <p className="mb-3 text-base font-semibold tracking-[0.2em] text-[#E7D7B5]">MV SECURITY</p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">{copy.ctaTitle}</h2>
            <p className="mt-4 text-lg text-white/80">{copy.ctaDescription}</p>
            <Button href="/#contact" className="mt-7">
              {copy.ctaButton}<ArrowRight size={18} aria-hidden="true" />
            </Button>
          </div>
        </section>
      </main>
      <Footer language={language} />
    </>
  );
}

export default Services;
