function LanguageSwitcher({ language, setLanguage }) {
  return (
    <div className="flex items-center gap-3 text-sm font-medium">
      <button
        onClick={() => setLanguage("de")}
        className={`transition-colors ${
          language === "de" ? "text-gold" : "text-white/70 hover:text-gold"
        }`}>
        DE
      </button>

      <span className="text-white/30">|</span>

      <button
        onClick={() => setLanguage("en")}
        className={`transition-colors ${
          language === "en" ? "text-gold" : "text-white/70 hover:text-gold"
        }`}>
        EN
      </button>
    </div>
  );
}

export default LanguageSwitcher;
