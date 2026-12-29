
import { useEffect, useState } from "react";
import "./AdminDashboard.css";

function AdminDashboard({ currentUser, onLogout }) {
    const [showAddProduct, setShowAddProduct] = useState(false);
    const [updatedStatus, setUpdatedStatus] = useState("");
const [statusLoading, setStatusLoading] = useState(false);


const handleUpdateStatus = async () => {
  if (!updatedStatus || !selectedOrder) {
    alert("Please select an order status.");
    return;
  }

  try {
    setStatusLoading(true);

    const response = await fetch(
      `https://shopease-e-commerce-website-production-675012ed.up.railway.app/api/orders/${selectedOrder}/status`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          status: updatedStatus,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Status update failed.");
    }

    setAdminOrders((prevOrders) =>
      prevOrders.map((item) =>
        item.order_id === selectedOrder
          ? { ...item, status: updatedStatus }
          : item
      )
    );

    alert("Order status updated successfully!");
    setUpdatedStatus("");

  } catch (error) {
    console.error("Status Update Error:", error);
    alert(error.message);

  } finally {
    setStatusLoading(false);
  }
};

    const [newProduct, setNewProduct] = useState({
  name: "",
  description: "",
  price: "",
  image: "",
  category: "",
  stock: "",
});
const [adminOrders, setAdminOrders] = useState([]);
const [selectedOrder, setSelectedOrder] = useState(null);
const [ordersLoading, setOrdersLoading] = useState(false);
const [ordersError, setOrdersError] = useState("");
  const [activeTab, setActiveTab] = useState("Dashboard");

const [products, setProducts] = useState([]);
const [editingProduct, setEditingProduct] = useState(null);
const [productsLoading, setProductsLoading] = useState(false);
const [productsError, setProductsError] = useState("");

  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalUsers: 0,
    totalRevenue: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  
useEffect(() => {
  const fetchStats = async () => {
    try {
      const response = await fetch(
        "https://shopease-e-commerce-website-production-675012ed.up.railway.app/api/admin/stats",
        {
          headers: {
  Authorization: `Bearer ${localStorage.getItem("token")}`,
}
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch dashboard statistics");
      }

      const data = await response.json();

      setStats(data);

    } catch (err) {
      console.error("Dashboard Error:", err);
      setError("Unable to load dashboard statistics.");

    } finally {
      setLoading(false);
    }
  };

  fetchStats();
}, [currentUser.id]);


const fetchProducts = async () => {
  try {
    setProductsLoading(true);
    setProductsError("");

    const response = await fetch(
      "https://shopease-e-commerce-website-production-675012ed.up.railway.app/api/products",
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    const data = await response.json();

    setProducts(Array.isArray(data) ? data : data.products || []);

  } catch (error) {
    console.error("Products Error:", error);
    setProductsError("Unable to load products.");
  } finally {
    setProductsLoading(false);
  }
};
useEffect(() => {
  if (activeTab === "Products") {
    fetchProducts();
  }
}, [activeTab]);

const handleEditProduct = (product) => {
  setEditingProduct({ ...product });
};

const handleUpdateProduct = async (e) => {
  e.preventDefault();

  try {
  const response = await fetch(
    `https://shopease-e-commerce-website-production-675012ed.up.railway.app/api/products/${editingProduct.id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(editingProduct),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Product update failed.");
  }

  alert("Product updated successfully!");

  setEditingProduct(null);
  fetchProducts();
  } catch (error) {
    console.error("Update Error:", error);
    alert(error.message);
  }
};
const handleAddProduct = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(
      "https://shopease-e-commerce-website-production-675012ed.up.railway.app/api/products",
      {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
  body: JSON.stringify(newProduct),
}
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Product creation failed.");
    }

    alert("Product added successfully!");

    setNewProduct({
      name: "",
      description: "",
      price: "",
      image: "",
      category: "",
      stock: "",
    });

    setShowAddProduct(false);
    fetchProducts();

  } catch (error) {
    console.error("Add Product Error:", error);
    alert(error.message);
  }
};

const handleDeleteProduct = async (productId) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this product?"
  );

  if (!confirmDelete) return;

  try {
    const response = await fetch(
      `https://shopease-e-commerce-website-production-675012ed.up.railway.app/api/products/${productId}`,
      {
        method: "DELETE",
        headers: {
  Authorization: `Bearer ${localStorage.getItem("token")}`,
}
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Product deletion failed.");
    }

    alert("Product deleted successfully!");

    fetchProducts();

  } catch (error) {
    console.error("Delete Error:", error);
    alert(error.message);
  }
};

const fetchAdminOrders = async () => {
  setOrdersLoading(true);
  setOrdersError("");

  try {
   const response = await fetch(
  "https://shopease-e-commerce-website-production-675012ed.up.railway.app/api/orders",
  {
    headers: {
  Authorization: `Bearer ${localStorage.getItem("token")}`,
},
  }
);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to fetch orders.");
    }

    setAdminOrders(data);

  } catch (error) {
    console.error("Admin Orders Error:", error);
    setOrdersError(error.message);
  } finally {
    setOrdersLoading(false);
  }
};
const handleUpdateOrderStatus = async (orderId, status) => {
  try {
    const response = await fetch(
      `https://shopease-e-commerce-website-production-675012ed.up.railway.app/api/orders/${orderId}/status`,
      {
        method: "PUT",
       headers: {
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("token")}`,
},
        body: JSON.stringify({ status }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Status update failed.");
    }

    alert("Order status updated successfully!");

    fetchAdminOrders();

  } catch (error) {
    console.error("Order Status Error:", error);
    alert(error.message);
  }
};
useEffect(() => {
  if (activeTab === "Orders" || activeTab === "Dashboard") {
    fetchAdminOrders();
  }
}, [activeTab]);
  const menuItems = [
    { name: "Dashboard", icon: "📊" },
    { name: "Products", icon: "📦" },
    { name: "Orders", icon: "🛒" },
    { name: "Users", icon: "👥" },
  ];

// Monthly Revenue Analytics
const uniqueAdminOrders = [
  ...new Map(
    adminOrders.map(order => [order.order_id, order])
  ).values()
];

const monthlyAnalytics = Array.from({ length: 6 }, (_, i) => {
  const date = new Date();
  date.setDate(1);
  date.setMonth(date.getMonth() - (5 - i));

  const monthOrders = uniqueAdminOrders.filter(order => {
    if (!order.order_date) return false;

    const orderDate = new Date(order.order_date);

    return (
      orderDate.getMonth() === date.getMonth() &&
      orderDate.getFullYear() === date.getFullYear()
    );
  });

  return {
    month: date.toLocaleDateString("en-IN", {
      month: "short"
    }),
    revenue: monthOrders.reduce(
      (total, order) => total + Number(order.grand_total || 0),
      0
    ),
    orders: monthOrders.length
  };
});

const maxRevenue = Math.max(
  ...monthlyAnalytics.map(item => item.revenue),
  1
);

// Monthly Sales Growth Calculation

const currentMonthAnalytics =
  monthlyAnalytics[monthlyAnalytics.length - 1];

const previousMonthAnalytics =
  monthlyAnalytics[monthlyAnalytics.length - 2];

const currentMonthRevenue = currentMonthAnalytics.revenue;
const currentMonthOrders = currentMonthAnalytics.orders;

const previousMonthRevenue = previousMonthAnalytics.revenue;

const revenueGrowth =
  previousMonthRevenue > 0
    ? ((currentMonthRevenue - previousMonthRevenue) /
        previousMonthRevenue) * 100
    : null;

const growthLabel =
  revenueGrowth !== null
    ? `${revenueGrowth > 0 ? "+" : ""}${revenueGrowth.toFixed(1)}%`
    : currentMonthRevenue > 0
      ? "New"
      : "0%";

  return (
    <div className="admin-layout">

      <aside className="admin-sidebar">
        <h2>ShopEase.</h2>
        <p className="admin-label">ADMIN PANEL</p>

        <nav>
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={
                activeTab === item.name ? "active" : ""
              }
              onClick={() => setActiveTab(item.name)}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <button className="admin-logout" onClick={onLogout}>
          🚪 Logout
        </button>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <div>
            <h1>{activeTab}</h1>
            <p>Welcome to ShopEase Admin Panel</p>
          </div>

          <div className="admin-profile">
            <span>👤</span>
            <div>
              <strong>{currentUser?.name}</strong>
              <small>Administrator</small>
            </div>
          </div>
        </header>

        {activeTab === "Dashboard" && (
          <>
            {loading ? (
              <p>Loading dashboard statistics...</p>
            ) : error ? (
              <p>{error}</p>
            ) : (
              <div className="admin-stats">

                <div className="admin-card">
                  <span>📦</span>
                  <p>Total Products</p>
                  <h2>{stats.totalProducts}</h2>
                </div>

                <div className="admin-card">
                  <span>🛒</span>
                  <p>Total Orders</p>
                  <h2>{stats.totalOrders}</h2>
                </div>

                <div className="admin-card">
                  <span>👥</span>
                  <p>Total Users</p>
                  <h2>{stats.totalUsers}</h2>
                </div>

                <div className="admin-card">
                  <span>💰</span>
                  <p>Total Revenue</p>
                  <h2>
                    ₹{Number(stats.totalRevenue).toLocaleString("en-IN")}
                  </h2>
                </div>

              </div>
            )}

            <div className="admin-welcome">
              <h2>Welcome, {currentUser?.name}! 👋</h2>
              <p>
                Manage your ShopEase store from one place.
              </p>
            </div>

{/* Monthly Sales Summary */}

<div className="sales-summary">

  <div className="sales-summary-card">
    <span>💰</span>
    <p>This Month Revenue</p>
    <h2>
      ₹{currentMonthRevenue.toLocaleString("en-IN")}
    </h2>
  </div>

  <div className="sales-summary-card">
    <span>🛒</span>
    <p>This Month Orders</p>
    <h2>{currentMonthOrders}</h2>
  </div>

  <div className="sales-summary-card">
    <span>📈</span>
    <p>Revenue Growth</p>
    <h2>{growthLabel}</h2>
    <small>Compared to previous month</small>
  </div>

</div>

<div className="revenue-analytics">
  <div className="analytics-header">
    <div>
      <h2>Revenue Analytics</h2>
      <p>Monthly sales performance overview</p>
    </div>
    <span>Last 6 Months</span>
  </div>

  <div className="analytics-chart">
    {monthlyAnalytics.map((item, index) => (
      <div className="chart-column" key={index}>
        <strong>
          ₹{item.revenue.toLocaleString("en-IN")}
        </strong>

        <div className="chart-bar-area">
          <div
            className="chart-bar"
            style={{
              height: `${Math.max(
                (item.revenue / maxRevenue) * 100,
                2
              )}%`
            }}
            title={`Revenue: ₹${item.revenue}`}
          />
        </div>

        <b>{item.month}</b>
        <small>{item.orders} Orders</small>
      </div>
    ))}
  </div>
</div>

<div className="recent-orders-section">
  <div className="recent-orders-header">
    <div>
      <h2>Recent Orders</h2>
      <p>Latest customer orders from your store.</p>
    </div>

    <button onClick={() => setActiveTab("Orders")}>
      View All Orders →
    </button>
  </div>

  {ordersLoading ? (
    <p>Loading recent orders...</p>
  ) : ordersError ? (
    <p>{ordersError}</p>
  ) : adminOrders.length === 0 ? (
    <p>No orders found yet.</p>
  ) : (
    <div className="recent-orders-table">
      <table>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {[...new Map(adminOrders.map(order => [order.order_id, order])).values()]
  .slice(0, 5)
  .map((order) => (
            <tr key={order.id}>
              <td>#{order.order_id}</td>
              <td>{order.customer_name}</td>
              <td>
                ₹{Number(order.grand_total).toLocaleString("en-IN")}
              </td>
              <td>
  <span className={`order-status-badge ${(order.status || "Pending").toLowerCase().replace(/\s+/g, "-")}`}>
  <span className="status-dot"></span>
  {order.status || "Pending"}
  </span>
</td>
              <td>
                {order.order_date
                  ? new Date(order.order_date).toLocaleDateString("en-IN")
                  : "N/A"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )}
</div>

          </>
        )}

        
{activeTab === "Products" && (
  <div className="admin-content">
    <h2>Product Management</h2>
<button
  className="edit-btn"
  onClick={() => setShowAddProduct(!showAddProduct)}
>
  + Add New Product
</button>
{showAddProduct && (
  <form
    className="admin-edit-form"
    onSubmit={handleAddProduct}
  >
    <h3>Add New Product</h3>

    <label>Product Name</label>
    <input
      type="text"
      placeholder="Enter product name"
      value={newProduct.name}
      onChange={(e) =>
        setNewProduct({
          ...newProduct,
          name: e.target.value,
        })
      }
      required
    />

    <label>Description</label>
    <textarea
      placeholder="Enter product description"
      value={newProduct.description}
      onChange={(e) =>
        setNewProduct({
          ...newProduct,
          description: e.target.value,
        })
      }
    />

    <label>Price</label>
    <input
      type="number"
      min="0.01"
      step="0.01"
      placeholder="Enter price"
      value={newProduct.price}
      onChange={(e) =>
        setNewProduct({
          ...newProduct,
          price: e.target.value,
        })
      }
      required
    />

    <label>Image URL</label>
    <input
      type="url"
      placeholder="Enter image URL"
      value={newProduct.image}
      onChange={(e) =>
        setNewProduct({
          ...newProduct,
          image: e.target.value,
        })
      }
    />

    <label>Category</label>
    <input
      type="text"
      placeholder="Enter category"
      value={newProduct.category}
      onChange={(e) =>
        setNewProduct({
          ...newProduct,
          category: e.target.value,
        })
      }
      required
    />

    <label>Stock</label>
    <input
      type="number"
      min="0"
      placeholder="Enter stock"
      value={newProduct.stock}
      onChange={(e) =>
        setNewProduct({
          ...newProduct,
          stock: e.target.value,
        })
      }
      required
    />

    <button type="submit" className="edit-btn">
      Add Product
    </button>

    <button
      type="button"
      className="delete-btn"
      onClick={() => setShowAddProduct(false)}
    >
      Cancel
    </button>
  </form>
)}
{editingProduct && (
  <form
    className="admin-edit-form"
    onSubmit={handleUpdateProduct}
  >
    <h3>Edit Product</h3>

    <label>Product Name</label>
    <input
      type="text"
      value={editingProduct.name || ""}
      onChange={(e) =>
        setEditingProduct({
          ...editingProduct,
          name: e.target.value,
        })
      }
      required
    />

    <label>Description</label>
    <textarea
      value={editingProduct.description || ""}
      onChange={(e) =>
        setEditingProduct({
          ...editingProduct,
          description: e.target.value,
        })
      }
    />

    <label>Price</label>
    <input
      type="number"
      value={editingProduct.price ?? ""}
      onChange={(e) =>
        setEditingProduct({
          ...editingProduct,
          price: e.target.value,
        })
      }
      required
    />

    <label>Image URL</label>
    <input
      type="text"
      value={editingProduct.image || ""}
      onChange={(e) =>
        setEditingProduct({
          ...editingProduct,
          image: e.target.value,
        })
      }
    />

    <label>Category</label>
    <input
      type="text"
      value={editingProduct.category || ""}
      onChange={(e) =>
        setEditingProduct({
          ...editingProduct,
          category: e.target.value,
        })
      }
    />

    <label>Stock</label>
    <input
      type="number"
      value={editingProduct.stock ?? ""}
      onChange={(e) =>
        setEditingProduct({
          ...editingProduct,
          stock: e.target.value,
        })
      }
      required
    />

    <button type="submit" className="edit-btn">
      Update Product
    </button>

    <button
      type="button"
      className="delete-btn"
      onClick={() => setEditingProduct(null)}
    >
      Cancel
    </button>
  </form>
)}

    {productsLoading ? (
      <p>Loading products...</p>
    ) : productsError ? (
      <p>{productsError}</p>
    ) : products.length === 0 ? (
      <p>No products found.</p>
    ) : (
     
<div className="admin-product-table">

  <table>
    <thead>
      <tr>
        <th>Image</th>
        <th>Product Name</th>
        <th>Price</th>
        <th>Category</th>
        <th>Stock</th>
        <th>Actions</th>
      </tr>
    </thead>

    <tbody>
      {products.map((product) => (
        <tr key={product.id}>
          <td>
            <img
              src={product.image}
              alt={product.name}
              className="admin-product-image"
            />
          </td>

          <td>{product.name}</td>
          <td>₹{product.price}</td>
          <td>{product.category}</td>
          <td>{product.stock}</td>

          <td>
            <button
  className="edit-btn"
  onClick={() => handleEditProduct(product)}
>
  Edit
</button>

            <button
  className="delete-btn"
  onClick={() => handleDeleteProduct(product.id)}
>
  Delete
</button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>

</div>

    )}

  </div>
)}

{selectedOrder && (() => {
  const order = adminOrders.find(
    (item) => item.order_id === selectedOrder
  );

  if (!order) return null;

  const items = adminOrders.filter(
    (item) => item.order_id === selectedOrder
  );

  return (
    <div className="order-modal-overlay">
      <div className="order-modal">
        <button
          className="close-order-modal"
          onClick={() => setSelectedOrder(null)}
        >
          ✕
        </button>

        <h2>Order Details #{order.order_id}</h2>

        <h3>Customer Information</h3>
        <p>Name: {order.customer_name}</p>
        <p>Mobile: {order.mobile}</p>
        <p>Email: {order.email}</p>

        <p>
          Address: {order.address}, {order.city},
          {order.state} - {order.pincode}
        </p>

        <h3>Ordered Products</h3>

        {items.map((item) => (
          <div key={item.order_item_id}>
            <p>
              {item.product_name} × {item.quantity}
            </p>
            <p>
              Price: ₹{Number(item.price).toFixed(2)}
            </p>
            <p>
              Total: ₹{Number(item.total).toFixed(2)}
            </p>
          </div>
        ))}

        <hr />

        <p>Subtotal: ₹{order.subtotal}</p>
        <p>Shipping: ₹{order.shipping}</p>

       
        <h3>
          Grand Total: ₹
          {Number(order.grand_total).toFixed(2)}
        </h3>
 <p>
          Status: <strong>{order.status}</strong>
        </p>
      </div>
    </div>
  );
})()}


        {activeTab === "Orders" && (
  <div className="admin-content">
    <h2>Order Management</h2>

    {ordersLoading ? (
      <p>Loading orders...</p>
    ) : ordersError ? (
      <p>{ordersError}</p>
    ) : adminOrders.length === 0 ? (
      <p>No orders found.</p>
    ) : (
      <div className="admin-product-table">
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Email</th>
              <th>Products</th>
              <th>Total Amount</th>
              <th>Order Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {adminOrders
              .filter(
                (order, index, self) =>
                  self.findIndex(
                    (item) => item.order_id === order.order_id
                  ) === index
              )
              .map((order) => {
                const orderItems = adminOrders.filter(
                  (item) => item.order_id === order.order_id
                );

                return (
                  <tr key={order.order_id}>
                    <td>#{order.order_id}</td>

                    <td>{order.customer_name}</td>

                    <td>{order.email}</td>

                    <td>
                      {orderItems.map((item) => (
                        <div key={item.order_item_id}>
                          {item.product_name} × {item.quantity}
                        </div>
                      ))}
                    </td>

                    <td>
                      ₹{Number(order.grand_total).toFixed(2)}
                    </td>

                    <td>
                      {new Date(order.order_date).toLocaleDateString("en-IN")}
                    </td>

                    <td>
  <select
    className="order-status-select"
    value={order.status}
    onChange={(e) =>
      handleUpdateOrderStatus(order.order_id, e.target.value)
    }
  >
    <option value="Order Placed">Order Placed</option>
    <option value="Processing">Processing</option>
    <option value="Shipped">Shipped</option>
    <option value="Delivered">Delivered</option>
    <option value="Cancelled">Cancelled</option>
  </select>
</td>
<td>
  <button
    className="view-order-btn"
    onClick={() => setSelectedOrder(order.order_id)}
  >
    View Details
  </button>
</td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    )}
  </div>
)}

        {activeTab === "Users" && (
          <div className="admin-content">
            <h2>User Management</h2>
            <p>User management will be connected next.</p>
          </div>
        )}

      </main>
    </div>
  );
}

export default AdminDashboard;
