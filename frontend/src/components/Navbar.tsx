
import { Link } from "react-router-dom";
import "../index.css";

const Navbar = () => {
  const token = localStorage.getItem("token");

  const navLinkStyle =
    "whitespace-nowrap font-playfair text-sm text-lotus-light/80 transition-colors duration-300 hover:text-lotus-brown rounded-full sm:text-base";

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-lotus-dark/50 backdrop-blur-md">
      <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-6 px-5 py-4 lg:px-8">
        {/* Logo */}
        <Link to="/#home" className="shrink-0 leading-tight">
          <span className="block font-playfair text-2xl  tracking-wide text-lotus-pink">
            LOTUS
          </span>
        </Link>

        {/* Navigation links */}
        <div className="flex flex-wrap items-center justify-end gap-x-5 gap-y-3 lg:gap-x-7">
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

          {token && (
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

          {token ? (
            <Link
              to="/profile"
              className="rounded-full border border-lotus-pink/40 px-4 py-2 font-playfair text-sm text-lotus-pink transition-colors hover:bg-lotus-pink/10 sm:text-base"
            >
              My Profile
            </Link>
          ) : (
            <Link
              to="/login"
              className={navLinkStyle}
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
