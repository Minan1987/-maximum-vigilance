import { ArrowRight, Building2, ShieldCheck, UsersRound } from "lucide-react";
import { siteConfig } from "../../data/siteConfig";

const content = {
  de: {
    eyebrow: "ÜBER MV SECURITY",
    heading: "Ihr zuverlässiger Sicherheitspartner in Frankfurt und Umgebung",
    description:
      "MV SECURITY steht für professionelle Sicherheitsdienstleistungen und individuelle Schutzkonzepte. Wir setzen auf klare Kommunikation und passende Lösungen für Menschen, Objekte und Veranstaltungen.",
    cta: "Mehr über uns",
    sample: "Beispielwerte – vor Veröffentlichung ersetzen",
  },
  en: {
    eyebrow: "ABOUT MV SECURITY",
    heading: "Your trusted security partner in Frankfurt and the surrounding area",
    description:
      "MV SECURITY provides professional security services and tailored protection concepts. We focus on clear communication and suitable solutions for people, properties and events.",
    cta: "More about us",
    sample: "Example figures – replace before publication",
  },
};

const statIcons = [UsersRound, ShieldCheck, Building2];

function AboutSection({ language }) {
  const copy = content[language] ?? content.de;

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="border-b border-white/[0.06] bg-[#0b0c0d] lg:mt-12"
    >
      <div className="mx-auto grid max-w-[1500px] lg:min-h-[360px] lg:grid-cols-[1.05fr_1.15fr_0.62fr]">
        <div className="relative min-h-[290px] overflow-hidden sm:min-h-[360px] lg:min-h-full">
          <img
            src="/images/security-service.jpg"
            alt={language === "de" ? "Sicherheitskräfte im Einsatz" : "Security personnel on duty"}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/10 to-[#0b0c0d] lg:bg-gradient-to-r lg:from-transparent lg:via-black/10 lg:to-[#0b0c0d]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent lg:hidden" />
        </div>

        <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-7 lg:py-12">
          <p className="mb-2 text-base font-semibold tracking-[0.2em] text-gold">
            {copy.eyebrow}
          </p>
          <h2 id="about-title" className="text-2xl font-semibold leading-snug text-white sm:text-[28px]">
            {copy.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/75">
            {copy.description}
          </p>
          <a
            href="#why-us"
            className="mt-5 inline-flex min-h-12 w-fit items-center gap-3 rounded-lg bg-gradient-to-r from-[#d8aa4a] to-[#f0ca75] px-5 text-base font-semibold text-[#15110a] transition hover:-translate-y-0.5 hover:brightness-110"
          >
            {copy.cta}
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>

        <div className="flex flex-col justify-center gap-5 border-t border-white/10 px-6 py-8 sm:px-10 lg:border-l lg:border-t-0 lg:px-6 lg:py-10">
          {siteConfig.statistics.map((stat, index) => {
            const Icon = statIcons[index];
            return (
              <div key={stat.label.de} className="flex items-center gap-4">
                <Icon size={28} strokeWidth={1.7} aria-hidden="true" className="shrink-0 text-gold" />
                <div>
                  <p className="text-2xl font-semibold leading-none text-white">{stat.value}</p>
                  <p className="mt-1 text-base text-white/70">{stat.label[language] ?? stat.label.de}</p>
                </div>
              </div>
            );
          })}
          <p className="text-base leading-snug text-white/45">{copy.sample}</p>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
