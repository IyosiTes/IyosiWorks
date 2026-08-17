import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="site-header">
      <Link to="/" className="site-logo">
        EYOSIAS.TES
      </Link>

      <nav className="site-nav" aria-label="Main navigation">
        <Link to="/work">WORK</Link>
        <Link to="/about">ABOUT</Link>
         <Link to="/now">NOW</Link>
        <Link to="/stack">STACK</Link>
        <Link to="/contact">CONTACT</Link>
      </nav>
    </header>
  );
}

export default Header;