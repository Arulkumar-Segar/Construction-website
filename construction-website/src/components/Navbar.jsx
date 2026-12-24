import React, { useState } from "react";
import { FaBars, FaTimes, FaAngleDown } from "react-icons/fa";
import "../css/Navbar.css";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">

      <div className="logo">
        BUILD<span>PRO</span>
      </div>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>

        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>

        <a href="#about" onClick={() => setMenuOpen(false)}>About Us</a>

        <div className="dropdown">
          <a href="#services">
            Services <FaAngleDown />
          </a>

          <div className="dropdown-content">
            <a href="#services">Building Construction</a>
            <a href="#services">Architecture</a>
            <a href="#services">Renovation</a>
          </div>
        </div>

        <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>

        <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>

      </div>

      <a href="#quote" className="nav-button">
        GET A QUOTE
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>

    </nav>
  );
}

export default Navbar;