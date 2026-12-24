
import React from "react";
import {
  FaCheck,
  FaArrowRight
} from "react-icons/fa";

import "../css/About.css";

function About() {

  const points = [
    "Professional and experienced team",
    "High quality construction materials",
    "Modern technology and equipment",
    "On-time project completion"
  ];

  return (
    <section className="about-section" id="about">

      <div className="about-container">

        {/* LEFT IMAGE */}

        <div className="about-image">

          <img
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1000"
            alt="Construction workers at a project"
          />

          <div className="experience-box">
            <h2>25+</h2>
            <p>Years of Experience</p>
          </div>

        </div>

        {/* RIGHT CONTENT */}

        <div className="about-content">

          <span className="section-label">
            ABOUT OUR COMPANY
          </span>

          <h2>
            We Build Everything
            That You Need
          </h2>

          <p className="about-description">
            We are a professional construction company
            committed to delivering high-quality projects.
            Our experienced team combines innovation,
            technology and expertise to build a better future.
          </p>

          <div className="about-points">

            {points.map((point, index) => (

              <div className="about-point" key={index}>

                <span className="check-icon">
                  <FaCheck />
                </span>

                <p>{point}</p>

              </div>

            ))}

          </div>

          <a href="#services" className="about-button">
            LEARN MORE <FaArrowRight />
          </a>

        </div>

      </div>

    </section>
  );
}

export default About;
