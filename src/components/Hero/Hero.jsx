import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <span>Luxury Beauty Experience</span>

        <h1>
          Bridal Beauty
          <em>With Timeless Grace</em>
        </h1>

        <p>Premium bridal makeup, hair styling and beauty services.</p>

        <div className="hero-buttons">
          <a href="#contact">Book Appointment</a>
          <a href="#portfolio" className="outline-btn">View Portfolio</a>
        </div>
      </div>

      <div className="hero-image">
        <img src="/images/hero.jpg" alt="Luxury Bridal Makeup" />
      </div>
    </section>
  );
}

export default Hero;