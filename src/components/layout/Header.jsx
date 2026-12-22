import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import LanguageSwitcher from "./LanguageSwitcher";
import Button from "../common/Button";

const navigation = {
  de: [
    { label: "Startseite", href: "/" },
    { label: "Über uns", href: "/about" },
    { label: "Leistungen", href: "/services", dropdown: true },
    { label: "Referenzen", href: "/referenzen" },
    { label: "Karriere", href: "/karriere" },
    { label: "Kontakt", href: "/contact" },
  ],
  en: [
    { label: "Home", href: "/" },
    { label: "About us", href: "/about" },
    { label: "Services", href: "/services", dropdown: true },
    { label: "References", href: "/referenzen" },
    { label: "Careers", href: "/karriere" },
    { label: "Contact", href: "/contact" },
  ],
};

const serviceSubmenu = {
  de: [
    ["Sicherheitsdienst & Bewachung", "/services#service-security"],
    ["Objektschutz", "/services#service-property-protection"],
    ["Veranstaltungssicherheit", "/services#service-event-security"],
    ["Empfangs- & Sicherheitsdienste", "/services#service-reception"],
    ["VIP- & Personenschutz", "/services#service-vip-protection"],
  ],
  en: [
    ["Security Services & Guarding", "/services#service-security"],
    ["Property Protection", "/services#service-property-protection"],
    ["Event Security", "/services#service-event-security"],
    ["Reception & Security Services", "/services#service-reception"],
    ["VIP & Personal Protection", "/services#service-vip-protection"],
  ],
};

function Brand({ onClick }) {
  return (
    <Link
      to="/"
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
    </Link>
  );
}

function Header({ language, setLanguage }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const links = navigation[language] ?? navigation.de;
  const serviceLinks = serviceSubmenu[language] ?? serviceSubmenu.de;
  const { pathname } = useLocation();

  const closeMenu = () => {
    setMenuOpen(false);
    setMobileServicesOpen(false);
  };

  return (
    <header className="absolute inset-x-0 top-0 z-50 border-b border-white/10 bg-[#080a0b]/80 backdrop-blur-md">
      <div className="mx-auto flex h-[64px] max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:grid lg:h-[72px] lg:grid-cols-[1fr_auto_1fr] lg:px-12">
        <Brand onClick={closeMenu} />

        <nav aria-label={language === "de" ? "Hauptnavigation" : "Main navigation"} className="hidden items-center justify-center gap-5 lg:flex xl:gap-7">
          {links.map((item) => {
            const isActive = item.href === pathname;
            const linkClass = `flex h-[72px] items-center gap-1 border-b text-base transition-colors ${
              isActive
                ? "border-gold text-gold"
                : "border-transparent text-white/90 hover:border-gold hover:text-gold"
            }`;

            if (!item.dropdown) {
              if (item.href === "/" || item.href === "/about" || item.href === "/karriere" || item.href === "/referenzen" || item.href === "/contact") {
                return <Link key={item.href} to={item.href} className={linkClass}>{item.label}</Link>;
              }
              return <a key={item.href} href={item.href} className={linkClass}>{item.label}</a>;
            }

            return (
              <div key={item.href} className="group relative h-[72px]">
                <a href={item.href} className={linkClass} aria-haspopup="true">
                  {item.label}<ChevronDown size={15} aria-hidden="true" className="transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
                </a>
                <div className="invisible pointer-events-none absolute left-1/2 top-full z-[60] w-[290px] -translate-x-1/2 translate-y-2 rounded-lg border border-gold/45 bg-[#090b0c]/[0.98] p-2 opacity-0 shadow-[0_16px_36px_rgba(0,0,0,0.55)] transition duration-200 group-hover:visible group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  {serviceLinks.map(([label, href]) => (
                    <a key={href} href={href} className="flex min-h-11 items-center rounded-md px-3 text-base text-white/90 transition-colors hover:bg-white/[0.06] hover:text-gold focus-visible:bg-white/[0.06] focus-visible:text-gold focus-visible:outline-none">
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>

        <div className="hidden justify-self-end lg:block">
          <LanguageSwitcher language={language} setLanguage={setLanguage} />
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <LanguageSwitcher language={language} setLanguage={setLanguage} />
          <Button
            as="button"
            variant="bare"
            type="button"
            aria-label={menuOpen ? (language === "de" ? "Menü schließen" : "Close menu") : (language === "de" ? "Menü öffnen" : "Open menu")}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-gold hover:text-gold"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label={language === "de" ? "Hauptnavigation" : "Main navigation"}
          className="border-t border-white/10 bg-[#090b0c]/95 px-5 py-3 backdrop-blur-lg lg:hidden"
        >
          {links.map((item) => {
            const isActive = item.href === pathname;
            if (!item.dropdown) {
              const className = `flex min-h-12 items-center justify-between border-b border-white/10 text-base transition-colors last:border-b-0 hover:text-gold ${isActive ? "text-gold" : "text-white"}`;
              if (item.href === "/" || item.href === "/about" || item.href === "/karriere" || item.href === "/referenzen" || item.href === "/contact") {
                return <Link key={item.href} to={item.href} onClick={closeMenu} className={className}>{item.label}</Link>;
              }
              return (
                <a key={item.href} href={item.href} onClick={closeMenu} className={className}>
                  {item.label}
                </a>
              );
            }

            return (
              <div key={item.href} className="border-b border-white/10">
                <div className="flex min-h-12 items-center">
                  <a href={item.href} onClick={closeMenu} className="flex min-h-12 flex-1 items-center text-base text-white transition-colors hover:text-gold">{item.label}</a>
                  <Button as="button" variant="bare" type="button" aria-label={language === "de" ? "Leistungen anzeigen" : "Show services"} aria-expanded={mobileServicesOpen} onClick={() => setMobileServicesOpen((open) => !open)} className="flex h-11 w-11 items-center justify-center text-white transition-colors hover:text-gold">
                    <ChevronDown size={17} aria-hidden="true" className={`transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} />
                  </Button>
                </div>
                {mobileServicesOpen && (
                  <div className="pb-2 pl-3">
                    {serviceLinks.map(([label, href]) => (
                      <a key={href} href={href} onClick={closeMenu} className="flex min-h-11 items-center border-t border-white/[0.06] pl-3 text-base text-white/75 transition-colors hover:text-gold">
                        {label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      )}
    </header>
  );
}

export default Header;
