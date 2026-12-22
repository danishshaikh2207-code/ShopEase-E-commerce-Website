
import "./Wishlist.css";

function Wishlist({ wishlist, onRemove, onAddToCart, onBack }) {
  return (
    <div className="wishlist-page">
      <h2>My Wishlist ❤️</h2>
<button
  onClick={onBack}
  className="wishlist-back-btn"
>
  ← Continue Shopping
</button>
      {wishlist.length === 0 ? (
        <div className="empty-wishlist">
          <h3>Your Wishlist is Empty!</h3>
          <p>Save your favourite products here.</p>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlist.map((product) => (
            <div className="wishlist-card" key={product.id}>
              <img src={product.image} alt={product.name} />

              <h3>{product.name}</h3>

              <strong>
                ₹{Number(product.price).toLocaleString("en-IN")}
              </strong>

              <div className="wishlist-actions">
                <button onClick={() => onAddToCart(product)}>
                  Add to Cart
                </button>

                <button onClick={() => onRemove(product.id)}>
                  Remove ❤️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;
