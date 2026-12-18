import { useLanguage } from "../../i18n/LanguageContext.jsx";
import { navLinks } from "./navLinks.js";

const DesktopNav = () => {
  const { t } = useLanguage();

  return (
    <nav
      aria-label={t("nav.ariaLabel")}
      className="hidden lg:flex items-center text-(--text) gap-6 font-bold "
    >
      {navLinks.map(({ key, href }) => (
        <a
          key={key}
          href={href}
          className="transition-all duration-500 hover:text-(--blue-hover)"
        >
          {t(key)}
        </a>
      ))}
    </nav>
  );
};
export default DesktopNav;
