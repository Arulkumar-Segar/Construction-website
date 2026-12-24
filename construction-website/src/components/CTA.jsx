
import React from "react";
import { FaArrowRight, FaPhoneAlt } from "react-icons/fa";
import "../css/CTA.css";

function CTA() {
  return (
    <section className="cta-section">

      <div className="cta-overlay"></div>

      <div className="cta-container">

        <div className="cta-content">

          <span>LET'S BUILD SOMETHING GREAT</span>

          <h2>
            Have a Construction Project?
            Let's Get Started!
          </h2>

          <p>
            Contact our professional team today.
            We are ready to turn your construction
            ideas into reality.
          </p>

          <div className="cta-buttons">

            <a href="#contact" className="cta-primary">
              GET A FREE QUOTE <FaArrowRight />
            </a>

            <a href="tel:+1234567890" className="cta-secondary">
              <FaPhoneAlt /> CALL US NOW
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}

export default CTA;
