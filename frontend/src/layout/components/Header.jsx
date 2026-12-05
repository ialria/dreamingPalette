import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, ShoppingBag } from "../../components/icons";
import Logo from "../../components/Logo";
import { navLinks } from "../../constants/sidebarElements";
import { useCart } from "../../customHooks/useCart";

function Header({ isMenuOpen, setIsMenuOpen, menuButtonRef }) {
  const { cartCount } = useCart();
  const [headerTheme, setHeaderTheme] = useState("dark");

//   console.log("Header theme:", headerTheme);
  const headerRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const updateHeaderTheme = () => {
      const sections = document.querySelectorAll("[data-header-theme]");
      const header = headerRef.current;

      if (!header || sections.length === 0) {
        setHeaderTheme("dark");
        return;
      }

      // Detect the section immediately below the header.
      const headerBottom = header.getBoundingClientRect().bottom;

      const activeSection = [...sections].find((section) => {
        const rect = section.getBoundingClientRect();

        return rect.top <= headerBottom && rect.bottom > headerBottom;
      });
      if (activeSection) {
        header.style.setProperty(
          "--header-fade",
          activeSection.dataset.headerFade || "transparent",
        );
      }
      const nextTheme = activeSection?.dataset.headerTheme || "dark";

      setHeaderTheme((currentTheme) =>
        currentTheme === nextTheme ? currentTheme : nextTheme,
      );
    };

    // Check immediately when the page loads.
    updateHeaderTheme();

    // Recheck whenever the page scrolls or resizes.
    window.addEventListener("scroll", updateHeaderTheme, {
      passive: true,
    });

    window.addEventListener("resize", updateHeaderTheme);

    return () => {
      window.removeEventListener("scroll", updateHeaderTheme);
      window.removeEventListener("resize", updateHeaderTheme);
    };
  }, [location.pathname]);

  return (
    <header
      ref={headerRef}
      className={`header-glass header-glass--${headerTheme}
        fixed top-0 left-0 z-50 w-full px-4 py-2 md:px-8`}
    >
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            ref={menuButtonRef}
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="md:hidden mobile-menu-button"
            aria-label={
              isMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            <Menu />
          </button>

          <Link to="/" className="flex items-center">
            <Logo />
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <nav className="hidden px-4 py-2 md:block">
            <div className="flex items-center gap-4">
              {navLinks.map((element) => (
                <Link
                  key={element.id}
                  to={element.path}
                  className="nav-link relative px-3 py-2 font-medium"
                >
                  {element.name}
                </Link>
              ))}
            </div>
          </nav>

          <Link
            to="/cart"
            aria-label={`Shopping cart, ${cartCount} items`}
            className="relative"
          >
            <ShoppingBag size={24} />

            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent-highlight px-1 text-xs font-semibold text-brand">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
