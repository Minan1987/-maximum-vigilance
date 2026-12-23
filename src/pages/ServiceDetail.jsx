import { ArrowRight, Building2, Factory, HardHat, House } from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import Button from "../components/common/Button";
import ContactCTA from "../components/common/ContactCTA";
import Card from "../components/common/Card";
import Breadcrumbs from "../components/common/Breadcrumbs";
import PageBanner from "../components/common/PageBanner";
import SectionTitle from "../components/common/SectionTitle";
import "./ServiceDetail.css";

const content = {
  de: {
    bannerLabel: "Objektschutz – MV SECURITY",
    breadcrumbHome: "Startseite",
    breadcrumbServices: "Leistungen",
    title: "Objektschutz",
    subtitle: "Zuverlässiger Schutz für Ihre Immobilien, Anlagen und Werte.",
    introEyebrow: "OBJEKTSCHUTZ",
    introTitle: "Sicherheit und Werterhalt für Ihre Objekte",
    introDescription: "Wir bieten professionellen Objektschutz für Gewerbe- und Industrieimmobilien, Wohnanlagen, Baustellen und sensible Einrichtungen. Klare Abläufe und individuelle Planung unterstützen Sicherheit, Ordnung und den nachhaltigen Werterhalt Ihrer Immobilie.",
    primaryCta: "Jetzt Beratung anfordern",
    secondaryCta: "Kontakt aufnehmen",
    areasEyebrow: "EINSATZBEREICHE",
    areasTitle: "Unsere Objektschutz-Leistungen im Überblick",
    areasDescription: "Individuelle Sicherheitslösungen für unterschiedliche Anforderungen und Branchen.",
    areas: [
      { title: "Gewerbe- & Büroobjekte", description: "Kontrollgänge und abgestimmte Sicherheitspräsenz für Büro- und Gewerbeflächen.", image: "/images/objektschutz/card-gewerbe.webp", alt: "Modernes Bürogebäude mit beleuchtetem Eingangsbereich", Icon: Building2 },
      { title: "Industrie & Logistik", description: "Zugangskoordination und aufmerksame Präsenz an Produktions- und Lagerstandorten.", image: "/images/objektschutz/card-industrie-logistik.webp", alt: "Sicherheitsmitarbeiter vor einem Logistikstandort mit Laderampen und Gabelstapler", Icon: Factory },
      { title: "Wohnanlagen", description: "Sicherheitspräsenz und abgestimmte Kontrollen für Wohn- und Mischobjekte.", image: "/images/objektschutz/card-wohnanlagen.webp", alt: "Moderne Wohnanlage mit begrünten Außenbereichen", Icon: House },
      { title: "Baustellen", description: "Kontrollgänge und Zugangskontrollen zum Schutz von Baustellenbereichen.", image: "/images/objektschutz/card-baustellen.webp", alt: "Sicherheitsmitarbeiter kontrolliert eine Baustelle mit Baukran", Icon: HardHat },
    ],
    ctaEyebrow: "MV SECURITY",
    ctaTitle: "Sichern Sie Ihr Objekt professionell",
    ctaDescription: "Lassen Sie sich persönlich beraten und erhalten Sie ein maßgeschneidertes Sicherheitskonzept für Ihre Immobilie.",
    ctaButton: "Jetzt Kontakt aufnehmen",
    mainImageAlt: "Modernes Bürogebäude mit beleuchteter Fassade und Eingang",
  },
  en: {
    bannerLabel: "Property protection – MV SECURITY",
    breadcrumbHome: "Home",
    breadcrumbServices: "Services",
    title: "Property Protection",
    subtitle: "Reliable protection for your properties, facilities, and assets.",
    introEyebrow: "PROPERTY PROTECTION",
    introTitle: "Security and asset care for your property",
    introDescription: "We provide professional property protection for commercial and industrial buildings, residential complexes, construction sites, and sensitive facilities. Clear procedures and individual planning support security, order, and the long-term care of your property.",
    primaryCta: "Request a consultation",
    secondaryCta: "Contact us",
    areasEyebrow: "AREAS WE SERVE",
    areasTitle: "Property protection services at a glance",
    areasDescription: "Tailored security solutions for different requirements and sectors.",
    areas: [
      { title: "Commercial & office buildings", description: "Patrols and coordinated security presence for office and commercial premises.", image: "/images/objektschutz/card-gewerbe.webp", alt: "Modern office building with an illuminated entrance", Icon: Building2 },
      { title: "Industry & logistics", description: "Access coordination and attentive presence at production and storage sites.", image: "/images/objektschutz/card-industrie-logistik.webp", alt: "Security officer at a logistics facility with loading bays and a forklift", Icon: Factory },
      { title: "Residential complexes", description: "Security presence and coordinated checks for residential and mixed-use properties.", image: "/images/objektschutz/card-wohnanlagen.webp", alt: "Modern residential complex with landscaped grounds", Icon: House },
      { title: "Construction sites", description: "Patrols and access checks to help protect construction areas.", image: "/images/objektschutz/card-baustellen.webp", alt: "Security officer inspecting a construction site with a crane", Icon: HardHat },
    ],
    ctaEyebrow: "MV SECURITY",
    ctaTitle: "Protect your property professionally",
    ctaDescription: "Talk to us and receive a security concept tailored to your property.",
    ctaButton: "Contact us now",
    mainImageAlt: "Modern office building with illuminated facade and entrance",
  },
};

function ServiceAreaCard({ area }) {
  const { Icon } = area;
  return (
    <Card variant="light" className="overflow-hidden shadow-panel transition duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-gold motion-reduce:transform-none">
      {area.image ? (
        <img src={area.image} alt={area.alt} loading="lazy" className="aspect-[8/5] w-full object-cover" />
      ) : (
        <div className="service-detail-placeholder flex aspect-[8/5] flex-col items-center justify-center gap-3 border-b border-gold/20 px-4 text-center" role="img" aria-label={`${area.placeholder}: ${area.title}`}>
          <Icon size={34} strokeWidth={1.6} aria-hidden="true" className="text-gold-dark" />
          <span className="text-base font-semibold tracking-wide text-graphite/70">{area.placeholder}</span>
        </div>
      )}
      <div className="p-5 sm:p-6">
        <span className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-gold/10 text-gold-dark">
          <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
        </span>
        <h3 className="text-xl font-semibold leading-snug text-graphite">{area.title}</h3>
        <p className="mt-2 text-base leading-relaxed text-graphite/75">{area.description}</p>
      </div>
    </Card>
  );
}

function ServiceDetail({ language, setLanguage }) {
  const copy = content[language] ?? content.de;

  return (
    <>
      <Header language={language} setLanguage={setLanguage} />
      <main className="service-detail-page">
        <PageBanner
          image="/images/objektschutz/hero-objektschutz.webp"
          alt=""
          label={copy.bannerLabel}
          objectPosition="center center"
          imageClassName="service-detail-hero-image"
        />

        <section className="bg-cream px-5 pb-8 pt-6 text-graphite sm:px-8 sm:pb-10 sm:pt-8 lg:px-12">
          <div className="mx-auto max-w-[1440px]">
            <Breadcrumbs
              label={language === "de" ? "Brotkrumennavigation" : "Breadcrumb"}
              tone="light"
              className="mb-4"
              items={[
                { label: copy.breadcrumbHome, href: "/" },
                { label: copy.breadcrumbServices, href: "/services" },
                { label: copy.title },
              ]}
            />
            <h1 className="text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-graphite">{copy.title}</h1>
            <p className="mt-2 text-base leading-relaxed text-graphite/80 sm:text-lg">{copy.subtitle}</p>
            <div aria-hidden="true" className="mt-5 h-0.5 w-16 bg-gold-dark" />
          </div>
        </section>

        <section className="bg-cream px-5 pb-12 pt-2 text-graphite sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">
          <div className="mx-auto grid max-w-[1440px] items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <SectionTitle eyebrow={copy.introEyebrow} title={copy.introTitle} align="left" tone="light" className="max-w-2xl" />
              <p className="mt-4 text-base leading-relaxed text-graphite/85 sm:text-lg">{copy.introDescription}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="/contact">{copy.primaryCta}<ArrowRight size={18} aria-hidden="true" /></Button>
                <Button href="/contact" variant="outline-light">{copy.secondaryCta}</Button>
              </div>
            </div>
            <img
              src="/images/objektschutz/objektschutz-main.webp"
              alt={copy.mainImageAlt}
              loading="lazy"
              className="aspect-[3/2] w-full rounded-panel border border-gold/25 object-cover shadow-panel"
            />
          </div>
        </section>

        <section className="border-t border-gold/15 bg-cream-light px-5 py-12 text-graphite sm:px-8 sm:py-16 lg:px-12 lg:py-20">
          <div className="mx-auto max-w-[1440px]">
            <SectionTitle eyebrow={copy.areasEyebrow} title={copy.areasTitle} description={copy.areasDescription} align="left" tone="light" className="mb-8 sm:mb-10" />
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {copy.areas.map((area) => <ServiceAreaCard key={area.title} area={area} />)}
            </div>
          </div>
        </section>

        <ContactCTA
          language={language}
          eyebrow={copy.ctaEyebrow}
          title={copy.ctaTitle}
          description={copy.ctaDescription}
          buttonLabel={copy.ctaButton}
        />
      </main>
      <Footer language={language} />
    </>
  );
}

export default ServiceDetail;
