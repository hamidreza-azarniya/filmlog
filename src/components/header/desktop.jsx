const DesktopNav = () => {
  return (
    <nav className="hidden lg:flex items-center text-(--text) gap-6 font-bold text-xl">
      <a
        href="#"
        className="transition-all duration-500 hover:text-(--blue-hover)"
      >
        Home
      </a>
      <a
        href="#"
        className="transition-all duration-500 hover:text-(--blue-hover)"
      >
        Discover
      </a>
      <a
        href="#"
        className="transition-all duration-500 hover:text-(--blue-hover)"
      >
        Genres
      </a>
      <a
        href="#"
        className="transition-all duration-500 hover:text-(--blue-hover)"
      >
        Top Rated
      </a>
      <a
        href="#"
        className="transition-all duration-500 hover:text-(--blue-hover)"
      >
        Collections
      </a>
    </nav>
  );
};
export default DesktopNav;
