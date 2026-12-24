
import React, { useState } from "react";
import { FaArrowRight, FaPlus } from "react-icons/fa";
import "../css/Projects.css";

const projects = [
  {
    id: 1,
    title: "Modern Office Building",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800"
  },
  {
    id: 2,
    title: "Luxury Residential Project",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800"
  },
  {
    id: 3,
    title: "Industrial Construction",
    category: "Industrial",
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=800"
  },
  {
    id: 4,
    title: "Commercial Architecture",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800"
  },
  {
    id: 5,
    title: "Modern Apartment",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800"
  },
  {
    id: 6,
    title: "Road Development",
    category: "Industrial",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800"
  },
  {
    id: 7,
    title: "Office Interior",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800"
  },
  {
    id: 8,
    title: "Luxury House",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800"
  }
];

function Projects() {

  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    "Commercial",
    "Residential",
    "Industrial"
  ];

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <section className="projects-section" id="projects">

      <div className="projects-container">

        <div className="projects-heading">

          <span>OUR PORTFOLIO</span>

          <h2>Our Latest Projects</h2>

          <p>
            Explore some of our recently completed
            construction projects.
          </p>

        </div>

        <div className="project-filters">

          {categories.map((category) => (

            <button
              key={category}
              className={
                activeCategory === category ? "active" : ""
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>

          ))}

        </div>

        <div className="projects-grid">

          {filteredProjects.map((project) => (

            <div className="project-card" key={project.id}>

              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
              />

              <div className="project-overlay">

                <span>{project.category}</span>

                <h3>{project.title}</h3>

                <button
                  aria-label={`View ${project.title}`}
                  onClick={() =>
                    alert(`${project.title} - ${project.category}`)
                  }
                >
                  <FaPlus />
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;
