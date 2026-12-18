import { useEffect, useRef } from "react";
import { useLanguage } from "../../i18n/LanguageContext.jsx";

const Search = ({ isOpen, close }) => {
  const inputRef = useRef(null);
  const { t } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;

    const timer = setTimeout(() => inputRef.current?.focus(), 150);
    const handleKey = (e) => e.key === "Escape" && close();
    document.addEventListener("keydown", handleKey);

    return () => {
      clearTimeout(timer);
      document.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, close]);

  return (
    <section
      onClick={close}
      role="dialog"
      aria-modal="true"
      aria-label={t("search.label")}
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-100 w-full h-full flex items-start justify-center p-6 bg-black/50 backdrop-blur-sm transition-all duration-300 ease-in-out ${
        isOpen
          ? "opacity-100 visible pointer-events-auto"
          : "opacity-0 invisible pointer-events-none"
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`max-w-160 w-full rounded-2xl border border-solid border-(--card-border) bg-(--card-bg) mt-80 max-h-100 transition-all duration-300 ease-in-out ${
          isOpen
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 -translate-y-4 scale-95"
        }`}
      >
        <div className="w-full flex justify-between items-center p-3 border-b border-solid border-(--card-border)">
          <div className="flex items-center gap-4 max-w-[80%] w-full">
            <button
              type="button"
              aria-label={t("search.label")}
              className="border-none text-(--blue-hover)"
            >
              <i className="bi bi-search" aria-hidden="true"></i>
            </button>
            <input
              ref={inputRef}
              type="text"
              placeholder={t("search.placeholder")}
              aria-label={t("search.placeholder")}
              className="block w-full border-none outline-none py-2 sm:text-xl"
            />
          </div>
          <button
            type="button"
            onClick={close}
            aria-label={t("search.close")}
            className="cursor-pointer transition-all duration-300 hover:text-(--blue-hover)"
          >
            <i className="bi bi-x-lg" aria-hidden="true"></i>
          </button>
        </div>
        <div className="flex items-start py-8 px-4 w-full">
          <h2 className="sm:text-xl text-(--text) text-center">
            {t("search.suggestions")}
          </h2>
        </div>
      </div>
    </section>
  );
};

export default Search;
