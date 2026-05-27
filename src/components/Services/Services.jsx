import { services } from "../../data/services";
import "./Services.css";

function Services() {
  return (
    <section className="services" id="services">
      <div className="section-heading">
        <span>Our Signature Services</span>
        <h2>Luxury Beauty Services</h2>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <div className="service-card" key={service.id}>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;