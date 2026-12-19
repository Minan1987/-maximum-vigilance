import { Award, Clock3, Gem, ShieldCheck } from "lucide-react";

const advantages = {
  de: {
    eyebrow: "IHRE VORTEILE",
    title: "Warum MV SECURITY?",
    items: [
      ["Erfahrenes Team", "Qualifizierte und geschulte Sicherheitskräfte"],
      ["Individuelle Konzepte", "Passgenaue Lösungen für jede Anforderung"],
      ["24/7 Einsatzbereitschaft", "Rund um die Uhr für Ihre Sicherheit"],
      ["Diskretion & Vertrauen", "Höchste Professionalität und Verlässlichkeit"],
    ],
  },
  en: {
    eyebrow: "YOUR ADVANTAGES",
    title: "Why MV SECURITY?",
    items: [
      ["Experienced team", "Qualified and trained security personnel"],
      ["Tailored concepts", "Solutions designed for every requirement"],
      ["24/7 availability", "Around the clock for your security"],
      ["Discretion & trust", "Professionalism and reliability"],
    ],
  },
};

const icons = [Award, ShieldCheck, Clock3, Gem];

function Advantages({ language }) {
  const copy = advantages[language] ?? advantages.de;

  return (
    <section
      id="why-us"
      aria-labelledby="advantages-title"
      className="relative isolate overflow-hidden border-b border-white/[0.06] bg-[#090a0b] px-5 py-12 sm:px-8 sm:py-14 lg:px-12 lg:py-[58px]"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 1600 360"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full w-full opacity-50"
      >
        <defs>
          <linearGradient id="gold-wave" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#8f6930" stopOpacity="0.08" />
            <stop offset="0.25" stopColor="#f0c66c" stopOpacity="0.7" />
            <stop offset="0.55" stopColor="#9b763d" stopOpacity="0.2" />
            <stop offset="0.78" stopColor="#f0c66c" stopOpacity="0.65" />
            <stop offset="1" stopColor="#8f6930" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <path d="M0 220 C210 180 260 40 480 112 S800 300 1020 190 1350 40 1600 110" fill="none" stroke="url(#gold-wave)" strokeWidth="2" />
        <path d="M0 228 C210 188 260 48 480 120 S800 308 1020 198 1350 48 1600 118" fill="none" stroke="url(#gold-wave)" strokeOpacity=".38" strokeWidth="1" />
        <path d="M0 236 C210 196 260 56 480 128 S800 316 1020 206 1350 56 1600 126" fill="none" stroke="url(#gold-wave)" strokeOpacity=".22" strokeWidth="1" />
      </svg>

      <div className="mx-auto max-w-[1440px]">
        <div className="mb-7 text-center sm:mb-8">
          <p className="mb-1 text-base font-semibold tracking-[0.2em] text-gold">
            {copy.eyebrow}
          </p>
          <h2 id="advantages-title" className="text-2xl font-semibold text-white sm:text-[30px]">
            {copy.title}
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {copy.items.map(([title, description], index) => {
            const Icon = icons[index];
            return (
              <article key={title} className="flex items-start gap-4">
                <Icon size={42} strokeWidth={1.6} aria-hidden="true" className="shrink-0 text-gold" />
                <div>
                  <h3 className="text-base font-semibold text-white">{title}</h3>
                  <p className="mt-1 text-base leading-relaxed text-white/65">{description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Advantages;
