import { ArrowRight } from "lucide-react";
import Button from "./Button";

const defaultCopy = {
  de: {
    title: "Sie suchen den passenden Sicherheitspartner?",
    description: "Wir beraten Sie persönlich und entwickeln eine passende Lösung.",
    button: "JETZT KONTAKTIEREN",
    label: "Kontakt aufnehmen",
  },
  en: {
    title: "Looking for the right security partner?",
    description: "We will advise you personally and develop a suitable solution.",
    button: "CONTACT US NOW",
    label: "Contact us",
  },
};

function ContactCTA({
  language,
  title,
  description,
  buttonLabel,
  eyebrow,
  href = "/contact",
  className = "",
}) {
  const copy = defaultCopy[language] ?? defaultCopy.de;

  return (
    <section aria-label={copy.label} className={`relative isolate overflow-hidden bg-[#080808] px-5 py-16 text-center sm:px-8 sm:py-20 lg:px-12 lg:py-24 ${className}`.trim()}>
      <img
        src="/images/frankfurt-security-watch.webp"
        alt=""
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        style={{ objectPosition: "center" }}
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,8,8,0.9),rgba(8,8,8,0.72),rgba(8,8,8,0.9))]" />
      <div className="mx-auto max-w-3xl">
        <p className="mb-3 text-base font-semibold tracking-[0.2em] text-[#E7D7B5]">{eyebrow ?? "MV SECURITY"}</p>
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">{title ?? copy.title}</h2>
        <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">{description ?? copy.description}</p>
        <Button href={href} className="mt-7">
          {buttonLabel ?? copy.button}<ArrowRight size={18} aria-hidden="true" />
        </Button>
      </div>
    </section>
  );
}

export default ContactCTA;
