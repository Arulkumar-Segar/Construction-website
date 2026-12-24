import React from "react";
import "../css/Testimonials.css";
import { FaStar, FaQuoteRight } from "react-icons/fa";

function Testimonials() {

  const reviews = [
    {
      name: "James Anderson",
      role: "Business Owner",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      message:
        "Excellent construction service. The team completed our project on time with great quality."
    },
    {
      name: "Sarah Williams",
      role: "Home Owner",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      message:
        "Very professional team. Their planning and execution were excellent throughout the project."
    },
    {
      name: "Michael Brown",
      role: "Project Manager",
      image: "https://randomuser.me/api/portraits/men/75.jpg",
      message:
        "Great experience working with this company. I highly recommend their construction services."
    }
  ];

  return (
    <section className="testimonials" id="testimonials">

      <div className="testimonial-heading">
        <span>TESTIMONIALS</span>
        <h2>What Our Clients Say</h2>
        <p>
          Our customers trust us for quality, reliability and professional service.
        </p>
      </div>

      <div className="testimonial-container">

        {reviews.map((review, index) => (

          <div className="testimonial-card" key={index}>

            <FaQuoteRight className="quote-icon" />

            <p>{review.message}</p>

            <div className="testimonial-rating">
              {[1, 2, 3, 4, 5].map((star) => (
                <FaStar key={star} />
              ))}
            </div>

            <div className="testimonial-user">

              <img src={review.image} alt={review.name} />

              <div>
                <h4>{review.name}</h4>
                <span>{review.role}</span>
              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Testimonials;