import ThemeToggle from "../../darkLight";
import DesktopNav from "./desktop.jsx";
import MobileNav from "./mobile.jsx";
import { useState } from "react";
import Search from "./search.jsx";
import LanguageSwitcher from "./languageSwitcher.jsx";
import { useLanguage } from "../../i18n/LanguageContext.jsx";

const Header = function () {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { t } = useLanguage();

  return (
    <header className="p-4 flex justify-center w-full fixed z-40 flex-col">
      <div className="py-2 px-6 flex justify-between items-center gap-4 rounded-3xl bg-(--card-bg)  max-w-350 w-full mx-auto my-4 border border-solid border-(--card-border) backdrop-blur-xl">
        <div className="flex gap-3 items-center sm:text-2xl font-bold">
          <i className="bi bi-collection-play" aria-hidden="true"></i>
          <h2 className="brand-wordmark" dir="ltr">
            film<span className="text-(--blue-hover)">log</span>
          </h2>
        </div>
        <DesktopNav />
        <div className="flex items-center text-xl gap-2 sm:gap-4">
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            aria-label={t("header.searchFilms")}
            aria-haspopup="dialog"
            className="flex text-[1rem] font-bold items-center gap-4 py-2 px-4 rounded-4xl bg-(--bg-header) md:border border-solid border-(--card-border) text-(--text) transition-all duration-500 hover:text-(--blue-hover) hover:border-(--blue-hover)"
          >
            <i className="bi bi-search" aria-hidden="true"></i>
            <span className="hidden md:block">{t("header.searchFilms")}</span>
          </button>
          <LanguageSwitcher />
          <span
            className="text-2xl transition-all duration-500 hover:text-(--blue-hover)"
            role="img"
            aria-label={t("header.bookmarks")}
            title={t("header.bookmarks")}
          >
            <i className="bi bi-bookmark" aria-hidden="true"></i>
          </span>
          <span className="text-2xl transition-all duration-500 hover:text-(--blue-hover)">
            <ThemeToggle />
          </span>

          <button
            type="button"
            className="text-2xl transition-all duration-500 hover:text-(--blue-hover) lg:hidden cursor-pointer"
            onClick={() => setIsNavOpen((prev) => !prev)}
            aria-label={t("header.toggleMenu")}
            aria-expanded={isNavOpen}
            aria-controls="mobile-navigation"
          >
            <i
              className={isNavOpen ? "bi bi-x-lg" : "bi bi-list"}
              aria-hidden="true"
            ></i>
          </button>
        </div>
      </div>
      <MobileNav isOpen={isNavOpen} onClose={() => setIsNavOpen(false)} />
      <Search isOpen={isSearchOpen} close={() => setIsSearchOpen(false)} />
    </header>
  );
};
export default Header;
