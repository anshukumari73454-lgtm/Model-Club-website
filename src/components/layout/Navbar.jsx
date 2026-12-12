import { useState } from "react";
import logo from "../../assets/images/logo.png";
import { navLinks } from "../../data/navLinks";
import "./Navbar.css";

function Navbar() {
  // menuOpen remembers if the mobile menu is open (true) or closed (false)
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        {/* Logo + club name: clicking it goes back to the top */}
        <a href="#home" className="navbar__brand" onClick={closeMenu}>
          <img src={logo} alt="Model Club logo" className="navbar__logo" />
          <span>Model Club</span>
        </a>

        {/* Hamburger button (only visible on mobile) */}
        <button
          type="button"
          className={`navbar__toggle ${menuOpen ? "navbar__toggle--open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          aria-controls="nav-links"
        >
          <span />
          <span />
          <span />
        </button>

        {/* Navigation links: one <li> is created for each item in navLinks */}
        <nav>
          <ul
            id="nav-links"
            className={`navbar__links ${menuOpen ? "navbar__links--open" : ""}`}
          >
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="navbar__link" onClick={closeMenu}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;