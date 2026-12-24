import { useEffect, useRef, useState } from "react";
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
    ["Sicherheitsdienst & Bewachung", "/services/sicherheitsdienst-bewachung"],
    ["Objektschutz", "/services/objektschutz"],
    ["Veranstaltungssicherheit", "/services/veranstaltungssicherheit"],
    ["Empfangs- & Sicherheitsdienste", "/services/empfangs-sicherheitsdienste"],
    ["VIP- & Personenschutz", "/services/vip-personenschutz"],
  ],
  en: [
    ["Security Services & Guarding", "/services/sicherheitsdienst-bewachung"],
    ["Property Protection", "/services/objektschutz"],
    ["Event Security", "/services/veranstaltungssicherheit"],
    ["Reception & Security Services", "/services/empfangs-sicherheitsdienste"],
    ["VIP & Personal Protection", "/services/vip-personenschutz"],
  ],
};

const legalCopy = {
  de: {
    privacy: {
      title: "Datenschutzhinweise",
      sections: [
        ["Kontaktanfragen", "Wenn Sie unser Kontaktformular nutzen, verarbeiten wir die dort eingegebenen Angaben – insbesondere Name, E-Mail-Adresse, Betreff und Nachricht sowie freiwillig Ihre Telefonnummer – ausschließlich zur Bearbeitung Ihrer Anfrage."],
        ["Rechtsgrundlage und Speicherdauer", "Die Verarbeitung erfolgt auf Grundlage Ihrer Einwilligung. Wir bewahren die Angaben nur so lange auf, wie dies zur Bearbeitung erforderlich ist oder gesetzliche Pflichten es verlangen."],
        ["Ihre Rechte und Kontakt", "Sie können Ihre Einwilligung für die Zukunft widerrufen und Auskunft, Berichtigung oder Löschung Ihrer Daten anfragen. Schreiben Sie dazu an info@maximum-vigilance.de."],
      ],
    },
    notice: {
      title: "Impressum",
      sections: [
        ["Anbieter", "MV SECURITY – Sicherheitsdienste UG (haftungsbeschränkt)"],
        ["Kontakt", "E-Mail: info@maximum-vigilance.de"],
        ["Weitere Anbieterangaben", "Die vollständige ladungsfähige Anschrift sowie Angaben zur Vertretung und zum Register sind derzeit nicht verlässlich im Projekt hinterlegt. Sie müssen vom Unternehmen bestätigt und ergänzt werden."],
      ],
    },
  },
  en: {
    privacy: {
      title: "Privacy policy",
      sections: [
        ["Contact enquiries", "When you use our contact form, we process the information you enter—especially your name, email address, subject and message, and your phone number if supplied—only to handle your enquiry."],
        ["Basis and retention", "Processing is based on your consent. We retain the information only for as long as needed to handle the enquiry or to meet legal obligations."],
        ["Your rights and contact", "You may withdraw your consent for future processing and request access, correction or deletion of your data. Contact info@maximum-vigilance.de."],
      ],
    },
    notice: {
      title: "Legal notice",
      sections: [
        ["Website provider", "MV SECURITY – Sicherheitsdienste UG (haftungsbeschränkt)"],
        ["Contact", "Email: info@maximum-vigilance.de"],
        ["Further provider details", "The complete service address and verified information about legal representatives and company registration are not currently available in the project. The company must confirm and provide these details."],
      ],
    },
  },
};

function Footer({ language }) {
  const [activeLegal, setActiveLegal] = useState(null);
  const legalDialogRef = useRef(null);
  const copy = footerCopy[language] ?? footerCopy.de;
  const legal = legalCopy[language] ?? legalCopy.de;
  const address = siteConfig.contact.address[language] ?? siteConfig.contact.address.de;
  const socialIcon = { Contact: AtSign, Instagram: Camera };

  useEffect(() => {
    const dialog = legalDialogRef.current;
    if (!dialog) return;
    if (activeLegal && !dialog.open) dialog.showModal();
    if (!activeLegal && dialog.open) dialog.close();
  }, [activeLegal]);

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
            {serviceLinks[language].map(([label, href]) => (
              <li key={href}>
                <a href={href} className="text-base leading-relaxed text-white/70 transition-colors hover:text-gold-light">{label}</a>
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
          <button type="button" onClick={() => setActiveLegal("privacy")} aria-haspopup="dialog" className="transition-colors hover:text-gold-light">{copy.legal[0]}</button>
          <span aria-hidden="true" className="text-white/30">|</span>
          <button type="button" onClick={() => setActiveLegal("notice")} aria-haspopup="dialog" className="transition-colors hover:text-gold-light">{copy.legal[1]}</button>
        </div>
      </div>

      <dialog
        ref={legalDialogRef}
        aria-labelledby="footer-legal-title"
        onCancel={() => setActiveLegal(null)}
        onClick={(event) => { if (event.target === legalDialogRef.current) setActiveLegal(null); }}
        className="fixed inset-0 m-auto max-h-[85vh] w-[min(92vw,640px)] overflow-y-auto rounded-2xl border border-[#c5a15b]/50 bg-[#f7f3e9] p-0 text-[#171717] shadow-2xl backdrop:bg-black/75"
      >
        {activeLegal && (
          <div className="p-6 sm:p-8">
            <div className="mb-5 flex items-start justify-between gap-5 border-b border-[#c5a15b]/35 pb-4">
              <h2 id="footer-legal-title" className="text-2xl font-semibold text-[#171717]">{legal[activeLegal].title}</h2>
              <button type="button" onClick={() => setActiveLegal(null)} aria-label={language === "en" ? "Close dialog" : "Dialog schließen"} className="rounded-full border border-[#171717]/20 px-3 py-1 text-xl leading-none transition-colors hover:border-[#c5a15b] hover:text-[#9b742d]">×</button>
            </div>
            <div className="space-y-5 text-base leading-relaxed text-[#38352f]">
              {legal[activeLegal].sections.map(([heading, detail]) => (
                <p key={heading}><strong className="text-[#171717]">{heading}</strong><br />{detail}</p>
              ))}
            </div>
          </div>
        )}
      </dialog>
    </footer>
  );
}

export default Footer;
