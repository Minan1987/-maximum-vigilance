function LanguageSwitcher({ language, setLanguage }) {
  return (
    <div
      aria-label={language === "de" ? "Sprache auswählen" : "Select language"}
      className="flex h-10 items-center rounded-full border border-gold/70 px-3 text-base font-medium"
    >
      <button
        type="button"
        aria-pressed={language === "de"}
        onClick={() => setLanguage("de")}
        className={`min-w-7 py-1 transition-colors ${language === "de" ? "text-gold" : "text-white/75 hover:text-gold"}`}
      >
        DE
      </button>
      <span aria-hidden="true" className="mx-2 text-white/35">
        |
      </span>
      <button
        type="button"
        aria-pressed={language === "en"}
        onClick={() => setLanguage("en")}
        className={`min-w-7 py-1 transition-colors ${language === "en" ? "text-gold" : "text-white/75 hover:text-gold"}`}
      >
        EN
      </button>
    </div>
  );
}

export default LanguageSwitcher;
