
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
// JWT Authentication Middleware

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Please login first."
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;
    next();

  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token."
    });
  }
};
// Admin Authentication Middleware
const verifyAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Please login first."
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    const query = "SELECT id, role FROM users WHERE id = ?";

    db.query(query, [decoded.id], (err, results) => {
      if (err) {
        return res.status(500).json({
          message: "Authentication failed."
        });
      }

      if (results.length === 0 || results[0].role !== "admin") {
        return res.status(403).json({
          message: "Access denied. Admin only."
        });
      }

      req.admin = results[0];
      next();
    });

  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token."
    });
  }
};

// MySQL Connection Pool
const db = mysql.createPool({
  host: process.env.MYSQLHOST,
  user: process.env.MYSQLUSER,
  password: process.env.MYSQLPASSWORD,
  database: process.env.MYSQLDATABASE || process.env.MYSQL_DATABASE,
  port: Number(process.env.MYSQLPORT || 3306),

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0
});

// Test MySQL connection
db.getConnection((err, connection) => {
  if (err) {
    console.error("MySQL Connection Failed:", err.message);
    return;
  }

  console.log("MySQL Database Connected Successfully!");
  connection.release();
});

// Test Route
app.get("/", (req, res) => {
  res.send("E-commerce Backend is Running!");
});

// Get All Products
app.get("/api/products", (req, res) => {
  const query = "SELECT * FROM products ORDER BY id ASC";

  db.query(query, (err, results) => {
    if (err) {
      console.error("Products Fetch Error:", err.message);
      return res.status(500).json({
        message: "Unable to fetch products.",
      });
    }

    res.status(200).json(results);
  });
});

// Admin - Add New Product
app.post("/api/products", verifyAdmin, (req, res) => {
  const {
    name,
    description,
    price,
    image,
    category,
    stock
  } = req.body;

  if (!name || price === undefined || price === null) {
    return res.status(400).json({
      message: "Product name and price are required."
    });
  }

  const productPrice = Number(price);
  const productStock = Number(stock ?? 0);

  if (!Number.isFinite(productPrice) || productPrice < 0) {
    return res.status(400).json({
      message: "Please enter a valid product price."
    });
  }

  if (!Number.isInteger(productStock) || productStock < 0) {
    return res.status(400).json({
      message: "Please enter valid stock quantity."
    });
  }

  const query = `
    INSERT INTO products
    (name, description, price, image, category, stock)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    query,
    [
      name.trim(),
      description || null,
      productPrice,
      image || null,
      category || null,
      productStock
    ],
    (err, result) => {
      if (err) {
        console.error("Add Product Error:", err.message);

        return res.status(500).json({
          message: "Unable to add product."
        });
      }

      res.status(201).json({
        message: "Product added successfully!",
        productId: result.insertId
      });
    }
  );
});

// Admin - Update Existing Product

// Admin - Update Existing Product
app.put("/api/products/:id", verifyAdmin, (req, res) => {
  const productId = Number(req.params.id);

  const {
    name,
    description,
    price,
    image,
    category,
    stock
  } = req.body;

  if (!Number.isInteger(productId) || productId <= 0) {
    return res.status(400).json({
      message: "Invalid product ID."
    });
  }

  // Validate product details
  if (
    typeof name !== "string" ||
    !name.trim() ||
    price === undefined ||
    price === null
  ) {
    return res.status(400).json({
      message: "Product name and price are required."
    });
  }

  const productPrice = Number(price);
  const productStock = Number(stock ?? 0);

  if (!Number.isFinite(productPrice) || productPrice < 0) {
    return res.status(400).json({
      message: "Please enter a valid product price."
    });
  }

  if (!Number.isInteger(productStock) || productStock < 0) {
    return res.status(400).json({
      message: "Please enter valid stock quantity."
    });
  }

  const query = `
    UPDATE products
    SET name = ?,
        description = ?,
        price = ?,
        image = ?,
        category = ?,
        stock = ?
    WHERE id = ?
  `;

  db.query(
    query,
    [
      name.trim(),
      description || null,
      productPrice,
      image || null,
      category || null,
      productStock,
      productId
    ],
    (err, result) => {
      if (err) {
        console.error("Update Product Error:", err.message);

        return res.status(500).json({
          message: "Unable to update product."
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "Product not found."
        });
      }

      res.status(200).json({
        message: "Product updated successfully!"
      });
    }
  );
});


// Delete Product API



// Delete Product API

app.delete("/api/products/:id", verifyAdmin, (req, res) => {
  const productId = Number(req.params.id);

  // Validate Product ID
  if (!Number.isInteger(productId) || productId <= 0) {
    return res.status(400).json({
      message: "Invalid product ID."
    });
  }

  // Delete Product
  const query = "DELETE FROM products WHERE id = ?";

  db.query(query, [productId], (err, result) => {
    if (err) {
      console.error("Delete Product Error:", err.message);

      return res.status(500).json({
        message: "Error deleting product."
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Product not found."
      });
    }

    return res.status(200).json({
      message: "Product deleted successfully!"
    });
  });
});





// Admin Dashboard Statistics API

app.get("/api/admin/stats", verifyAdmin, (req, res) => {

  const queries = {
    products: "SELECT COUNT(*) AS totalProducts FROM products",
    orders: "SELECT COUNT(*) AS totalOrders FROM orders",
    users: "SELECT COUNT(*) AS totalUsers FROM users WHERE role = 'customer'",
    revenue: "SELECT COALESCE(SUM(grand_total), 0) AS totalRevenue FROM orders"
  };

  db.query(queries.products, (err, productResult) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Products count failed." });
    }

    db.query(queries.orders, (err, orderResult) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: "Orders count failed." });
      }

      db.query(queries.users, (err, userResult) => {
        if (err) {
          console.error(err);
          return res.status(500).json({ message: "Users count failed." });
        }

        db.query(queries.revenue, (err, revenueResult) => {
          if (err) {
            console.error(err);
            return res.status(500).json({ message: "Revenue calculation failed." });
          }

          res.status(200).json({
            totalProducts: productResult[0].totalProducts,
            totalOrders: orderResult[0].totalOrders,
            totalUsers: userResult[0].totalUsers,
            totalRevenue: Number(revenueResult[0].totalRevenue)
          });
        });
      });
    });
  });
});



// User Registration API
app.post("/api/register", async (req, res) => {
  try {
    const { name, email, mobile, password } = req.body;

    if (!name || !email || !mobile || !password) {
      return res.status(400).json({
        message: "Please provide all required details.",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters.",
      });
    }

    if (!/^\d{10}$/.test(mobile)) {
      return res.status(400).json({
        message: "Please enter a valid 10-digit mobile number.",
      });
    }

    const checkQuery = "SELECT id FROM users WHERE email = ?";

    db.query(
      checkQuery,
      [email.trim().toLowerCase()],
      async (err, results) => {
        if (err) {
          console.error("Registration Check Error:", err.message);
          return res.status(500).json({
            message: "Database error.",
          });
        }

        if (results.length > 0) {
          return res.status(409).json({
            message: "Email already registered.",
          });
        }

        try {
          const hashedPassword = await bcrypt.hash(password, 10);

          const insertQuery = `
            INSERT INTO users
            (full_name, email, mobile, password)
            VALUES (?, ?, ?, ?)
          `;

          db.query(
            insertQuery,
            [
              name.trim(),
              email.trim().toLowerCase(),
              mobile.trim(),
              hashedPassword,
            ],
            (err, result) => {
              if (err) {
                console.error("Registration Insert Error:", err.message);
                return res.status(500).json({
                  message: "Registration failed.",
                });
              }

              res.status(201).json({
                message: "Registration successful!",
                userId: result.insertId,
              });
            }
          );
        } catch (error) {
          console.error("Password Hash Error:", error);
          res.status(500).json({
            message: "Something went wrong.",
          });
        }
      }
    );
  } catch (error) {
    console.error("Registration Error:", error);
    res.status(500).json({
      message: "Something went wrong.",
    });
  }
});


// User Login API
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Please provide email and password.",
    });
  }

  const query = `
    SELECT id, full_name, email, password, role
    FROM users
    WHERE email = ?
  `;

  db.query(
    query,
    [email.trim().toLowerCase()],
    async (err, results) => {
      if (err) {
        console.error("Login Database Error:", err.message);

        return res.status(500).json({
          message: "Database error.",
        });
      }

      if (results.length === 0) {
        return res.status(401).json({
          message: "Invalid email or password.",
        });
      }

      try {
        const user = results[0];

        const isPasswordValid = await bcrypt.compare(
          password,
          user.password
        );

        if (!isPasswordValid) {
          return res.status(401).json({
            message: "Invalid email or password.",
          });
        }

        const token = jwt.sign(
  { id: user.id },
  process.env.JWT_SECRET,
  { expiresIn: "1d" }
);

res.status(200).json({
  message: "Login successful!",
  token,
  user: {
    id: user.id,
    name: user.full_name,
    email: user.email,
    role: user.role,
  },
});

      } catch (error) {
        console.error("Login Error:", error);

        res.status(500).json({
          message: "Something went wrong.",
        });
      }
    }
  );
});

// Existing Orders API

app.post("/api/orders", verifyToken, (req, res) => {
  const {
    name,
    mobile,
    email,
    address,
    city,
    state,
    pincode,
    items,
  } = req.body;

  const userId = req.user.id;

  console.log("Backend verified User ID:", userId);

  // Validate order details
  if (
    !name || !mobile || !email || !address ||
    !city || !state || !pincode ||
    !Array.isArray(items) || items.length === 0
  ) {
    return res.status(400).json({
      message: "Please provide valid order details.",
    });
  }

  const subtotal = items.reduce(
    (total, item) =>
      total + Number(item.price) * Number(item.quantity),
    0
  );

  const shipping = subtotal >= 999 ? 0 : 50;
  const grandTotal = subtotal + shipping;

  const orderQuery = `
    INSERT INTO orders
    (user_id, customer_name, mobile, email, address, city, state,
     pincode, subtotal, shipping, grand_total)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  // Get dedicated database connection
  db.getConnection((err, connection) => {
    if (err) {
      console.error("Order DB Connection Error:", err.message);
      return res.status(500).json({
        message: "Database connection failed."
      });
    }

    connection.beginTransaction((err) => {
      if (err) {
        connection.release();
        return res.status(500).json({
          message: "Transaction failed."
        });
      }

      connection.query(
        orderQuery,
        [
          userId, name, mobile, email, address,
          city, state, pincode, subtotal, shipping, grandTotal
        ],
        (err, result) => {
          if (err) {
            return connection.rollback(() => {
              connection.release();
              res.status(500).json({
                message: "Order creation failed."
              });
            });
          }

          const orderId = result.insertId;

          const itemValues = items.map((item) => [
            orderId,
            item.id,
            item.name,
            item.price,
            item.quantity,
            Number(item.price) * Number(item.quantity)
          ]);

          connection.query(
            `INSERT INTO order_items
            (order_id, product_id, product_name, price, quantity, total)
            VALUES ?`,
            [itemValues],
            (err) => {
              if (err) {
                return connection.rollback(() => {
                  connection.release();
                  res.status(500).json({
                    message: "Order items could not be saved."
                  });
                });
              }

              connection.commit((err) => {
                if (err) {
                  return connection.rollback(() => {
                    connection.release();
                    res.status(500).json({
                      message: "Order could not be completed."
                    });
                  });
                }

                connection.release();

                res.status(201).json({
                  message: "Order placed successfully!",
                  orderId,
                  grandTotal
                });
              });
            }
          );
        }
      );
    });
  });
});


// Get Orders of Logged-in User

// Get Orders of Logged-in User with Product Details

app.get("/api/my-orders/:userId", verifyToken, (req, res) => {
  const userId = Number(req.params.userId);

  if (!Number.isInteger(userId) || userId <= 0) {
    return res.status(400).json({
      message: "Invalid user ID."
    });
  }

  // Check whether the requested orders belong to logged-in user
  if (userId !== Number(req.user.id)) {
    return res.status(403).json({
      message: "Access denied. You can only view your own orders."
    });
  }

  const query = `
    SELECT
      o.id AS order_id,
      o.customer_name,
      o.mobile,
      o.email,
      o.address,
      o.city,
      o.state,
      o.pincode,
      o.subtotal,
      o.shipping,
      o.grand_total,
      o.order_date,
      o.status,

      oi.id AS order_item_id,
      oi.product_id,
      oi.product_name,
      oi.price,
      oi.quantity,
      oi.total,

      p.image AS product_image

    FROM orders o

    LEFT JOIN order_items oi
      ON o.id = oi.order_id

    LEFT JOIN products p
      ON oi.product_id = p.id

    WHERE o.user_id = ?

    ORDER BY o.order_date DESC
  `;

  db.query(query, [userId], (err, results) => {
    if (err) {
      console.error("My Orders Fetch Error:", err.message);

      return res.status(500).json({
        message: "Unable to fetch orders."
      });
    }

    res.status(200).json(results);
  });
});

// Get All Orders for Admin


// Admin Orders API
app.get("/api/orders", verifyAdmin, (req, res) => {
  const query = `
    SELECT
      o.id AS order_id,
      o.user_id,
      o.customer_name,
      o.mobile,
      o.email,
      o.address,
      o.city,
      o.state,
      o.pincode,
      o.subtotal,
      o.shipping,
      o.grand_total,
      o.order_date,
      o.status,
      oi.id AS order_item_id,
      oi.product_id,
      oi.product_name,
      oi.price,
      oi.quantity,
      oi.total,
      p.image AS product_image
    FROM orders o
    LEFT JOIN order_items oi
      ON o.id = oi.order_id
    LEFT JOIN products p
      ON oi.product_id = p.id
    ORDER BY o.order_date DESC
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.error("Admin Orders Fetch Error:", err.message);

      return res.status(500).json({
        message: "Unable to fetch all orders."
      });
    }

    res.status(200).json(results);
  });
});


// Update Order Status (Admin)

// Update Order Status (Admin)
app.put("/api/orders/:orderId/status", verifyAdmin, (req, res) => {
  const orderId = Number(req.params.orderId);
  const { status } = req.body;

  const allowedStatuses = [
    "Processing",
    "Confirmed",
    "Shipped",
    "Delivered",
    "Cancelled"
  ];

  if (!Number.isInteger(orderId) || orderId <= 0) {
    return res.status(400).json({
      message: "Invalid order ID."
    });
  }

  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({
      message: "Invalid order status."
    });
  }

  const query = `
    UPDATE orders
    SET status = ?
    WHERE id = ?
  `;

  db.query(query, [status, orderId], (err, result) => {
    if (err) {
      console.error("Order Status Update Error:", err.message);

      return res.status(500).json({
        message: "Unable to update order status."
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Order not found."
      });
    }

    res.status(200).json({
      message: "Order status updated successfully!",
      status: status
    });
  });
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
