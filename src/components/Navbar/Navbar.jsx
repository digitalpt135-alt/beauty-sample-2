import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="logo">
        <h2>ÉLEVÉ</h2>
        <span>Beauty Lounge</span>
      </div>

      <nav className="nav-links">
        <a href="#home">Home</a>
        <a href="#services">Services</a>
        <a href="#bridal">Bridal</a>
        <a href="#portfolio">Portfolio</a>
        <a href="#about">About Us</a>
        <a href="#contact">Contact</a>
      </nav>

      <a
        href="https://wa.me/9198....."
        target="_blank"
        className="nav-btn"
      >
        Book Appointment
      </a>
    </header>
  );
}

export default Navbar;