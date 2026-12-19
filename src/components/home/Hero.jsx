import { ArrowRight } from "lucide-react";

const content = {
  de: {
    title: "SICHERHEIT BEGINNT",
    secondTitle: "MIT VERTRAUEN",
    subtitle: "Professionell. Diskret. Zuverlässig.",
    services: "UNSERE LEISTUNGEN",
    contact: "KONTAKT",
  },
  en: {
    title: "SECURITY BEGINS",
    secondTitle: "WITH TRUST",
    subtitle: "Professional. Discreet. Reliable.",
    services: "OUR SERVICES",
    contact: "CONTACT US",
  },
};

function Hero({ language }) {
  const text = content[language];

  return (
    <section
      id="home"
      className="relative min-h-[720px] h-screen max-h-[950px] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/hero-frankfurt.jpg')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/30 to-black/15" />

      <div className="relative z-10 w-full max-w-[1400px] px-5 pt-24 text-center lg:pl-[20%]">
        <h2 className="font-serif font-bold text-gold-light text-4xl sm:text-5xl lg:text-7xl leading-tight drop-shadow-lg">
          {text.title}
          <br />
          {text.secondTitle}
        </h2>

        <p className="mt-6 text-xl md:text-2xl lg:text-3xl text-white drop-shadow-md">
          {text.subtitle}
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <a
            href="#services"
            className="flex items-center gap-3 border-2 border-gold bg-[#111]/90 px-7 py-4 text-gold font-semibold transition-all hover:bg-gold hover:text-black">
            {text.services}
            <ArrowRight size={20} />
          </a>

          <a
            href="#contact"
            className="flex items-center gap-3 border-2 border-gold bg-[#111]/90 px-7 py-4 text-gold font-semibold transition-all hover:bg-gold hover:text-black">
            {text.contact}
            <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
