import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, CalendarCheck, ChevronDown, LockKeyhole,
  Mail, MapPin, Send, ShieldCheck, X,
} from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import Button from "../components/common/Button";
import "./Contact.css";

const content = {
  de: {
    home: "Startseite", page: "Kontakt", eyebrow: "KONTAKT", title: "Kontaktieren Sie uns",
    description: "Sie haben Fragen, benötigen ein individuelles Sicherheitskonzept oder wünschen ein unverbindliches Angebot? Wir sind für Sie da – schnell, diskret und zuverlässig.",
    contactLabel: "KONTAKT AUFNEHMEN", partnerTitle: "Ihr Partner für Sicherheit in Deutschland",
    partnerText: "Wenn Sie einen Sicherheitsdienst suchen, der professionell handelt und Sicherheit ganzheitlich versteht, ist MV SECURITY Ihr Ansprechpartner.",
    request: "Jetzt Anfrage stellen", callback: "Rückruf anfordern", contactData: "Kontaktdaten",
    email: "E-Mail", region: "Einsatzgebiet", regionValue: "Frankfurt am Main & Rhein-Main-Region",
    formTitle: "Kontaktformular", formIntro: "Senden Sie uns Ihre Anfrage – wir melden uns schnellstmöglich bei Ihnen.",
    firstName: "Vorname", lastName: "Nachname", emailAddress: "E-Mail-Adresse", phone: "Telefonnummer (optional)",
    subject: "Betreff wählen", message: "Ihre Nachricht", privacyStart: "Ich habe die", privacyLink: "Datenschutzhinweise", privacyEnd: "gelesen und stimme der Verarbeitung meiner Daten zur Bearbeitung meiner Anfrage zu.",
    privacyTitle: "Datenschutzhinweise zur Kontaktanfrage",
    privacyDetails: [
      ["Welche Daten?", "Die mit * gekennzeichneten Angaben (Vor- und Nachname, E-Mail-Adresse, Betreff und Nachricht) sind erforderlich. Ihre Telefonnummer ist freiwillig."],
      ["Wofür werden sie verwendet?", "Wir verwenden die Angaben, um Ihre Anfrage zu prüfen und zu beantworten. Mit dem Absenden werden die Formulardaten zur Bearbeitung an MV SECURITY übermittelt."],
      ["Einwilligung und Ihre Rechte", "Die Verarbeitung erfolgt auf Grundlage Ihrer Einwilligung. Sie können eine erteilte Einwilligung für die Zukunft widerrufen oder Fragen zu Ihren Daten an info@maximum-vigilance.de richten."],
    ],
    send: "Nachricht senden", sending: "Wird gesendet…", required: "Bitte füllen Sie alle Pflichtfelder aus und stimmen Sie der Datenschutzerklärung zu.",
    success: "Vielen Dank. Ihre Nachricht wurde versendet.", failure: "Ihre Nachricht konnte derzeit nicht gesendet werden. Bitte versuchen Sie es später erneut oder schreiben Sie an info@maximum-vigilance.de.",
    unavailable: "Das Kontaktformular ist derzeit nicht verbunden. Bitte schreiben Sie an info@maximum-vigilance.de.",
    benefitsTitle: "Ihre Anfrage in guten Händen", benefits: [
      ["Schnelle Rückmeldung", "Wir bearbeiten Ihre Anfrage zeitnah und zuverlässig."],
      ["Individuelle Beratung", "Persönlich, diskret und auf Ihre Anforderungen abgestimmt."],
      ["Vertrauliche Behandlung", "Ihre Angaben werden vertraulich behandelt."],
    ],
    faqLabel: "FAQ", faqTitle: "Häufig gestellte Fragen", faqIntro: "Antworten auf häufige Fragen zu unseren Sicherheitsdienstleistungen.",
    questions: [
      ["Welche Sicherheitsdienstleistung benötige ich?", "Das hängt von Ihren individuellen Anforderungen ab. Wir besprechen Anlass, Umfeld und gewünschtes Schutzniveau und beraten Sie zu einer passenden Lösung."],
      ["Sind Ihre Mitarbeiter geschult und qualifiziert?", "Eingesetzte Mitarbeitende werden entsprechend den Anforderungen des jeweiligen Einsatzes ausgewählt. Die erforderlichen Qualifikationen und Aufgaben stimmen wir im Beratungsgespräch ab."],
      ["Bieten Sie eine 24/7-Überwachung an?", "Der zeitliche Umfang wird passend zum Auftrag vereinbart. Teilen Sie uns Ihren Bedarf über das Kontaktformular mit, damit wir die Möglichkeiten besprechen können."],
      ["Wie schnell kann der Service eingerichtet werden?", "Der Start hängt von Einsatzart, Umfang und Verfügbarkeit ab. Nach Ihrer Anfrage klären wir den möglichen Zeitplan persönlich mit Ihnen."],
      ["Wie kann ich den Service anfordern?", "Nutzen Sie das Kontaktformular oder schreiben Sie direkt an info@maximum-vigilance.de. Wir besprechen anschließend die Anforderungen und nächsten Schritte."],
      ["Bieten Sie auch technische Sicherheitssysteme an?", "Wir klären im Gespräch, welche organisatorischen und technischen Maßnahmen für Ihren Bedarf relevant sind und welche Leistungen vereinbart werden können."],
    ],
    mapTitle: "Unternehmensanschrift", mapOpen: "In Google Maps öffnen",
    subjects: ["Allgemeine Anfrage", "Sicherheitsdienst", "Objektschutz", "Veranstaltungssicherheit", "Empfangs- & Sicherheitsdienste", "VIP- & Personenschutz", "Sonstiges"],
  },
  en: {
    home: "Home", page: "Contact", eyebrow: "CONTACT", title: "Contact us",
    description: "Have a question, need a tailored security plan or want a no-obligation quote? We are here to help — promptly, discreetly and reliably.",
    contactLabel: "GET IN TOUCH", partnerTitle: "Your security partner in Germany",
    partnerText: "If you are looking for a security provider that acts professionally and takes a comprehensive approach to safety, MV SECURITY is here to help.",
    request: "Send an enquiry", callback: "Request a callback", contactData: "Contact details",
    email: "Email", region: "Service area", regionValue: "Frankfurt am Main & Rhine-Main region",
    formTitle: "Contact form", formIntro: "Send us your enquiry and we will get back to you as soon as possible.",
    firstName: "First name", lastName: "Last name", emailAddress: "Email address", phone: "Phone number (optional)",
    subject: "Choose a subject", message: "Your message", privacyStart: "I have read the", privacyLink: "privacy information", privacyEnd: "and agree to the processing of my data to handle this enquiry.",
    privacyTitle: "Privacy information for your enquiry",
    privacyDetails: [
      ["What data?", "Fields marked * (first name, last name, email address, subject and message) are required. Your phone number is optional."],
      ["How is it used?", "We use the details to review and respond to your enquiry. When you submit the form, its data is sent to MV SECURITY for handling."],
      ["Consent and your rights", "Processing is based on your consent. You may withdraw consent for future processing or direct questions about your data to info@maximum-vigilance.de."],
    ],
    send: "Send message", sending: "Sending…", required: "Complete the required fields and accept the privacy terms.",
    success: "Thank you. Your message has been sent.", failure: "Your message could not be sent right now. Please try again later or email info@maximum-vigilance.de.",
    unavailable: "The contact form is not connected at this time. Please email info@maximum-vigilance.de.",
    benefitsTitle: "Your enquiry is in good hands", benefits: [
      ["Prompt response", "We handle your enquiry promptly and reliably."],
      ["Personal advice", "Discreet guidance tailored to your requirements."],
      ["Confidential handling", "Your details are treated confidentially."],
    ],
    faqLabel: "FAQ", faqTitle: "Frequently asked questions", faqIntro: "Answers to common questions about our security services.",
    questions: [
      ["Which security service do I need?", "It depends on your requirements. We discuss the occasion, environment and desired level of protection, then advise you on a suitable approach."],
      ["Are your staff trained and qualified?", "Staff are selected according to the requirements of each assignment. We discuss the necessary qualifications and responsibilities during consultation."],
      ["Do you offer 24/7 monitoring?", "The service schedule is agreed to match the assignment. Tell us what you need through the contact form so we can discuss available options."],
      ["How quickly can the service start?", "Timing depends on the type and scope of service and availability. After your enquiry, we will discuss a possible schedule with you."],
      ["How can I request a service?", "Use the contact form or email info@maximum-vigilance.de directly. We can then discuss your requirements and next steps."],
      ["Do you also provide technical security systems?", "We can discuss which organizational and technical measures are relevant to your needs and what services can be agreed."],
    ],
    mapTitle: "Company address", mapOpen: "Open in Google Maps",
    subjects: ["General enquiry", "Security services", "Property protection", "Event security", "Reception & security services", "VIP & personal protection", "Other"],
  },
};

const apiEndpoint = import.meta.env.VITE_CONTACT_API_URL;
const companyAddress = "Rossertstraße 5, 65830 Kriftel, Deutschland";
const companyMapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(companyAddress)}&output=embed`;

function Contact({ language, setLanguage }) {
  const copy = content[language] ?? content.de;
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSending, setIsSending] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const privacyDialogRef = useRef(null);
  const privacyTriggerRef = useRef(null);

  useEffect(() => {
    const dialog = privacyDialogRef.current;
    if (!dialog) return;
    if (isPrivacyOpen && !dialog.open) dialog.showModal();
    if (!isPrivacyOpen && dialog.open) dialog.close();
  }, [isPrivacyOpen]);

  async function submitContact(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    if (!apiEndpoint) {
      setStatus({ type: "error", message: copy.unavailable });
      return;
    }
    setIsSending(true);
    setStatus({ type: "", message: "" });
    try {
      const response = await fetch(apiEndpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error("delivery_failed");
      form.reset();
      setStatus({ type: "success", message: copy.success });
    } catch {
      setStatus({ type: "error", message: copy.failure });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <>
      <Header language={language} setLanguage={setLanguage} />
      <main className="contact-page">
        <section aria-label={language === "de" ? "MV SECURITY – Kontakt" : "MV SECURITY – Contact"} className="internal-page-hero relative isolate overflow-hidden bg-[#080808] pt-[64px] lg:pt-[72px]">
          <img src="/images/contact-banner.webp" alt="" fetchPriority="high" className="internal-page-hero__image contact-hero-image" />
        </section>

        <section className="contact-intro px-5 pb-8 pt-5 sm:px-8 sm:pb-10 sm:pt-7 lg:px-12">
          <div className="mx-auto max-w-[1440px]">
            <nav aria-label={language === "de" ? "Brotkrumennavigation" : "Breadcrumb"} className="mb-4 flex items-center gap-2 text-base text-[#504a40]">
              <a href="/" className="transition-colors hover:text-gold-dark">{copy.home}</a><span aria-hidden="true" className="text-gold">/</span><span aria-current="page">{copy.page}</span>
            </nav>
            <p className="text-base font-semibold tracking-[0.16em] text-gold-dark">{copy.eyebrow}</p>
            <h1 className="mt-1 text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#111]">{copy.title}</h1>
            <p className="mt-2 max-w-[900px] text-base leading-relaxed text-[#3d3a35] sm:text-lg">{copy.description}</p>
          </div>
        </section>

        <section className="contact-overview px-5 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
          <div className="mx-auto grid max-w-[1440px] gap-8 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:gap-14">
            <div>
              <p className="text-base font-semibold tracking-[0.14em] text-gold-dark">{copy.contactLabel}</p>
              <h2 className="mt-3 max-w-2xl text-3xl font-semibold leading-tight text-[#101010] sm:text-4xl">{copy.partnerTitle}</h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#38342d] sm:text-lg">{copy.partnerText}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="#contact-form">{copy.request}<ArrowRight size={18} aria-hidden="true" /></Button>
                <Button href="mailto:info@maximum-vigilance.de?subject=R%C3%BCckruf%20anfordern" variant="outline-light">{copy.callback}</Button>
              </div>
            </div>
            <div className="contact-info-card rounded-2xl p-6 text-white shadow-[0_16px_40px_rgba(12,12,12,.18)] sm:p-8">
              <h3 className="text-xl font-semibold">{copy.contactData}</h3>
              <div className="mt-5 grid gap-5">
                <a className="flex items-start gap-4 text-base text-white/85 transition-colors hover:text-gold-light" href="mailto:info@maximum-vigilance.de">
                  <span className="contact-info-icon"><Mail size={20} aria-hidden="true" /></span><span><span className="block text-base text-white/60">{copy.email}</span><span className="font-semibold">info@maximum-vigilance.de</span></span>
                </a>
                <div className="flex items-start gap-4 text-base text-white/85">
                  <span className="contact-info-icon"><MapPin size={20} aria-hidden="true" /></span><span><span className="block text-base text-white/60">{copy.region}</span><span className="font-semibold">{copy.regionValue}</span></span>
                </div>
              </div>
              <div className="mt-6 flex items-center gap-3 border-t border-white/20 pt-5 text-base text-white/80"><ShieldCheck size={21} className="shrink-0 text-gold" aria-hidden="true" /><span>{copy.benefits[2][1]}</span></div>
            </div>
          </div>
        </section>

        <section id="contact-form" className="contact-form-section scroll-mt-24 px-5 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
          <div className="contact-form-card mx-auto grid max-w-[1440px] overflow-hidden rounded-2xl border border-[#dedbd5] bg-white shadow-[0_14px_45px_rgba(37,25,8,.08)] lg:grid-cols-[1.3fr_.85fr]">
            <div className="p-5 sm:p-8 lg:p-9">
              <h2 className="text-2xl font-semibold text-[#131313] sm:text-3xl">{copy.formTitle}</h2>
              <p className="mt-2 text-base leading-relaxed text-[#4d4a45]">{copy.formIntro}</p>
              <form className="mt-6 space-y-4" onSubmit={submitContact}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="contact-label">{copy.firstName} *<input name="first_name" autoComplete="given-name" required minLength="2" maxLength="80" /></label>
                  <label className="contact-label">{copy.lastName} *<input name="last_name" autoComplete="family-name" required minLength="2" maxLength="80" /></label>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="contact-label">{copy.emailAddress} *<input name="email" type="email" autoComplete="email" required maxLength="254" /></label>
                  <label className="contact-label">{copy.phone}<input name="phone" type="tel" autoComplete="tel" maxLength="60" /></label>
                </div>
                <label className="contact-label">{copy.subject} *
                  <select name="subject" required defaultValue="">
                    <option value="" disabled>{copy.subject}</option>
                    {copy.subjects.map((subject) => <option key={subject} value={subject}>{subject}</option>)}
                  </select>
                </label>
                <label className="contact-label">{copy.message} *<textarea name="message" required minLength="10" maxLength="6000" rows="5" /></label>
                <div className="contact-honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex="-1" autoComplete="off" /></label></div>
                <label className="flex cursor-pointer items-start gap-3 text-base leading-relaxed text-[#302d29]">
                  <input className="contact-checkbox mt-1" type="checkbox" name="privacy_consent" value="yes" required />
                  <span>{copy.privacyStart} <button ref={privacyTriggerRef} type="button" className="font-semibold text-[#95680e] underline decoration-[#c5a15b] underline-offset-2 hover:text-[#6f4a08] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#95680e]" aria-haspopup="dialog" aria-expanded={isPrivacyOpen} onClick={() => setIsPrivacyOpen(true)}>{copy.privacyLink}</button> {copy.privacyEnd} *</span>
                </label>
                <div className="pt-1"><Button as="button" type="submit" disabled={isSending} className="w-full">{isSending ? copy.sending : <>{copy.send}<Send size={18} aria-hidden="true" /></>}</Button></div>
                <p aria-live="polite" role={status.type === "error" ? "alert" : undefined} className={`min-h-6 text-base ${status.type === "success" ? "text-green-800" : "text-red-800"}`}>{status.message}</p>
              </form>
            </div>
            <aside className="contact-benefits relative border-t border-[#e5e1d8] p-5 sm:p-8 lg:border-l lg:border-t-0 lg:p-9">
              <div aria-hidden="true" className="contact-watermark">MV</div>
              <h3 className="relative text-xl font-semibold text-[#171717]">{copy.benefitsTitle}</h3>
              <div className="relative mt-6 grid gap-6">
                {[ShieldCheck, CalendarCheck, LockKeyhole].map((Icon, index) => (
                  <div key={copy.benefits[index][0]} className="flex items-start gap-4">
                    <span className="contact-benefit-icon"><Icon size={25} aria-hidden="true" /></span>
                    <div><h4 className="text-lg font-semibold text-[#171717]">{copy.benefits[index][0]}</h4><p className="mt-1 text-base leading-relaxed text-[#4b4740]">{copy.benefits[index][1]}</p></div>
                  </div>
                ))}
              </div>
              <div className="relative mt-8 overflow-hidden rounded-xl border border-[#d9c79e] bg-white shadow-[0_8px_24px_rgba(37,25,8,.08)]">
                <iframe
                  title={copy.mapTitle}
                  src={companyMapUrl}
                  className="contact-map"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#eee8dc] px-4 py-3 text-base">
                  <span className="font-medium text-[#302d29]">{companyAddress}</span>
                  <a className="font-semibold text-[#95680e] underline decoration-[#c5a15b] underline-offset-2 transition-colors hover:text-[#6f4a08]" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(companyAddress)}`} target="_blank" rel="noreferrer">{copy.mapOpen}</a>
                </div>
              </div>
            </aside>
          </div>
          <dialog ref={privacyDialogRef} className="contact-privacy-modal" aria-labelledby="contact-privacy-title" onClose={() => { setIsPrivacyOpen(false); privacyTriggerRef.current?.focus(); }} onClick={(event) => { if (event.target === event.currentTarget) setIsPrivacyOpen(false); }}>
                <button type="button" className="contact-privacy-close" aria-label={language === "de" ? "Schließen" : "Close"} onClick={() => setIsPrivacyOpen(false)}><X size={22} aria-hidden="true" /></button>
                <p className="text-base font-semibold tracking-[0.14em] text-gold-dark">{copy.privacyLink}</p>
                <h2 id="contact-privacy-title" className="mt-2 pr-8 text-2xl font-semibold leading-tight text-[#141414]">{copy.privacyTitle}</h2>
                <div className="mt-5 grid gap-4 text-base leading-relaxed text-[#3d3a35]">
                  {copy.privacyDetails.map(([heading, detail]) => <p key={heading}><strong className="text-[#171717]">{heading}</strong><br />{detail}</p>)}
                </div>
                <a className="mt-5 inline-block text-base font-semibold text-[#95680e] underline decoration-[#c5a15b] underline-offset-2" href="mailto:info@maximum-vigilance.de">info@maximum-vigilance.de</a>
                <div className="mt-6 flex justify-end"><Button type="button" onClick={() => setIsPrivacyOpen(false)}>{language === "de" ? "Schließen" : "Close"}</Button></div>
          </dialog>
        </section>

        <section className="contact-faq px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
          <div className="mx-auto max-w-[1440px]">
            <div className="grid items-start gap-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-10">
              <div>
                <p className="text-base font-semibold tracking-[0.16em] text-gold-light">{copy.faqLabel}</p>
                <h2 className="mt-2 text-3xl font-semibold leading-tight text-white sm:text-4xl">{copy.faqTitle}</h2>
                <p className="mt-3 text-base leading-relaxed text-white/70">{copy.faqIntro}</p>
                <img src="/images/contact-faq.webp" alt={language === "de" ? "MV SECURITY Sicherheitsmitarbeiter mit Funkgerät" : "MV SECURITY security professional using a radio"} loading="lazy" className="mt-6 aspect-[16/9] w-full rounded-2xl border border-gold/35 object-cover object-center shadow-[0_12px_36px_rgba(0,0,0,.3)]" />
              </div>
              <div className="grid gap-3 lg:mt-[136px]">
                {copy.questions.map(([question, answer]) => (
                  <details key={question} className="contact-faq-item group rounded-xl border border-white/15 bg-white/[0.045] px-5 py-4 transition-colors open:border-gold/55 open:bg-white/[0.07]">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-white marker:hidden"><span>{question}</span><ChevronDown size={20} aria-hidden="true" className="shrink-0 text-gold transition-transform group-open:rotate-180" /></summary>
                    <p className="mt-3 pr-7 text-base leading-relaxed text-white/75">{answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer language={language} />
    </>
  );
}

export default Contact;
