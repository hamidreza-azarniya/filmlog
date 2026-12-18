import { useLanguage } from "../../i18n/LanguageContext.jsx";
import { navLinks } from "./navLinks.js";

const MobileNav = ({ isOpen, onClose }) => {
  const { t } = useLanguage();

  return (
    <nav
      id="mobile-navigation"
      aria-label={t("nav.ariaLabel")}
      className={` ${isOpen ? "flex opacity-100" : "hidden opacity-0"} lg:hidden  items-center flex-col justify-center w-full rounded-3xl  text-(--text) gap-4 font-bold bg-(--card-bg) border border-solid border-(--card-border) backdrop-blur-xl p-4 text-xl `}
    >
      {navLinks.map(({ key, href }) => (
        <a
          key={key}
          href={href}
          onClick={onClose}
          className="transition-all duration-500 hover:text-(--blue-hover) block w-full rounded-2xl px-3 py-2 hover:bg-[#0077ff15]"
        >
          {t(key)}
        </a>
      ))}
    </nav>
  );
};
export default MobileNav;
