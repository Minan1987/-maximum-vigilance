import { ArrowDown, ArrowRight, Mouse, Play } from "lucide-react";

const content = {
  de: {
    eyebrow: "PROFESSIONELLE SICHERHEITSDIENSTE",
    title: "SICHERHEIT BEGINNT",
    accent: "MIT VERTRAUEN",
    subtitle: "Diskret. Zuverlässig. Kompetenz auf höchstem Niveau.",
    services: "Unsere Leistungen",
    contact: "Kontakt aufnehmen",
    film: "MV SECURITY",
    filmLength: "in 60 Sekunden",
    scroll: "Scrollen",
  },
  en: {
    eyebrow: "PROFESSIONAL SECURITY SERVICES",
    title: "SECURITY BEGINS",
    accent: "WITH TRUST",
    subtitle: "Discreet. Reliable. Expertise at the highest level.",
    services: "Our services",
    contact: "Get in touch",
    film: "MV SECURITY",
    filmLength: "in 60 seconds",
    scroll: "Scroll",
  },
};

function Hero({ language }) {
  const text = content[language] ?? content.de;

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[660px] items-center overflow-hidden bg-[#080a0b] pt-[82px] sm:min-h-[680px] lg:h-[74svh] lg:min-h-[620px] lg:max-h-[780px]"
    >
      <img
        src="/images/hero-frankfurt.jpg"
        alt=""
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[70%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,7,9,0.96)_0%,rgba(5,7,9,0.84)_26%,rgba(5,7,9,0.48)_53%,rgba(5,7,9,0.08)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(5,7,9,0.45)_0%,transparent_32%,rgba(5,7,9,0.12)_100%)]" />
      <div className="pointer-events-none absolute -left-20 bottom-10 -z-10 h-64 w-64 rotate-[32deg] border-l border-gold/20" />

      <div className="mx-auto w-full max-w-[1440px] px-6 pb-20 pt-10 sm:px-10 lg:px-12">
        <div className="max-w-[660px]">
          <p className="mb-4 text-base font-semibold tracking-[0.18em] text-gold-light sm:mb-5">
            {text.eyebrow}
          </p>
          <h1
            id="hero-title"
            className="text-[clamp(2.5rem,5.6vw,5rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-white [text-shadow:0_3px_24px_rgba(0,0,0,0.45)]"
          >
            {text.title}
            <br />
            <span className="text-gold-light">{text.accent}</span>
          </h1>
          <p className="mt-5 max-w-[520px] text-base leading-relaxed text-white/90 sm:mt-6 sm:text-lg">
            {text.subtitle}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:gap-4">
            <a
              href="#services"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-gold bg-gradient-to-r from-[#d8aa4a] to-[#f0ca75] px-5 text-base font-semibold text-[#15110a] shadow-[0_8px_30px_rgba(214,174,85,0.2)] transition duration-300 hover:-translate-y-0.5 hover:brightness-110"
            >
              {text.services}
              <ArrowRight size={19} aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-white/65 bg-black/20 px-5 text-base font-medium text-white backdrop-blur-sm transition duration-300 hover:border-gold hover:bg-black/50 hover:text-gold-light"
            >
              {text.contact}
            </a>
          </div>

          <a
            href="#about"
            aria-label={`${text.film} ${text.filmLength}`}
            className="mt-6 inline-flex min-h-12 items-center gap-3 text-white/90 transition-colors hover:text-gold-light"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold text-gold transition-colors hover:bg-gold hover:text-black">
              <Play size={16} fill="currentColor" aria-hidden="true" />
            </span>
            <span className="flex flex-col text-base leading-snug">
              <span className="font-semibold">{text.film}</span>
              <span className="text-white/75">{text.filmLength}</span>
            </span>
          </a>
        </div>
      </div>

      <a
        href="#services"
        className="absolute bottom-7 left-6 hidden flex-col items-center gap-2 text-base text-white/75 transition-colors hover:text-gold-light sm:flex lg:left-10"
      >
        <Mouse size={22} strokeWidth={1.4} aria-hidden="true" />
        <span>{text.scroll}</span>
        <ArrowDown size={16} aria-hidden="true" />
      </a>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
    </section>
  );
}

export default Hero;
