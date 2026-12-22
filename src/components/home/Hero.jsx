import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ShieldCheck, Phone } from "lucide-react";
import Button from "../common/Button";

const slides = ["/images/sunset-security-guard-frankfurt.webp", "/images/frankfurt-security-watch.webp"];

const content = {
  de: {
    title: "IHR SICHERHEITSPARTNER IN FRANKFURT AM MAIN UND RHEIN-MAIN",
    subtitle: "Sicherheit beginnt mit Vertrauen.",
    services: "Beratung anfordern",
    contact: "Jetzt kontaktieren",
    previous: "Vorheriges Hero-Bild",
    next: "Nächstes Hero-Bild",
    slide: "Hero-Bild",
  },
  en: {
    title: "YOUR SECURITY PARTNER IN FRANKFURT AM MAIN AND THE RHINE-MAIN REGION",
    subtitle: "Security begins with trust.",
    services: "Request a consultation",
    contact: "Contact us now",
    previous: "Previous hero image",
    next: "Next hero image",
    slide: "Hero image",
  },
};

function Hero({ language }) {
  const text = content[language] ?? content.de;
  const [activeSlide, setActiveSlide] = useState(0);
  const [isSecondSlideReady, setIsSecondSlideReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsSecondSlideReady(true), 2500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 7000);

    return () => window.clearInterval(timer);
  }, []);

  const showPreviousSlide = () => {
    setIsSecondSlideReady(true);
    setActiveSlide((current) => (current + slides.length - 1) % slides.length);
  };
  const showNextSlide = () => {
    setIsSecondSlideReady(true);
    setActiveSlide((current) => (current + 1) % slides.length);
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[490px] items-center justify-center overflow-hidden bg-[#080a0b] pt-[72px] sm:min-h-[510px] lg:h-full lg:min-h-0 lg:pt-0"
    >
      {slides.map((slide, index) => (index === 0 || isSecondSlideReady ? (
        <img
          key={slide}
          src={slide}
          alt=""
          aria-hidden="true"
          fetchPriority={index === 0 ? "high" : "low"}
          loading={index === 0 ? "eager" : "lazy"}
          className={`absolute inset-0 -z-20 h-full w-full object-cover object-center transition-opacity duration-700 ${activeSlide === index ? "opacity-100" : "opacity-0"}`}
        />
      ) : null))}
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
            <Button
              href="/contact"
            >
              {text.services}
              <ShieldCheck size={19} aria-hidden="true" />
            </Button>
            <Button
              href="/contact"
              variant="outline"
            >
              <Phone size={18} aria-hidden="true" />{text.contact}
            </Button>
          </div>

        </div>
      </div>
      <div className="absolute bottom-3 right-4 z-10 flex items-center gap-2 sm:bottom-4 sm:right-6">
        <Button as="button" variant="bare" type="button" onClick={showPreviousSlide} aria-label={text.previous} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/45 bg-black/45 text-white transition-colors hover:border-gold hover:text-gold-light">
          <ArrowLeft size={18} aria-hidden="true" />
        </Button>
        <div role="group" className="flex items-center gap-1.5 rounded-full bg-black/35 px-2.5 py-2" aria-label={`${text.slide} ${activeSlide + 1} of ${slides.length}`}>
          {slides.map((slide, index) => (
            <Button key={slide} as="button" variant="bare" type="button" onClick={() => { setIsSecondSlideReady(true); setActiveSlide(index); }} aria-label={`${text.slide} ${index + 1}`} aria-current={activeSlide === index ? "step" : undefined} className={`h-2.5 rounded-full transition-all ${activeSlide === index ? "w-6 bg-gold-light" : "w-2.5 bg-white/70 hover:bg-white"}`} />
          ))}
        </div>
        <Button as="button" variant="bare" type="button" onClick={showNextSlide} aria-label={text.next} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/45 bg-black/45 text-white transition-colors hover:border-gold hover:text-gold-light">
          <ArrowRight size={18} aria-hidden="true" />
        </Button>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
    </section>
  );
}

export default Hero;
