import { Link, NavLink } from "react-router-dom";
import { navLinks } from "../../constants/sidebarElements";
import { X } from "../../components/icons";
import logo from "../../assets/logo.svg";

function SideBar({ isMenuOpen, setIsMenuOpen, drawerRef }) {
  return (
    <aside
      ref={drawerRef}
      id="mobile-navigation"
      role="dialog"
      aria-modal={isMenuOpen ? true : undefined}
      aria-labelledby="mobile-navigation-title"
      inert={!isMenuOpen}
      tabIndex={-1}
      className={`fixed left-0 top-0 z-[70] flex h-dvh w-72 max-w-[85vw] flex-col bg-button-text p-4 text-primary shadow-2xl transition-transform duration-300 ease-in-out md:hidden ${
        isMenuOpen ? "translate-x-0" : "-translate-x-full pointer-events-none"
      }`}
    >
      <div className="flex items-center gap-4">
        <button type="button"
          onClick={() => setIsMenuOpen(false)}
          aria-label="Close navigation menu"
        >
          <X size={23} strokeWidth={1.5} />
        </button>
        <Link to="/" onClick={() => setIsMenuOpen(false)}>
          dreamingPalette
        </Link>
        <h2 className="sr-only" id="mobile-navigation-title">
          Mobile Navigation
        </h2>
      </div>
      <div className="mt-6">
        <ul className="flex flex-col gap-1">
          {navLinks.map((element) => (
            <li key={element.id}>
              <NavLink
                to={element.path}
                end={element.path === "/"}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `p-2 block ${isActive ? "bg-text-secondary/50 rounded-lg" : ""}`
                }
              >
                <span>{element.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      {/* Sidebar Footer */}
      <div className="mt-auto -mb-4 -mx-4 py-2 px-2 border-t border-text-secondary text-text-secondary flex item-center">
        <div className="w-12 h-12 overflow-hidden">
          <img
            src={logo}
            alt="Logo"
            className="w-12 h-12 object-contain opacity-50 "
          />
        </div>
        <div>
          <p className="font-semibold">Dreaming Palette</p>
          <p className="text-xs">Discover your creative side.</p>
        </div>
      </div>
    </aside>
  );
}

export default SideBar;
