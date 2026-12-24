
import React from "react";

import {
  FaClipboardList,
  FaDraftingCompass,
  FaCheckCircle,
  FaArrowRight
} from "react-icons/fa";

import "../css/Process.css";

function Process() {

  const steps = [
    {
      number: "01",
      icon: <FaClipboardList />,
      title: "Planning & Consultation",
      description:
        "We understand your requirements, discuss your ideas and prepare a detailed project plan."
    },
    {
      number: "02",
      icon: <FaDraftingCompass />,
      title: "Design & Construction",
      description:
        "Our experts create innovative designs and execute construction with quality materials."
    },
    {
      number: "03",
      icon: <FaCheckCircle />,
      title: "Project Completion",
      description:
        "We complete your project on time and ensure every detail meets our quality standards."
    }
  ];

  return (
    <section className="process-section">

      <div className="process-container">

        <div className="process-heading">

          <span>HOW WE WORK</span>

          <h2>Our Working Process</h2>

          <p>
            We follow a systematic process to deliver
            successful construction projects.
          </p>

        </div>

        <div className="process-grid">

          {steps.map((step, index) => (

            <div className="process-card" key={index}>

              <div className="process-number">
                {step.number}
              </div>

              <div className="process-icon">
                {step.icon}
              </div>

              <h3>{step.title}</h3>

              <p>{step.description}</p>

              <a href="#projects">
                READ MORE <FaArrowRight />
              </a>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Process;
