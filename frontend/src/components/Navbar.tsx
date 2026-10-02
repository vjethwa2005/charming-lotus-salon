import { Link } from "react-router-dom";
import "../index.css";

const Navbar = () => {
  const navLinkStyle =
  "w-full rounded-full px-3 py-1 text-center font-playfair text-xl text-lotus-dark hover:bg-lotus-brown hover:text-lotus-light transition-all duration-300";
  return (
      <nav className="fixed right-0 top-0 flex h-screen w-[200px] flex-col items-center justify-center bg-lotus-pink">

      <div className="text-lotus-dark font-playfair font-bold text-xl flex flex-col items-center gap-6 p-4">
        
        <Link to="/#home" className={navLinkStyle}>HOME</Link>
        <Link to="/#services" className={navLinkStyle}>SERVICES</Link>
        <Link to="/#about" className={navLinkStyle}>ABOUT</Link>
        <Link to="/#contact" className={navLinkStyle}>CONTACT US</Link>
        <Link to="/appointments" className={navLinkStyle}>APPOINTMENTS</Link>
        <Link to="/profile" className={navLinkStyle}>PROFILE</Link>
        <Link to="/login" className={navLinkStyle}>LOGIN</Link>
      </div>
    </nav>
  );
};

export default Navbar;