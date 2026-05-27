import { portfolio } from "../../data/portfolio";
import "./Portfolio.css";

function Portfolio() {
  return (
    <section className="portfolio" id="portfolio">
      <div className="section-heading">
        <span>Our Portfolio</span>
        <h2>Timeless Transformations</h2>
      </div>

      <div className="portfolio-grid">
        {portfolio.map((item) => (
          <div className="portfolio-card" key={item.id}>
            <img src={item.image} alt="Portfolio" />
          </div>
        ))}
      </div>

      <div className="portfolio-btn">
        <a href="#contact">View Full Portfolio</a>
      </div>
    </section>
  );
}

export default Portfolio;