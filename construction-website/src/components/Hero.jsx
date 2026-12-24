
import React, { useState, useEffect } from "react";
import {
  FaArrowRight,
  FaChevronLeft,
  FaChevronRight
} from "react-icons/fa";
import "../css/Hero.css";

const slides = [
  {
    title: "WE BUILD YOUR DREAM",
    subtitle: "WELCOME TO OUR CONSTRUCTION COMPANY",
    description:
      "We provide professional construction services with quality, safety and innovation.",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1920"
  },
  {
    title: "BUILDING THE FUTURE",
    subtitle: "EXPERIENCE AND QUALITY",
    description:
      "We transform your ideas into reality with modern construction solutions.",
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920"
  },
  {
    title: "QUALITY CONSTRUCTION",
    subtitle: "YOUR TRUSTED BUILDING PARTNER",
    description:
      "Delivering reliable projects through teamwork, technology and expertise.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920"
  }
];

function Hero() {

  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);

    return () => clearInterval(interval);
  }, []);

  const slide = slides[currentSlide];

  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${slide.image})` }}
      id="home"
    >
      <div className="hero-overlay"></div>

      <div className="hero-content">

        <p className="hero-subtitle">
          {slide.subtitle}
        </p>

        <h1>
          {slide.title}
        </h1>

        <p className="hero-description">
          {slide.description}
        </p>

        <div className="hero-buttons">

          <a href="#about" className="hero-btn primary-btn">
            DISCOVER MORE <FaArrowRight />
          </a>

          <a href="#contact" className="hero-btn secondary-btn">
            CONTACT US
          </a>

        </div>

      </div>

      <div className="hero-controls">

        <button onClick={prevSlide} aria-label="Previous slide">
          <FaChevronLeft />
        </button>

        <span>
          0{currentSlide + 1} / 0{slides.length}
        </span>

        <button onClick={nextSlide} aria-label="Next slide">
          <FaChevronRight />
        </button>

      </div>

    </section>
  );
}

export default Hero;
