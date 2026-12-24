
import React from "react";
import "../css/Footer.css";
import { FaPhone, FaEnvelope, FaLocationDot } from "react-icons/fa6";

function Footer() {
  return (
    <footer className="footer" id="contact">

      <div className="footer-container">

        <div className="footer-column">
          <h2>BUILDPRO</h2>
          <p>
            We provide professional construction services
            with quality, trust, and innovation.
          </p>
        </div>

        <div className="footer-column">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#quote">Contact</a>
        </div>

        <div className="footer-column">
          <h3>Our Services</h3>
          <a href="#services">Building Construction</a>
          <a href="#services">Architecture</a>
          <a href="#services">Interior Design</a>
          <a href="#services">Renovation</a>
        </div>

        <div className="footer-column">
          <h3>Contact Us</h3>

          <p><FaPhone /> +91 98765 43210</p>
          <p><FaEnvelope /> info@buildpro.com</p>
          <p><FaLocationDot /> Chennai, Tamil Nadu</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 BUILDPRO. All Rights Reserved.
        </p>
      </div>

    </footer>
  );
}

export default Footer;
