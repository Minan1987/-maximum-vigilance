import {
  ArrowRight,
  BadgeCheck,
  Eye,
  Handshake,
  ShieldCheck,
  Target,
} from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { siteConfig } from "../data/siteConfig";

const aboutContent = {
  de: {
    breadcrumbHome: "Startseite",
    breadcrumbAbout: "Über uns",
    heroTitle: "SICHERHEIT MIT VERANTWORTUNG. VERTRAUEN MIT SYSTEM.",
    heroSubtitle:
      "Wir stehen für professionelle Sicherheitsdienstleistungen, persönliche Betreuung und zuverlässige Schutzkonzepte in Frankfurt am Main und der Rhein-Main-Region.",
    storyEyebrow: "WER WIR SIND",
    storyTitle: "MEHR ALS SICHERHEIT – EIN VERLÄSSLICHER PARTNER",
    story: "Bei MV SECURITY steht der Mensch im Mittelpunkt. Wir verbinden professionelles Auftreten, geschulte Sicherheitskräfte und individuelle Sicherheitskonzepte zu zuverlässigen Lösungen.",
    storyDetail:
      "Von der ersten Abstimmung bis zum Einsatz arbeiten wir aufmerksam, transparent und mit klaren Verantwortlichkeiten. So entstehen Schutzkonzepte, die zu Menschen, Unternehmen und Situationen passen.",
    valuesEyebrow: "WOFÜR WIR STEHEN",
    valuesTitle: "UNSERE MISSION UND WERTE",
    values: [
      ["Unsere Mission", "Sicherheit schaffen und Vertrauen durch verantwortungsvolles Handeln stärken."],
      ["Unsere Vision", "Ein verlässlicher Sicherheitspartner für Unternehmen und Menschen in der Region."],
      ["Unsere Zusammenarbeit", "Persönliche Betreuung und individuelle Lösungen statt Standardkonzepte."],
      ["Unsere Verantwortung", "Professionell, aufmerksam und mit höchstem Verantwortungsbewusstsein handeln."],
    ],
    whyEyebrow: "UNSER ANSPRUCH",
    whyTitle: "WARUM MV SECURITY?",
    whyItems: [
      "Qualifiziertes und geschultes Personal",
      "Individuelle Sicherheitskonzepte",
      "Zuverlässigkeit in jeder Situation",
      "Diskretion und Professionalität",
    ],
    factsTitle: "MV SECURITY IN ZAHLEN",
    imageStoryAlt: "MV SECURITY Empfangsteam in der Firmenlobby",
    imageWhyAlt: "Sicherheitskräfte von MV SECURITY im Einsatz",
  },
  en: {
    breadcrumbHome: "Home",
    breadcrumbAbout: "About us",
    heroTitle: "SECURITY WITH RESPONSIBILITY. TRUST BY DESIGN.",
    heroSubtitle:
      "We provide professional security services, personal support and reliable protection concepts in Frankfurt am Main and the Rhine-Main region.",
    storyEyebrow: "WHO WE ARE",
    storyTitle: "MORE THAN SECURITY — A RELIABLE PARTNER",
    story: "People are at the centre of MV SECURITY. We bring together a professional presence, trained security personnel and individual security concepts to deliver dependable solutions.",
    storyDetail:
      "From the first conversation through each assignment, we work attentively and transparently with clear responsibilities. This lets us shape protection concepts around the people, businesses and situations involved.",
    valuesEyebrow: "WHAT GUIDES US",
    valuesTitle: "OUR MISSION AND VALUES",
    values: [
      ["Our mission", "Create security and strengthen trust through responsible action."],
      ["Our vision", "Be a dependable security partner for people and businesses in the region."],
      ["How we work", "Personal support and tailored solutions instead of standard packages."],
      ["Our responsibility", "Act professionally, attentively and with a strong sense of responsibility."],
    ],
    whyEyebrow: "OUR STANDARD",
    whyTitle: "WHY MV SECURITY?",
    whyItems: [
      "Qualified and trained personnel",
      "Individual security concepts",
      "Reliability in every situation",
      "Discretion and professionalism",
    ],
    factsTitle: "MV SECURITY IN NUMBERS",
    imageStoryAlt: "MV SECURITY reception team in the company lobby",
    imageWhyAlt: "MV SECURITY personnel on duty",
  },
};

const valueIcons = [Target, Eye, Handshake, ShieldCheck];

function About({ language, setLanguage }) {
  const copy = aboutContent[language] ?? aboutContent.de;

  return (
    <>
      <Header language={language} setLanguage={setLanguage} />
      <main>
        <section aria-label={language === "de" ? "Empfangsbereich von MV SECURITY" : "MV SECURITY reception lobby"} className="relative isolate h-[500px] overflow-hidden bg-[#090909] pt-[64px] lg:pt-[72px]">
          <img
            src="/images/about-lobby.webp"
            alt=""
            fetchPriority="high"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_27%]"
          />
          <div className="absolute inset-0 -z-10 bg-black/10" />
        </section>

        <section className="border-b border-white/[0.06] bg-[#0b0c0d] px-5 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
          <div className="mx-auto w-full max-w-[1440px]">
            <nav aria-label={language === "de" ? "Brotkrumennavigation" : "Breadcrumb"} className="mb-7 flex items-center gap-2 text-base text-white/75">
              <a href="/" className="transition-colors hover:text-gold-light">{copy.breadcrumbHome}</a>
              <span aria-hidden="true" className="text-gold">/</span>
              <span aria-current="page" className="text-white">{copy.breadcrumbAbout}</span>
            </nav>
            <div>
              <p className="mb-4 text-base font-semibold tracking-[0.2em] text-gold-light">MV SECURITY</p>
              <h1 className="text-[clamp(2rem,4.5vw,4.2rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-white">
                {copy.heroTitle}
              </h1>
              <p className="mt-5 max-w-[900px] text-lg leading-relaxed text-white/80 sm:text-xl">
                {copy.heroSubtitle}
              </p>
            </div>
          </div>
        </section>

        <section className="border-b border-white/[0.06] bg-[#0b0c0d] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
          <div className="mx-auto grid max-w-[1440px] items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div className="relative overflow-hidden rounded-2xl border border-gold/25 shadow-[0_20px_60px_rgba(0,0,0,0.3)] lg:order-2">
              <img src="/images/about-story-guard.webp" alt={copy.imageStoryAlt} loading="lazy" className="aspect-[16/10] w-full object-cover object-center sm:aspect-[16/9]" />
            </div>
            <div className="py-2 lg:order-1">
              <p className="mb-3 text-base font-semibold tracking-[0.2em] text-gold">{copy.storyEyebrow}</p>
              <h2 className="text-3xl font-semibold leading-tight text-white sm:text-4xl">{copy.storyTitle}</h2>
              <p className="mt-6 text-lg leading-relaxed text-white/85">{copy.story}</p>
              <p className="mt-4 text-base leading-relaxed text-white/65">{copy.storyDetail}</p>
              <a href="#mission-values" className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-lg bg-gradient-to-r from-[#d8aa4a] to-[#f0ca75] px-5 text-base font-semibold text-[#15110a] transition hover:-translate-y-0.5 hover:brightness-110">
                {language === "de" ? "Unsere Werte" : "Our values"}
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section id="mission-values" className="border-b border-white/[0.06] bg-[#080909] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
          <div className="mx-auto max-w-[1440px]">
            <div className="mb-8 max-w-2xl">
              <p className="mb-3 text-base font-semibold tracking-[0.2em] text-gold">{copy.valuesEyebrow}</p>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">{copy.valuesTitle}</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
              {copy.values.map(([title, description], index) => {
                const Icon = valueIcons[index];
                return (
                  <article key={title} className="min-h-[190px] rounded-2xl border border-white/[0.08] bg-[#151515] p-6 sm:p-7">
                    <Icon size={34} strokeWidth={1.7} aria-hidden="true" className="text-gold" />
                    <h3 className="mt-5 text-xl font-semibold text-white">{title}</h3>
                    <p className="mt-2 text-base leading-relaxed text-white/70">{description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="border-b border-white/[0.06] bg-[#0b0c0d] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
          <div className="mx-auto grid max-w-[1440px] items-center gap-9 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <div className="relative overflow-hidden rounded-2xl border border-gold/20">
              <img src="/images/about-team-reception.webp" alt={copy.imageWhyAlt} loading="lazy" className="aspect-[4/3] w-full object-cover object-center" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </div>
            <div>
              <p className="mb-3 text-base font-semibold tracking-[0.2em] text-gold">{copy.whyEyebrow}</p>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">{copy.whyTitle}</h2>
              <ul className="mt-7 space-y-4">
                {copy.whyItems.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-lg text-white/85">
                    <BadgeCheck size={23} strokeWidth={1.8} aria-hidden="true" className="shrink-0 text-gold" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-[#080909] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
          <div className="mx-auto max-w-[1440px] rounded-2xl border border-white/10 bg-[#101111] p-6 sm:p-9 lg:p-12">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="text-2xl font-semibold text-white sm:text-3xl">{copy.factsTitle}</h2>
            </div>
            <div className="mt-8 grid gap-7 sm:grid-cols-3 sm:gap-4">
              {siteConfig.statistics.map((stat) => (
                <div key={stat.label.de} className="text-center">
                  <p className="text-4xl font-semibold text-gold sm:text-5xl">+{stat.value.replace("+", "")}</p>
                  <p className="mt-3 text-base text-white/65">{stat.label[language] ?? stat.label.de}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer language={language} />
    </>
  );
}

export default About;
