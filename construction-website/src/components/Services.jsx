
import React from "react";
import {
  FaArrowRight,
  FaBuilding,
  FaRoad,
  FaTools
} from "react-icons/fa";

import "../css/Services.css";

function Services() {

  const services = [
    {
      icon: <FaBuilding />,
      title: "Building Construction",
      description:
        "We build residential and commercial buildings with modern designs and quality materials.",
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800"
    },
    {
      icon: <FaRoad />,
      title: "Road Construction",
      description:
        "We provide reliable road construction solutions with advanced equipment and technology.",
      image:
        "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800"
    },
    {
      icon: <FaTools />,
      title: "Building Renovation",
      description:
        "We transform old spaces into modern and beautiful environments with expert workmanship.",
      image:
        "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800"
    }
  ];

  return (
    <section className="services-section" id="services">

      <div className="services-container">

        <div className="services-heading">

          <span>WHAT WE DO</span>

          <h2>
            Our Construction Services
          </h2>

          <p>
            We offer professional construction services
            to bring your ideas into reality.
          </p>

        </div>

        <div className="services-grid">

          {services.map((service, index) => (

            <div className="service-card" key={index}>

              <div className="service-image">

                <img
                  src={service.image}
                  alt={service.title}
                />

              </div>

              <div className="service-content">

                <div className="service-icon">
                  {service.icon}
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <a href="#contact">
                  READ MORE <FaArrowRight />
                </a>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Services;
