
import React from "react";
import "../css/Clients.css";

function Clients() {

  const clients = [
    "BUILDTECH",
    "SKYLINE",
    "URBANPRO",
    "CONSTRUCT",
    "ARCHITECT"
  ];

  return (
    <section className="clients-section">

      <div className="clients-heading">
        <span>OUR PARTNERS</span>
        <h2>Trusted By Leading Companies</h2>
      </div>

      <div className="clients-container">

        {clients.map((client, index) => (

          <div className="client-logo" key={index}>
            {client}
          </div>

        ))}

      </div>

    </section>
  );
}

export default Clients;
