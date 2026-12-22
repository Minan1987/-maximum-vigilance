import { AtSign, Camera, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "../../data/siteConfig";

const footerCopy = {
  de: {
    navigation: "Navigation",
    services: "Leistungen",
    contact: "Kontakt",
    legal: ["Datenschutz", "Impressum"],
    rights: "Alle Rechte vorbehalten.",
  },
  en: {
    navigation: "Navigation",
    services: "Services",
    contact: "Contact",
    legal: ["Privacy policy", "Legal notice"],
    rights: "All rights reserved.",
  },
};

const navLinks = {
  de: [
    ["Startseite", "/"],
    ["Über uns", "/about"],
    ["Leistungen", "/services"],
    ["Referenzen", "/referenzen"],
    ["Karriere", "/karriere"],
    ["Kontakt", "/contact"],
  ],
  en: [
    ["Home", "/"],
    ["About us", "/about"],
    ["Services", "/services"],
    ["References", "/referenzen"],
    ["Careers", "/karriere"],
    ["Contact", "/contact"],
  ],
};

const serviceLinks = {
  de: [
    "Sicherheitsdienst & Bewachung",
    "Objektschutz",
    "Veranstaltungssicherheit",
    "Empfangs- & Sicherheitsdienste",
    "VIP- & Personenschutz",
  ],
  en: [
    "Security Services & Guarding",
    "Property Protection",
    "Event Security",
    "Reception & Security Services",
    "VIP & Personal Protection",
  ],
};

function Footer({ language }) {
  const copy = footerCopy[language] ?? footerCopy.de;
  const address = siteConfig.contact.address[language] ?? siteConfig.contact.address.de;
  const socialIcon = { Contact: AtSign, Instagram: Camera };

  return (
    <footer id="contact" className="border-t border-white/10 bg-[radial-gradient(ellipse_at_55%_0%,rgba(214,174,85,0.06),transparent_55%),#080909] px-5 pb-6 pt-10 sm:px-8 sm:pt-12 lg:px-12">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-9 pb-9 sm:grid-cols-2 lg:grid-cols-[1.15fr_0.7fr_1.05fr_1.3fr] lg:gap-8">
        <div>
          <a href="/" aria-label="MV SECURITY – Maximum Vigilance" className="inline-flex items-center gap-3">
            <img src="/images/logo.webp" alt="" className="h-14 w-14 object-contain" />
            <span className="flex flex-col leading-none [font-family:Georgia,'Times_New_Roman',serif]">
              <span className="text-xl font-semibold tracking-[0.07em] text-[#e9c66e]">MV SECURITY</span>
              <span className="mt-1 text-[11px] tracking-[0.15em] text-[#e9c66e]">MAXIMUM VIGILANCE</span>
              <span className="mt-1.5 text-[8px] tracking-normal text-white/90">Sicherheitsdienste UG (haftungsbeschränkt)</span>
            </span>
          </a>
        </div>

        <div>
          <h2 className="mb-3 text-base font-semibold text-white">{copy.navigation}</h2>
          <ul className="space-y-2">
            {navLinks[language].map(([label, href]) => (
              <li key={href}>
                <a href={href} className="text-base text-white/70 transition-colors hover:text-gold-light">{label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-base font-semibold text-white">{copy.services}</h2>
          <ul className="space-y-2">
            {serviceLinks[language].map((label) => (
              <li key={label}>
                <a href="/services" className="text-base leading-relaxed text-white/70 transition-colors hover:text-gold-light">{label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-base font-semibold text-white">{copy.contact}</h2>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 text-base text-white/75">
              <MapPin size={19} aria-hidden="true" className="mt-0.5 shrink-0 text-gold" />
              <span>{address}</span>
            </li>
            <li>
              <a href={`tel:${siteConfig.contact.phone.value.replaceAll(" ", "")}`} className="flex items-center gap-3 text-base text-white/75 transition-colors hover:text-gold-light">
                <Phone size={18} aria-hidden="true" className="shrink-0 text-gold" />
                <span>{siteConfig.contact.phone.value}</span>
              </a>
            </li>
            {siteConfig.contact.emails.map((email) => (
              <li key={email}>
                <a href={`mailto:${email}`} className="flex items-center gap-3 break-all text-base text-white/75 transition-colors hover:text-gold-light">
                  <Mail size={18} aria-hidden="true" className="shrink-0 text-gold" />
                  <span>{email}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex items-center gap-3">
            {siteConfig.socialLinks.map((social) => {
              const Icon = socialIcon[social.name];
              const isExternal = /^https?:\/\//.test(social.href);
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noreferrer" : undefined}
                  aria-label={social.name === "Contact" ? copy.contact : social.name}
                  title={social.isPlaceholder ? `${social.name} (placeholder link)` : social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:border-gold hover:text-gold"
                >
                  <Icon size={19} aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1440px] flex-col gap-3 border-t border-white/10 pt-5 text-base text-white/65 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} MV SECURITY. {copy.rights}</p>
        <div className="flex items-center gap-4">
          <a href="#datenschutz" className="transition-colors hover:text-gold-light">{copy.legal[0]}</a>
          <span aria-hidden="true" className="text-white/30">|</span>
          <a href="#impressum" className="transition-colors hover:text-gold-light">{copy.legal[1]}</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
