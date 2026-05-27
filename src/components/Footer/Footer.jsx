import "./Footer.css";

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-box">
        <h2>ÉLEVÉ</h2>

        <p>
          Where luxury meets expertise. We create unforgettable beauty
          experiences.
        </p>
      </div>

      <div className="footer-box">
        <h3>Quick Links</h3>

        <a href="#home">Home</a>
        <a href="#services">Services</a>
        <a href="#portfolio">Portfolio</a>
        <a href="#contact">Contact</a>
      </div>

      <div className="footer-box">
        <h3>Services</h3>

        <a href="#">Bridal Makeup</a>
        <a href="#">Hair Styling</a>
        <a href="#">Skin Treatments</a>
        <a href="#">Nail Art</a>
      </div>

      <div className="footer-box">
        <h3>Contact</h3>

        <p>+91 98765....</p>
        <p>info@elevebeauty.com</p>
        <p>Mumbai, India</p>
      </div>
    </footer>
  );
}

export default Footer;