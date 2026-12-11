import ThemeToggle from "../../darkLight";
import DesktopNav from "./desktop.jsx";
import MobileNav from "./mobile.jsx";
import { useState } from "react";
import Search from "./search.jsx";

const Header = function () {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  return (
    <header className="p-4 flex justify-center w-full sticky z-40 flex-col">
      <div className="py-2 px-6 flex justify-between items-center gap-4 rounded-3xl bg-white/5  max-w-350 w-full mx-auto my-4 border border-solid border-(--card-border) backdrop-blur-xl">
        <div className="flex gap-3 items-center sm:text-2xl font-bold">
          <i className="bi bi-collection-play"></i>
          <h2>
            film<span className="text-(--blue-hover)">log</span>
          </h2>
        </div>
        <DesktopNav />
        <div className="flex items-center text-xl gap-4">
          <button
            onClick={() => setIsSearchOpen(true)}
            className="flex items-center gap-4 py-2 px-4 rounded-xl bg-(--bg-header) md:border border-solid border-(--card-border) text-(--text) transition-all duration-500 hover:text-(--blue-hover) hover:border-(--blue-hover)"
          >
            <i className="bi bi-search"></i>
            <span className="hidden md:block">Search films</span>
          </button>
          <span className="text-2xl transition-all duration-500 hover:text-(--blue-hover) ">
            <i className="bi bi-bookmark"></i>
          </span>
          <span className="text-2xl transition-all duration-500 hover:text-(--blue-hover)">
            <ThemeToggle />
          </span>

          <span
            className="text-2xl transition-all duration-500 hover:text-(--blue-hover) lg:hidden cursor-pointer"
            onClick={() => setIsNavOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            <i className={isNavOpen ? "bi bi-x-lg" : "bi bi-list"}></i>
          </span>
        </div>
      </div>
      <MobileNav isOpen={isNavOpen} onClose={() => setIsNavOpen(false)} />
      <Search isOpen={isSearchOpen} close={() => setIsSearchOpen(false)} />
    </header>
  );
};
export default Header;
