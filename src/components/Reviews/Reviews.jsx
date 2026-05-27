import { reviews } from "../../data/reviews";
import "./Reviews.css";

function Reviews() {
  return (
    <section className="reviews">
      <div className="section-heading">
        <span>Testimonials</span>
        <h2>What Our Clients Say</h2>
      </div>

      <div className="reviews-grid">
        {reviews.map((review) => (
          <div className="review-card" key={review.id}>
            <h3>★★★★★</h3>

            <p>{review.text}</p>

            <div className="review-user">
              <img src={review.image} alt={review.name} />
              <span>{review.name}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Reviews;