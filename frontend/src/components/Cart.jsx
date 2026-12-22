
import "./Cart.css";

function Cart({
  cartItems,
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
  onCheckout,
}) {
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = subtotal === 0 || subtotal >= 999 ? 0 : 50;

  const grandTotal = subtotal + shipping;

  return (
    <div className="cart-section">
      <div className="cart-header">
        <h2>Shopping Cart 🛒</h2>
        <button onClick={onClose}>✕</button>
      </div>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div className="cart-item-details">
                <h3>{item.name}</h3>

                <p>₹{item.price.toLocaleString("en-IN")}</p>

                <div className="cart-quantity">
                  <button onClick={() => onDecrease(item.id)}>
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button onClick={() => onIncrease(item.id)}>
                    +
                  </button>
                </div>

                <button onClick={() => onRemove(item.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="cart-total">
            <div>
              <span>Subtotal:</span>
              <strong>₹{subtotal.toLocaleString("en-IN")}</strong>
            </div>

            <div>
              <span>Shipping:</span>
              <strong>
                {shipping === 0 ? "FREE" : `₹${shipping}`}
              </strong>
            </div>

            <div className="grand-total">
              <span>Grand Total:</span>
              <strong>₹{grandTotal.toLocaleString("en-IN")}</strong>
            </div>
          </div>

          <button
            className="checkout-btn"
            onClick={onCheckout}
          >
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;
