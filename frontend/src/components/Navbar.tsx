
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "../index.css";

const Navbar = () => {
  const location = useLocation();

  const [isLoggedIn, setIsLoggedIn] = useState(
    Boolean(localStorage.getItem("user"))
  );

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Re-check authentication whenever the route changes
  useEffect(() => {
    setIsLoggedIn(Boolean(localStorage.getItem("user")));
    setIsMenuOpen(false);
  }, [location.pathname, location.hash]);

  const navLinkStyle =
    "whitespace-nowrap font-playfair text-sm text-lotus-light/80 transition-colors duration-300 hover:text-lotus-brown sm:text-base";

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-lotus-dark/50 backdrop-blur-md">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:min-h-16 sm:px-5 sm:py-4 lg:px-8">

        {/* Logo */}
        <Link
          to="/#home"
          onClick={closeMenu}
          className="shrink-0 leading-tight"
        >
          <span className="block font-playfair text-2xl tracking-wide text-lotus-pink">
            LOTUS
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center justify-end gap-x-5 xl:gap-x-7 lg:flex">
          <Link to="/#home" className={navLinkStyle}>
            Home
          </Link>

          <Link to="/#services" className={navLinkStyle}>
            Services
          </Link>

          <Link to="/#about" className={navLinkStyle}>
            About
          </Link>

          <Link to="/#contact" className={navLinkStyle}>
            Contact
          </Link>

          {isLoggedIn && (
            <Link to="/appointments" className={navLinkStyle}>
              My Appointments
            </Link>
          )}

          <Link
            to="/appointments/book"
            className="whitespace-nowrap rounded-full bg-lotus-pink px-5 py-2.5 font-playfair text-sm text-lotus-dark transition-all duration-300 hover:bg-lotus-light sm:text-base"
          >
            Book Appointment
          </Link>

          {isLoggedIn ? (
            <Link
              to="/profile"
              className="whitespace-nowrap rounded-full border border-lotus-pink/40 px-4 py-2 font-playfair text-sm text-lotus-pink transition-colors hover:bg-lotus-pink/10"
            >
              My Profile
            </Link>
          ) : (
            <Link to="/login" className={navLinkStyle}>
              Login
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-lotus-pink/30 text-lotus-pink transition-colors hover:bg-lotus-pink/10 lg:hidden"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          {isMenuOpen ? (
            <span className="text-2xl leading-none">×</span>
          ) : (
            <span className="flex flex-col gap-1.5">
              <span className="h-0.5 w-5 rounded bg-current" />
              <span className="h-0.5 w-5 rounded bg-current" />
              <span className="h-0.5 w-5 rounded bg-current" />
            </span>
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/10 bg-[#57160d] px-6 py-6 lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col items-center gap-5">

            <Link to="/#home" onClick={closeMenu} className={navLinkStyle}>
              Home
            </Link>

            <Link to="/#services" onClick={closeMenu} className={navLinkStyle}>
              Services
            </Link>

            <Link to="/#about" onClick={closeMenu} className={navLinkStyle}>
              About
            </Link>

            <Link to="/#contact" onClick={closeMenu} className={navLinkStyle}>
              Contact
            </Link>

            {isLoggedIn && (
              <Link
                to="/appointments"
                onClick={closeMenu}
                className={navLinkStyle}
              >
                My Appointments
              </Link>
            )}

            <Link
              to="/appointments/book"
              onClick={closeMenu}
              className="w-full max-w-xs rounded-full bg-lotus-pink px-5 py-3 text-center font-playfair text-sm text-lotus-dark transition-colors hover:bg-lotus-light"
            >
              Book Appointment
            </Link>

            {isLoggedIn ? (
              <Link
                to="/profile"
                onClick={closeMenu}
                className="rounded-full border border-lotus-pink/40 px-5 py-2 font-playfair text-sm text-lotus-pink transition-colors hover:bg-lotus-pink/10"
              >
                My Profile
              </Link>
            ) : (
              <Link
                to="/login"
                onClick={closeMenu}
                className={navLinkStyle}
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
