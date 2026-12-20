import { ArrowRight, ShieldCheck, Phone } from "lucide-react";

const content = {
  de: {
    title: "IHR SICHERHEITSPARTNER IN FRANKFURT AM MAIN UND RHEIN-MAIN",
    subtitle: "Sicherheit beginnt mit Vertrauen.",
    services: "Beratung anfordern",
    contact: "Jetzt kontaktieren",
  },
  en: {
    title: "YOUR SECURITY PARTNER IN FRANKFURT AM MAIN AND THE RHINE-MAIN REGION",
    subtitle: "Security begins with trust.",
    services: "Request a consultation",
    contact: "Contact us now",
  },
};

function Hero({ language }) {
  const text = content[language] ?? content.de;

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[490px] items-center justify-center overflow-hidden bg-[#080a0b] pt-[72px] sm:min-h-[510px] lg:h-full lg:min-h-0 lg:pt-0"
    >
      <img
        src="/images/hero-main.webp"
        alt=""
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,7,9,0.48),rgba(5,7,9,0.28)_48%,rgba(5,7,9,0.38)),linear-gradient(0deg,rgba(5,7,9,0.55),transparent_60%,rgba(5,7,9,0.28))]" />

      <div className="mx-auto w-full max-w-[800px] px-5 pb-8 pt-8 text-center sm:px-10 lg:px-12">
        <div className="flex flex-col items-center">
          <img src="/images/logo.webp" alt="MV SECURITY" className="mb-2 h-16 w-16 object-contain sm:h-[76px] sm:w-[76px]" />
          <p className="text-xl font-semibold tracking-[0.08em] text-gold-light [text-shadow:0_2px_12px_#000] sm:text-2xl">MV SECURITY</p>
          <p className="mt-0.5 text-xs tracking-[0.2em] text-white/90 sm:text-sm">MAXIMUM VIGILANCE</p>
          <h1 id="hero-title" className="mt-3 max-w-[700px] text-[clamp(1.35rem,3vw,2.4rem)] font-semibold leading-tight tracking-wide text-white [text-shadow:0_2px_15px_#000]">
            {text.title}
          </h1>
          <p className="mt-3 text-lg italic leading-relaxed text-white [text-shadow:0_2px_10px_#000] sm:text-xl">
            {text.subtitle}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:gap-4">
            <a
              href="#services"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-gold bg-gradient-to-r from-[#d8aa4a] to-[#f0ca75] px-5 text-base font-semibold text-[#15110a] shadow-[0_8px_30px_rgba(214,174,85,0.2)] transition duration-300 hover:-translate-y-0.5 hover:brightness-110"
            >
              {text.services}
              <ShieldCheck size={19} aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-white/65 bg-black/20 px-5 text-base font-medium text-white backdrop-blur-sm transition duration-300 hover:border-gold hover:bg-black/50 hover:text-gold-light"
            >
              <Phone size={18} aria-hidden="true" />{text.contact}
            </a>
          </div>

        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
    </section>
  );
}

export default Hero;
