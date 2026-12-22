import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  ArrowRight,
  BarChart3,
  FileText,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Smartphone,
  Upload,
  UsersRound,
  Send,
} from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import Button from "../components/common/Button";
import "./Careers.css";

const text = {
  de: {
    home: "Startseite", career: "Karriere", heroTitle: "WERDE TEIL UNSERES TEAMS", heroSubtitle: "Deine Zukunft. Unsere Verantwortung.",
    heroText: "Bewirb dich bei MV SECURITY und werde Teil unseres Bewerberpools für zukünftige Sicherheitseinsätze.",
    aboutTitle: "Karriere bei MV SECURITY", intro: "Du suchst eine verantwortungsvolle Tätigkeit im Sicherheitsbereich? Dann bist du bei uns richtig. Wir bieten dir einen professionellen Arbeits- und Einsatzbereich, ein starkes Team und spannende Einsatzmöglichkeiten.",
    benefits: [
      ["Sichere Perspektive", "Langfristige Einsatzmöglichkeiten in einem wachsenden Umfeld."],
      ["Professionelles Umfeld", "Teamarbeit, klare Strukturen und verlässliche Prozesse."],
      ["Weiterentwicklung", "Wir unterstützen deine fachliche und persönliche Entwicklung."],
    ],
    qrTitle: "Jetzt bewerben – auch mobil!", qrText: "Scanne den QR-Code und öffne das Bewerbungsformular direkt auf deinem Smartphone.",
    formTitle: "Online-Bewerbung", formSubtitle: "MV SECURITY | Bewerbungsformular", fullName: "Vor- und Nachname", namePlaceholder: "Vollständiger Name", phone: "Telefonnummer", phonePlaceholder: "Telefon", email: "E-Mail", emailPlaceholder: "E-Mail", location: "Wohnort", locationPlaceholder: "z. B. Frankfurt am Main", qualification: "Qualifikation nach § 34a GewO", qualifications: ["Sachkundeprüfung §34a", "Unterrichtung §34a", "Fachkraft für Schutz und Sicherheit", "Andere Qualifikation / Noch keine"],
    area: "Gewünschter Einsatzbereich", choose: "Bitte auswählen", areas: ["Sicherheitsdienst & Bewachung", "Objektschutz", "Veranstaltungssicherheit", "Empfangs- & Sicherheitsdienste", "VIP- & Personenschutz"], experience: "Berufserfahrung", experienceOptions: ["Keine Berufserfahrung", "Weniger als 2 Jahre", "bis 5 Jahre", "Mehr als 5 Jahre"], message: "Nachricht", optional: "(optional)", messagePlaceholder: "Weitere Informationen...", upload: "Dokumente hochladen", uploadHelp: "Lebenslauf, §34a-Nachweis und weitere relevante Unterlagen", uploadTypes: "PDF, JPG, JPEG, PNG | max. 10 MB", uploadPrompt: "Dateien auswählen", privacyStart: "Ich habe die", privacyLink: "Datenschutzhinweise", privacyEnd: "gelesen und stimme der Verarbeitung meiner Daten zu.", submit: "Bewerbung senden", sending: "Wird gesendet…", required: "Bitte fülle alle Pflichtfelder aus und bestätige den Datenschutzhinweis.", tooLarge: "Jede Datei darf maximal 10 MB groß sein.", unavailable: "Der Bewerbungsservice ist derzeit nicht verfügbar. Bitte versuche es später erneut.", success: "Vielen Dank. Deine Bewerbung wurde übermittelt.", failure: "Die Bewerbung konnte nicht gesendet werden. Bitte versuche es erneut.",
  },
  en: {
    home: "Home", career: "Careers", heroTitle: "BECOME PART OF OUR TEAM", heroSubtitle: "Your future. Our responsibility.",
    heroText: "Apply to MV SECURITY and join our candidate pool for future security assignments.",
    aboutTitle: "Careers at MV SECURITY", intro: "Are you looking for a responsible role in the security sector? You are in the right place. We offer a professional working environment, a strong team and varied assignments.",
    benefits: [
      ["A secure outlook", "Long-term opportunities in a growing environment."],
      ["A professional workplace", "Teamwork, clear structures and reliable processes."],
      ["Professional growth", "We support your professional and personal development."],
    ],
    qrTitle: "Apply now – on your phone, too!", qrText: "Scan the QR code to open the application form directly on your smartphone.",
    formTitle: "Online application", formSubtitle: "MV SECURITY | Application form", fullName: "First and last name", namePlaceholder: "Full name", phone: "Phone number", phonePlaceholder: "Phone", email: "Email", emailPlaceholder: "Email address", location: "Location", locationPlaceholder: "e.g. Frankfurt am Main", qualification: "Qualification under § 34a GewO", qualifications: ["§34a specialist examination", "§34a instruction", "Certified security professional", "Other qualification / None yet"],
    area: "Preferred area of work", choose: "Please select", areas: ["Security services & guarding", "Property protection", "Event security", "Reception & security services", "VIP & personal protection"], experience: "Professional experience", experienceOptions: ["No professional experience", "Less than 2 years", "Up to 5 years", "More than 5 years"], message: "Message", optional: "(optional)", messagePlaceholder: "Additional information...", upload: "Upload documents", uploadHelp: "CV, §34a certificate and other relevant documents", uploadTypes: "PDF, JPG, JPEG, PNG | max. 10 MB", uploadPrompt: "Choose files", privacyStart: "I have read the", privacyLink: "privacy notice", privacyEnd: "and agree to the processing of my data.", submit: "Send application", sending: "Sending…", required: "Please complete all required fields and accept the privacy notice.", tooLarge: "Each file must be no larger than 10 MB.", unavailable: "The application service is currently unavailable. Please try again later.", success: "Thank you. Your application has been submitted.", failure: "The application could not be sent. Please try again.",
  },
};

const benefitIcons = [ShieldCheck, UsersRound, BarChart3];
const MAX_FILE_SIZE = 10 * 1024 * 1024;

function Careers({ language, setLanguage }) {
  const copy = text[language] ?? text.de;
  const applicationUrl = `${window.location.origin}/karriere#bewerbung`;
  const [files, setFiles] = useState([]);
  const [status, setStatus] = useState("");
  const [isSending, setIsSending] = useState(false);

  async function submitApplication(event) {
    event.preventDefault();
    setStatus("");
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    if (files.some((file) => file.size > MAX_FILE_SIZE)) {
      setStatus(copy.tooLarge);
      return;
    }
    const endpoint = import.meta.env.VITE_CAREERS_API_URL;
    if (!endpoint) {
      setStatus(copy.unavailable);
      return;
    }
    setIsSending(true);
    try {
      const response = await fetch(endpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success !== true) throw new Error("Application request failed");
      setStatus(copy.success);
      form.reset();
      setFiles([]);
    } catch {
      setStatus(copy.failure);
    } finally {
      setIsSending(false);
    }
  }

  const inputClass = "mt-1.5 min-h-11 w-full rounded-md border border-[#b9b9b9] bg-white/80 px-3 text-base text-[#171717] outline-none transition placeholder:text-[#777] focus:border-[#c5a15b] focus:ring-2 focus:ring-[#c5a15b]/20";
  const labelClass = "block text-base font-semibold text-[#171717]";

  return (
    <>
      <Header language={language} setLanguage={setLanguage} />
      <main className="careers-page">
        <section aria-label={language === "de" ? "Karriere bei MV SECURITY" : "Careers at MV SECURITY"} className="careers-banner internal-page-hero">
          <img src="/images/careers-banner.webp" alt="" fetchPriority="high" className="careers-banner__image internal-page-hero__image" />
        </section>
        <section className="careers-content relative overflow-hidden px-5 pb-12 pt-5 sm:px-8 sm:pb-16 sm:pt-7 lg:px-12 lg:pb-20">
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 opacity-60 [background:repeating-radial-gradient(ellipse_at_100%_100%,transparent_0,transparent_12px,rgba(197,161,91,.38)_13px,transparent_14px,transparent_25px)]" />
          <div className="careers-content__inner relative mx-auto max-w-[1320px]">
            <nav aria-label={language === "de" ? "Brotkrumennavigation" : "Breadcrumb"} className="mb-4 flex gap-2 text-base text-[#555]">
              <a href="/" className="hover:text-[#a98745]">{copy.home}</a><span className="text-[#c5a15b]">/</span><span aria-current="page">{copy.career}</span>
            </nav>
            <div className="border-l-[3px] border-[#c5a15b] pl-4 sm:pl-5">
              <h1 className="[font-family:Georgia,'Times_New_Roman',serif] text-[clamp(2rem,4.3vw,3.8rem)] font-bold leading-[1.05]">{copy.heroTitle.split(" ").slice(0, -2).join(" ")} <span className="text-[#bd9140]">{copy.heroTitle.split(" ").slice(-2).join(" ")}</span></h1>
              <p className="mt-2 text-xl font-bold sm:text-2xl">{copy.heroSubtitle}</p>
              <p className="mt-1 text-base leading-relaxed text-[#373737] sm:text-lg">{copy.heroText}</p>
            </div>

            <div className="careers-layout mt-8 grid items-start gap-8 xl:gap-11">
              <aside className="careers-intro">
                <h2 className="max-w-[390px] [font-family:Georgia,'Times_New_Roman',serif] text-3xl font-bold leading-[1.04] sm:text-4xl">{copy.aboutTitle}</h2>
                <div className="careers-accent-rule mt-3 h-[3px] w-24 bg-gradient-to-r from-[#c5a15b] to-transparent" />
                <p className="mt-3 text-base leading-[1.42] sm:text-lg">{copy.intro}</p>
                <div className="careers-benefits mt-5 border-y border-[#c5a15b]/40">
                  {copy.benefits.map(([title, description], index) => {
                    const Icon = benefitIcons[index];
                    return <article key={title} className="flex gap-4 border-b border-[#c5a15b]/35 py-4 last:border-b-0 sm:gap-5">
                      <Icon aria-hidden="true" className="mt-1 h-10 w-10 shrink-0 text-[#b8862c] sm:h-12 sm:w-12" strokeWidth={1.7} />
                      <div><h3 className="[font-family:Georgia,'Times_New_Roman',serif] text-xl font-bold leading-tight sm:text-[22px]">{title}</h3><p className="mt-1 text-base leading-snug">{description}</p></div>
                    </article>;
                  })}
                </div>
                <a href="#bewerbung" className="careers-qr-card mt-5 grid items-center gap-4 rounded-2xl bg-[#111] p-4 text-white shadow-[0_12px_30px_rgba(30,20,5,.18)] sm:p-5">
                  <span className="careers-qr-code" aria-label={language === "de" ? "QR-Code zum Bewerbungsformular" : "QR code for the application form"}>
                    <QRCodeSVG value={applicationUrl} size={140} level="H" bgColor="#FFFFFF" fgColor="#000000" includeMargin title={language === "de" ? "QR-Code zum Bewerbungsformular" : "QR code for the application form"} className="careers-qr-code__svg" />
                    <img src="/images/logo.webp" alt="" aria-hidden="true" className="careers-qr-code__logo" />
                  </span>
                  <div><Smartphone aria-hidden="true" className="mb-2 h-7 w-7 text-[#c5a15b]" /><h3 className="[font-family:Georgia,'Times_New_Roman',serif] text-xl font-bold leading-tight sm:text-2xl">{copy.qrTitle}</h3><p className="mt-3 text-base leading-snug text-white/85">{copy.qrText}</p></div>
                </a>
              </aside>

              <section id="bewerbung" className="careers-form-card scroll-mt-24 rounded-2xl border border-white/80 p-5 shadow-[0_14px_45px_rgba(37,25,8,.12)] sm:p-7 lg:p-8">
                <div className="mb-4 flex items-center gap-3 border-b border-[#c5a15b]/40 pb-3">
                  <FileText aria-hidden="true" className="h-9 w-9 shrink-0 text-[#b8862c]" strokeWidth={1.8} />
                  <div><h2 className="[font-family:Georgia,'Times_New_Roman',serif] text-2xl font-bold leading-tight sm:text-3xl">{copy.formTitle}</h2><p className="text-base text-[#373737] sm:text-lg">{copy.formSubtitle}</p></div>
                </div>
                <form onSubmit={submitApplication} noValidate className="space-y-3">
                  <label className={labelClass}>{copy.fullName} <span className="text-[#bd9140]">*</span><span className="relative block"><Phone aria-hidden="true" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#575757]" /><input className={`${inputClass} pl-10`} name="name" autoComplete="name" placeholder={copy.namePlaceholder} required minLength={2} /></span></label>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className={labelClass}>{copy.phone} <span className="text-[#bd9140]">*</span><span className="relative block"><Phone aria-hidden="true" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#575757]" /><input className={`${inputClass} pl-10`} name="phone" type="tel" autoComplete="tel" placeholder={copy.phonePlaceholder} required /></span></label>
                    <label className={labelClass}>{copy.email} <span className="text-[#bd9140]">*</span><span className="relative block"><Mail aria-hidden="true" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#575757]" /><input className={`${inputClass} pl-10`} name="email" type="email" autoComplete="email" placeholder={copy.emailPlaceholder} required /></span></label>
                  </div>
                  <label className={labelClass}>{copy.location}<span className="relative block"><MapPin aria-hidden="true" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#575757]" /><input className={`${inputClass} pl-10`} name="location" autoComplete="address-level2" placeholder={copy.locationPlaceholder} /></span></label>
                  <fieldset><legend className={labelClass}>{copy.qualification} <span className="text-[#bd9140]">*</span></legend><div className="careers-choice-list mt-1 grid gap-y-1">{copy.qualifications.map((label) => <label key={label} className="flex min-h-7 items-center gap-2 text-base text-[#222]"><input className="h-5 w-5 accent-[#bd9140]" type="radio" name="qualification" value={label} required />{label}</label>)}</div></fieldset>
                  <label className={labelClass}>{copy.area} <span className="text-[#bd9140]">*</span><select className={inputClass} name="area" defaultValue="" required><option value="" disabled>{copy.choose}</option>{copy.areas.map((area) => <option key={area} value={area}>{area}</option>)}</select></label>
                  <fieldset><legend className={labelClass}>{copy.experience} <span className="text-[#bd9140]">*</span></legend><div className="careers-choice-list mt-1 grid gap-y-1">{copy.experienceOptions.map((label) => <label key={label} className="flex min-h-7 items-center gap-2 text-base text-[#222]"><input className="h-5 w-5 accent-[#bd9140]" type="radio" name="experience" value={label} required />{label}</label>)}</div></fieldset>
                  <label className={labelClass}>{copy.message} <span className="font-normal text-[#555]">{copy.optional}</span><textarea className={`${inputClass} min-h-20 resize-y py-2`} name="message" placeholder={copy.messagePlaceholder} rows="3" maxLength="4000" /></label>
                  <label className="block rounded-lg border border-dashed border-[#aaa] bg-white/40 p-3"><span className="flex items-center gap-3"><Upload aria-hidden="true" className="h-8 w-8 shrink-0 text-[#b8862c]" /><span><span className="block text-base font-bold text-[#171717]">{copy.upload}</span><span className="block text-base leading-snug text-[#444]">{copy.uploadHelp}</span><span className="block text-sm text-[#555]">{copy.uploadTypes}</span></span></span><input className="mt-2 block w-full text-base text-[#333] file:mr-3 file:rounded-md file:border-0 file:bg-[#eee6d6] file:px-3 file:py-2 file:text-base file:font-semibold" type="file" name="documents[]" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" multiple onChange={(event) => setFiles(Array.from(event.target.files ?? []))} aria-label={copy.uploadPrompt} /></label>
                  <label className="flex items-start gap-2 text-base leading-snug text-[#171717]"><input className="mt-1 h-5 w-5 shrink-0 accent-[#bd9140]" type="checkbox" name="privacy_consent" value="yes" required /><span><span className="text-[#bd9140]">*</span> {copy.privacyStart} <a href="/#datenschutz" className="font-semibold text-[#9b7122] underline underline-offset-2">{copy.privacyLink}</a> {copy.privacyEnd}</span></label>
                  {status && <p role="status" aria-live="polite" className={`text-base font-medium ${status === copy.success ? "text-green-800" : "text-red-800"}`}>{status}</p>}
                  <Button disabled={isSending} type="submit" className="w-full"><Send aria-hidden="true" className="h-5 w-5" />{isSending ? copy.sending : copy.submit}<ArrowRight aria-hidden="true" className="h-4 w-4" /></Button>
                </form>
              </section>
            </div>
          </div>
        </section>
      </main>
      <Footer language={language} />
    </>
  );
}

export default Careers;
