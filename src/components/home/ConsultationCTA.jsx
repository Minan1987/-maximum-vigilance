import { ArrowRight } from "lucide-react";
import Button from "../common/Button";

const content = {
  de: {
    message: "Sicherheit für Ihr Unternehmen, Ihre Veranstaltung oder Ihr Projekt?",
    cta: "Jetzt beraten lassen",
  },
  en: {
    message: "Security for your company, event or project?",
    cta: "Request a consultation",
  },
};

function ConsultationCTA({ language }) {
  const copy = content[language] ?? content.de;

  return (
    <section aria-label={language === "de" ? "Beratung anfragen" : "Request a consultation"} className="bg-[#080909] px-5 py-9 sm:px-8 sm:py-11 lg:px-12 lg:py-[46px]">
      <div className="relative mx-auto flex max-w-[1440px] flex-col overflow-hidden rounded-2xl border border-gold/80 bg-[#121312] shadow-[0_0_34px_rgba(214,174,85,0.12)] md:min-h-[120px] md:flex-row md:items-center">
        <div className="absolute inset-0">
          <img
            src="/images/hero-frankfurt.webp"
            alt=""
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-[#101111]/90 to-[#101111]" />
        </div>
        <p className="relative z-10 flex-1 px-6 py-6 text-xl font-medium leading-snug text-white sm:px-8 md:py-7 md:pl-[38%] md:text-[22px]">
          {copy.message}
        </p>
        <Button
          href="#contact"
          className="relative z-10 m-5 mt-0 self-center md:mx-8 md:my-0 md:shrink-0"
        >
          {copy.cta}
          <ArrowRight size={18} aria-hidden="true" />
        </Button>
      </div>
    </section>
  );
}

export default ConsultationCTA;
