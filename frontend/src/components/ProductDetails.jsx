
import "./ProductDetails.css";

function ProductDetails({ product, onBack, onAddToCart }) {
  return (
    <section className="product-details">
      <button className="back-button" onClick={onBack}>
        ← Back to Products
      </button>

      <div className="product-details-container">
        <div className="product-details-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-details-info">
          <h1>{product.name}</h1>

          <div className="details-rating">
            ⭐ {product.rating || 4.5} / 5
          </div>

          <h2>
            ₹{Number(product.price).toLocaleString("en-IN")}
          </h2>

          <p>
            {product.description || "Discover this amazing product from ShopEase. Quality and style combined for your everyday needs."}
          </p>

          <button
            className="details-cart-button"
            onClick={() => onAddToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
