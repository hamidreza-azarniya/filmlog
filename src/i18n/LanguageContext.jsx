import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  defaultLanguage,
  detectInitialLanguage,
  getTranslation,
  languageStorageKey,
  supportedLanguages,
} from "./translations.js";

const LanguageContext = createContext(null);

const interpolate = (value, variables) =>
  value.replace(/\{(\w+)\}/g, (match, name) =>
    variables[name] == null ? match : variables[name],
  );

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(detectInitialLanguage);

  const dir = language === "fa" ? "rtl" : "ltr";

  const setLanguage = useCallback((nextLanguage) => {
    if (supportedLanguages.includes(nextLanguage)) {
      setLanguageState(nextLanguage);
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((current) => (current === "en" ? "fa" : "en"));
  }, []);

  const t = useCallback(
    (key, variables = {}) => {
      const value =
        getTranslation(language, key) ??
        getTranslation(defaultLanguage, key) ??
        key;

      return typeof value === "string" ? interpolate(value, variables) : value;
    },
    [language],
  );

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = dir;
    root.dataset.language = language;
    document.title = t("meta.title");

    try {
      window.localStorage.setItem(languageStorageKey, language);
    } catch {
      // Ignore storage failures; the language still applies for this session.
    }
  }, [language, dir, t]);

  const value = useMemo(
    () => ({
      language,
      dir,
      isRTL: dir === "rtl",
      setLanguage,
      toggleLanguage,
      t,
    }),
    [language, dir, setLanguage, toggleLanguage, t],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside a LanguageProvider");
  }

  return context;
}
