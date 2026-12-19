import { ShieldCheck } from "lucide-react";

function Footer({ language }) {
  const text = {
    de: {
      slogan: "Professionell. Diskret. Zuverlässig.",
      rights: "Alle Rechte vorbehalten.",
      contact: "Kontakt",
    },
    en: {
      slogan: "Professional. Discreet. Reliable.",
      rights: "All rights reserved.",
      contact: "Contact",
    },
  };

  return (
    <footer
      id="contact"
      className="border-t border-gold/30 bg-black px-5 py-12">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-8 md:flex-row">
        <div className="flex items-center gap-3">
          <ShieldCheck size={48} className="text-gold" />

          <div>
            <h2 className="text-2xl font-bold tracking-wider text-gold">
              MV SECURITY
            </h2>

            <p className="text-base text-white">MAXIMUM VIGILANCE</p>
          </div>
        </div>

        <div className="text-center md:text-right">
          <h3 className="mb-3 text-xl font-semibold text-gold">
            {text[language].contact}
          </h3>

          <a
            href="mailto:info@maximum-vigilance.de"
            className="text-base text-white transition-colors hover:text-gold">
            info@maximum-vigilance.de
          </a>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-[1400px] border-t border-white/10 pt-6 text-center text-base text-white/60">
        © {new Date().getFullYear()} MV SECURITY. {text[language].rights}
      </div>
    </footer>
  );
}

export default Footer;
