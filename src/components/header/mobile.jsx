const MobileNav = ({ isOpen }) => {
  return (
    <nav
      className={` ${isOpen ? "flex opacity-100" : "hidden opacity-0"} lg:hidden  items-center flex-col justify-center w-full rounded-3xl  text-(--text) gap-4 font-bold bg-white/5 border border-solid border-(--card-border) backdrop-blur-xl p-4 text-xl `}
    >
      <a
        href="#"
        className="transition-all duration-500 hover:text-(--blue-hover) block w-full rounded-2xl px-3 py-2 hover:bg-[#0077ff15]"
      >
        Home
      </a>
      <a
        href="#"
        className="transition-all duration-500 hover:text-(--blue-hover) block w-full rounded-2xl px-3 py-2 hover:bg-[#0077ff15]"
      >
        Discover
      </a>
      <a
        href="#"
        className="transition-all duration-500 hover:text-(--blue-hover) block w-full rounded-2xl px-3 py-2 hover:bg-[#0077ff15]"
      >
        Genres
      </a>
      <a
        href="#"
        className="transition-all duration-500 hover:text-(--blue-hover) block w-full rounded-2xl px-3 py-2 hover:bg-[#0077ff15]"
      >
        Top Rated
      </a>
      <a
        href="#"
        className="transition-all duration-500 hover:text-(--blue-hover) block w-full rounded-2xl px-3 py-2 hover:bg-[#0077ff15]"
      >
        Collections
      </a>
    </nav>
  );
};
export default MobileNav;
