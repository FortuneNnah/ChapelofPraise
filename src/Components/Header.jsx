import React, { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const linkClass = ({ isActive }) => (isActive ? "active" : "");

  return (
    <header className="Header-container">
      <div className="logo">
        <img src="/imgs/chapel logo.png" alt="Chapel Of Praise Logo" />
        <h3>Chapel Of Praise</h3>
      </div>

      <button
        type="button"
        className="hamburger-menu"
        onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={isMenuOpen}
      >
        <span className={`hamburger-line ${isMenuOpen ? "open" : ""}`}></span>
        <span className={`hamburger-line ${isMenuOpen ? "open" : ""}`}></span>
        <span className={`hamburger-line ${isMenuOpen ? "open" : ""}`}></span>
      </button>

      <ul className={`navlinks ${isMenuOpen ? "mobile-menu-open" : ""}`}>
        <li>
          <NavLink to="/" end onClick={closeMenu} className={linkClass}>Home</NavLink>
        </li>
        <li>
          <NavLink to="/about" onClick={closeMenu} className={linkClass}>About</NavLink>
        </li>
        <li>
          <NavLink to="/units" onClick={closeMenu} className={linkClass}>Units</NavLink>
        </li>
        <li>
          <NavLink to="/sermons" onClick={closeMenu} className={linkClass}>Sermons</NavLink>
        </li>
        <li>
          <NavLink to="/gallery" onClick={closeMenu} className={linkClass}>Photo Gallery</NavLink>
        </li>
        <li>
          <NavLink to="/contact" onClick={closeMenu} className={linkClass}>Contact Us</NavLink>
        </li>
      </ul>
    </header>
  );
}
