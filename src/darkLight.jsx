import { useState, useEffect } from "react";
import { useLanguage } from "./i18n/LanguageContext.jsx";

export default function ThemeToggle() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "dark",
  );
  const { t } = useLanguage();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const nextThemeLabel =
    theme === "dark" ? t("theme.switchToLight") : t("theme.switchToDark");

  return (
    <button
      type="button"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      aria-label={nextThemeLabel}
      title={nextThemeLabel}
    >
      {theme === "dark" ? (
        <i className="bi bi-sun" aria-hidden="true"></i>
      ) : (
        <i className="bi bi-moon-stars" aria-hidden="true"></i>
      )}
    </button>
  );
}
