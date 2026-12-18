import { useLanguage } from "../../i18n/LanguageContext.jsx";

const LanguageSwitcher = () => {
  const { language, t, toggleLanguage } = useLanguage();
  const isEnglish = language === "en";

  const labelKey = isEnglish ? "language.persianName" : "language.englishName";
  const shortLabelKey = isEnglish
    ? "language.persianShort"
    : "language.englishShort";
  const actionKey = isEnglish
    ? "language.switchToPersian"
    : "language.switchToEnglish";

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={t(actionKey)}
      title={t(actionKey)}
      className="lang-switch flex items-center gap-1 rounded-full border border-solid border-(--card-border) px-2 py-1 text-xs font-bold transition-all duration-500 hover:border-(--blue-hover) hover:text-(--blue-hover) sm:gap-1.5 sm:px-3 sm:text-sm"
    >
      <i className="bi bi-translate text-base sm:text-lg" aria-hidden="true" />
      <span className="hidden sm:inline" lang={isEnglish ? "fa" : "en"}>
        {t(labelKey)}
      </span>
      <span className="sm:hidden" lang={isEnglish ? "fa" : "en"}>
        {t(shortLabelKey)}
      </span>
    </button>
  );
};

export default LanguageSwitcher;
