
import React from "react";
import {
  FaBuilding,
  FaHardHat,
  FaShieldAlt,
  FaArrowRight
} from "react-icons/fa";

import "../css/Features.css";

function Features() {

  const features = [
    {
      icon: <FaBuilding />,
      title: "Building Engineering",
      description:
        "We provide professional building engineering solutions with modern technology and quality.",
    },
    {
      icon: <FaHardHat />,
      title: "Construction Management",
      description:
        "Our expert team manages every construction project with care and professionalism.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Safety First",
      description:
        "We prioritize safety and maintain high standards at every stage of construction.",
    },
  ];

  return (
    <section className="features-section">

      <div className="features-container">

        {features.map((item, index) => (

          <div className="feature-card" key={index}>

            <div className="feature-icon">
              {item.icon}
            </div>

            <h3>{item.title}</h3>

            <p>{item.description}</p>

            <a href="#about" className="feature-link">
              READ MORE <FaArrowRight />
            </a>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Features;
