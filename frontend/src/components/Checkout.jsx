
function Checkout({ cartItems, onPlaceOrder, onBack }) {
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = subtotal === 0 || subtotal >= 999 ? 0 : 50;
  const grandTotal = subtotal + shipping;

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const customer = {
      name: formData.get("name"),
      mobile: formData.get("mobile"),
      email: formData.get("email"),
      address: formData.get("address"),
      city: formData.get("city"),
      state: formData.get("state"),
      pincode: formData.get("pincode"),
    };

    onPlaceOrder(customer);
  };

  return (
    <section className="checkout-section">
      <h2>Checkout</h2>
      <p>Complete your delivery details below.</p>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Full Name" required />

        <input
          name="mobile"
          type="tel"
          placeholder="Mobile Number"
          pattern="[6-9][0-9]{9}"
          title="Enter a valid 10-digit Indian mobile number"
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email Address"
          required
        />

        <textarea
          name="address"
          placeholder="Full Delivery Address"
          required
        />

        <input name="city" placeholder="City" required />

        <input name="state" placeholder="State" required />

        <input
          name="pincode"
          placeholder="PIN Code"
          inputMode="numeric"
          pattern="[0-9]{6}"
          title="Enter a valid 6-digit PIN code"
          required
        />

        <div className="checkout-summary">
          <h3>Order Summary</h3>

          <p>Subtotal: ₹{subtotal.toLocaleString("en-IN")}</p>

          <p>Shipping: {shipping === 0 ? "FREE" : `₹${shipping}`}</p>

          <h3>Grand Total: ₹{grandTotal.toLocaleString("en-IN")}</h3>
        </div>

        <button type="submit" disabled={cartItems.length === 0}>
          Place Order
        </button>

        <button type="button" onClick={onBack}>
          Back to Shopping
        </button>
      </form>
    </section>
  );
}

export default Checkout;
