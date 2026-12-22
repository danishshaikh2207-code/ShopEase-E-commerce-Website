
import "./Hero.css";

function Hero() {
  return (
    <section className="hero-section">

      <div className="hero-content">

        <span className="hero-tag">
          NEW COLLECTION 2026
        </span>

        <h1>
          Discover Your
          <br />
          <span>Perfect Style</span>
        </h1>

        <p>
          Explore the latest trends and discover amazing
          products at unbeatable prices.
        </p>

        <button className="hero-button">
          Shop Now →
        </button>

        <div className="hero-offer">
          <strong>UP TO 50% OFF</strong>
          <span>On selected products</span>
        </div>

      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900"
          alt="Modern fashion shopping store"
        />
      </div>

    </section>
  );
}

export default Hero;
