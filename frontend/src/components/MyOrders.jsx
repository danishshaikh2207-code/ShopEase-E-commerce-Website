
import { useEffect, useState } from "react";
import "./MyOrders.css";

const API_URL =
  "https://shopease-e-commerce-website-production-675012ed.up.railway.app";

const trackingSteps = [
  "Order Placed",
  "Processing",
  "Shipped",
  "Delivered",
];

function MyOrders({ userId, onBack }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `${API_URL}/api/my-orders/${userId}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to fetch orders.");
        }

        const groupedOrders = Object.values(
          data.reduce((acc, item) => {
            const orderId = item.order_id;

            if (!acc[orderId]) {
              acc[orderId] = {
                order_id: orderId,
                customer_name: item.customer_name,
                email: item.email,
                subtotal: item.subtotal,
                shipping: item.shipping,
                grand_total: item.grand_total,
                order_date: item.order_date,
                status: item.status,
                items: [],
              };
            }

            if (item.order_item_id) {
              acc[orderId].items.push({
                id: item.order_item_id,
                product_id: item.product_id,
                product_name: item.product_name,
                image: item.product_image,
                price: item.price,
                quantity: item.quantity,
                total: item.total,
              });
            }

            return acc;
          }, {})
        );

        setOrders(groupedOrders);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchOrders();
    } else {
      setLoading(false);
    }
  }, [userId]);

  return (
    <div className="my-orders">
      <button onClick={onBack}>← Back to Shopping</button>

      <h2>My Orders</h2>
      <p>View your order history here.</p>

      {loading && <p>Loading orders...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && orders.length === 0 && (
        <p>You haven't placed any orders yet.</p>
      )}

      {!loading &&
        !error &&
        orders.map((order) => (
          <div className="order-card" key={order.order_id}>
            <h3>Order #{order.order_id}</h3>

            <p>Customer: {order.customer_name}</p>

            <p>
              Date:{" "}
              {new Date(order.order_date).toLocaleDateString("en-IN")}
            </p>

            <div className="order-status">
              <strong>Order Status:</strong>

              <span
                className={`status-badge ${order.status
                  ?.toLowerCase()
                  .replaceAll(" ", "-")}`}
              >
                {order.status || "Order Placed"}
              </span>
            </div>

            {order.status === "Cancelled" ? (
              <div className="tracking-cancelled">
                <h4>Order Cancelled</h4>
                <p>This order has been cancelled.</p>
              </div>
            ) : (
              <div className="tracking-timeline">
                {trackingSteps.map((step, index) => {
                  const currentIndex = trackingSteps.indexOf(
                    order.status || "Order Placed"
                  );

                  return (
                    <div
                      className={`tracking-step ${
                        index <= currentIndex ? "completed" : ""
                      } ${
                        index < currentIndex
                          ? "connector-completed"
                          : ""
                      }`}
                      key={step}
                    >
                      <div className="tracking-circle">
                        {index <= currentIndex ? "✓" : index + 1}
                      </div>

                      <span>{step}</span>
                    </div>
                  );
                })}
              </div>
            )}

            <h4>Ordered Products</h4>

            <div className="ordered-products">
              {order.items.map((item) => (
                <div className="ordered-product" key={item.id}>
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.product_name}
                      className="ordered-product-image"
                    />
                  ) : (
                    <div className="ordered-product-placeholder">
                      No Image
                    </div>
                  )}

                  <div className="ordered-product-details">
                    <h4>{item.product_name}</h4>

                    <p>Price: ₹{Number(item.price).toFixed(2)}</p>

                    <p>Quantity: {item.quantity}</p>

                    <p>
                      Total: ₹{Number(item.total).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <hr />

            <p>Subtotal: ₹{order.subtotal}</p>
            <p>Shipping: ₹{order.shipping}</p>

            <h3>Total: ₹{order.grand_total}</h3>
          </div>
        ))}
    </div>
  );
}

export default MyOrders;
