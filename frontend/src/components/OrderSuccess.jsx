
import "./OrderSuccess.css";

function OrderSuccess({ orderDetails, onContinueShopping }) {
  if (!orderDetails) return null;

  const { orderId, grandTotal, customer, items } = orderDetails;

  return (
    <div className="order-success-page">
      <div className="success-card">

        <div className="success-icon">✓</div>

        <h1>Order Placed Successfully!</h1>

        <p className="success-message">
          Thank you for shopping with us.
          Your order has been confirmed.
        </p>

        <div className="order-id-box">
          <span>Order ID</span>
          <h2>#{orderId}</h2>
        </div>

        <div className="success-details">
          <h3>Delivery Details</h3>

          <p><strong>Name:</strong> {customer.name}</p>
          <p><strong>Mobile:</strong> {customer.mobile}</p>
          <p><strong>Email:</strong> {customer.email}</p>
          <p><strong>Address:</strong> {customer.address}</p>
          <p><strong>City:</strong> {customer.city}</p>
          <p><strong>State:</strong> {customer.state}</p>
          <p><strong>Pincode:</strong> {customer.pincode}</p>
        </div>

        <div className="success-items">
          <h3>Order Summary</h3>

          {items.map((item) => (
            <div className="success-item" key={item.id}>
              <span>{item.name} × {item.quantity}</span>
              <span>
                ₹{Number(item.price) * item.quantity}
              </span>
            </div>
          ))}
        </div>

        <div className="success-total">
          <span>Total Amount</span>
          <strong>₹{grandTotal}</strong>
        </div>

        <button onClick={onContinueShopping}>
          Continue Shopping
        </button>

      </div>
    </div>
  );
}

export default OrderSuccess;
