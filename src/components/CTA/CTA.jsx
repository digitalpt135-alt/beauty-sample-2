import "./CTA.css";

function CTA() {
  return (
    <section className="cta">
      <div className="cta-content">
        <span>Experience The Art Of Beauty</span>

        <h2>Book Your Appointment Today</h2>

        <p>
          Let us bring out the most beautiful version of you.
        </p>
      </div>

      <a
        href="https://wa.me/919876543210"
        target="_blank"
        className="cta-btn"
      >
        Book Appointment
      </a>
    </section>
  );
}

export default CTA;