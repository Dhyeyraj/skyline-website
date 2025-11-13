import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/skline.png.jpeg";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="logo-left">
        <img
          src={logo}
          alt="Skylink Broadband Logo"
          className="logo-img"
          onClick={() => window.location.href = "/"}
        />
      </div>

      <div className="hamburger" onClick={toggleMenu}>
        {menuOpen ? "✕" : "☰"}
      </div>

      <div className={`menu-right ${menuOpen ? "show" : ""}`}>
        <Link to="/" className="nav-link" onClick={handleLinkClick}>Home</Link>
        <Link to="/about" className="nav-link" onClick={handleLinkClick}>About</Link>
        <Link to="/plans" className="nav-link" onClick={handleLinkClick}>Plans</Link>
        <Link to="/services" className="nav-link" onClick={handleLinkClick}>Services</Link>
        <Link to="/contact" className="nav-link" onClick={handleLinkClick}>Contact</Link>
      </div>
    </nav>
  );
};

export default Navbar;
