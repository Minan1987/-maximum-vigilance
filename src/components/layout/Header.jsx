import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";

const navigation = {
  de: [
    { label: "Startseite", href: "#home" },
    { label: "Über uns", href: "#about" },
    { label: "Leistungen", href: "#services", dropdown: true },
    { label: "Referenzen", href: "#references" },
    { label: "Karriere", href: "#careers" },
    { label: "Kontakt", href: "#contact" },
  ],
  en: [
    { label: "Home", href: "#home" },
    { label: "About us", href: "#about" },
    { label: "Services", href: "#services", dropdown: true },
    { label: "References", href: "#references" },
    { label: "Careers", href: "#careers" },
    { label: "Contact", href: "#contact" },
  ],
};

function Brand({ onClick }) {
  return (
    <a
      href="#home"
      onClick={onClick}
      aria-label="MV SECURITY – Maximum Vigilance"
      className="flex shrink-0 items-center gap-2 sm:gap-2.5"
    >
      <img
        src="/images/logo.webp"
        alt=""
        className="h-11 w-11 object-contain sm:h-[50px] sm:w-[50px]"
      />
      <span className="flex flex-col leading-none [font-family:Georgia,'Times_New_Roman',serif]">
        <span className="text-[17px] font-semibold tracking-[0.07em] text-[#e9c66e] sm:text-[19px]">
          MV SECURITY
        </span>
        <span className="mt-0.5 text-[9px] tracking-[0.15em] text-[#e9c66e] sm:text-[10px]">
          MAXIMUM VIGILANCE
        </span>
        <span className="mt-1 text-[7px] tracking-normal text-white/90 sm:text-[8px]">
          Sicherheitsdienste UG (haftungsbeschränkt)
        </span>
      </span>
    </a>
  );
}

function Header({ language, setLanguage }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = navigation[language] ?? navigation.de;

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50 border-b border-white/10 bg-[#080a0b]/80 backdrop-blur-md">
      <div className="mx-auto flex h-[64px] max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:grid lg:h-[72px] lg:grid-cols-[1fr_auto_1fr] lg:px-12">
        <Brand onClick={closeMenu} />

        <nav aria-label={language === "de" ? "Hauptnavigation" : "Main navigation"} className="hidden items-center justify-center gap-5 lg:flex xl:gap-7">
          {links.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              className={`group flex h-[72px] items-center gap-1 border-b transition-colors ${
                index === 0
                  ? "border-gold text-gold"
                  : "border-transparent text-white/90 hover:border-gold hover:text-gold"
              }`}
            >
              <span className="text-base">{item.label}</span>
              {item.dropdown && <ChevronDown size={15} aria-hidden="true" />}
            </a>
          ))}
        </nav>

        <div className="hidden justify-self-end lg:block">
          <LanguageSwitcher language={language} setLanguage={setLanguage} />
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <LanguageSwitcher language={language} setLanguage={setLanguage} />
          <button
            type="button"
            aria-label={menuOpen ? (language === "de" ? "Menü schließen" : "Close menu") : (language === "de" ? "Menü öffnen" : "Open menu")}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-gold hover:text-gold"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label={language === "de" ? "Hauptnavigation" : "Main navigation"}
          className="border-t border-white/10 bg-[#090b0c]/95 px-5 py-3 backdrop-blur-lg lg:hidden"
        >
          {links.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className={`flex min-h-12 items-center justify-between border-b border-white/10 text-base transition-colors last:border-b-0 hover:text-gold ${index === 0 ? "text-gold" : "text-white"}`}
            >
              {item.label}
              {item.dropdown && <ChevronDown size={16} aria-hidden="true" />}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

export default Header;
