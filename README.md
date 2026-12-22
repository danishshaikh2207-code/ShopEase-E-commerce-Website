# 🛍️ ShopEase – Full Stack E-Commerce Website

ShopEase is a modern, responsive full-stack e-commerce web application built to provide a smooth online shopping experience. Users can explore products, manage wishlists, add items to their cart, place orders, and track their order history.

## 🚀 Features

### Customer Features
- User Registration and Login
- Browse Products
- Product Categories
- Product Search and Sorting
- Product Details
- Shopping Cart
- Wishlist Management
- Secure Checkout (Login Required)
- Order Placement
- My Orders Dashboard
- Order Status Tracking

### Admin Features
- Admin Login
- Admin Dashboard
- Product Management
- Add New Products
- Update Products
- Delete Products
- Order Management
- Update Order Status
## 📸 Project Screenshots

### 🏠 Home Page
![Home Page](frontend/public/screenshots/01-home-page.png)

### 🛍️ Product Listing & Wishlist
![Product Listing](frontend/public/screenshots/02-product-listing-wishlist.png)

### 🛒 Shopping Cart
![Shopping Cart](frontend/public/screenshots/03-shopping-cart.png)

### 👨‍💻 Admin Product Management
![Admin Products](frontend/public/screenshots/04-admin-product-management.png)

### 📦 Admin Order Management
![Admin Orders](frontend/public/screenshots/05-admin-order-management.png)

### 👕 Product Catalog
![Product Catalog](frontend/public/screenshots/06-product-catalog.png)

### 💳 Checkout Page
![Checkout](frontend/public/screenshots/07-checkout.png)

### ✅ Order Success
![Order Success](frontend/public/screenshots/08-order-success.png)

### 📋 My Orders & Tracking
![My Orders](frontend/public/screenshots/09-my-orders-tracking.png)
## 💻 Tech Stack

**Frontend**
- React.js
- Vite
- JavaScript
- HTML5
- CSS3

**Backend**
- Node.js
- Express.js
- REST API

**Database**
- MySQL

**Tools**
- Visual Studio Code
- Git & GitHub
- npm

## 📁 Project Structure

```text
ShopEase-E-Commerce-Website/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── App.css
│   ├── package.json
│   └── index.html
│
├── .gitignore
├── package.json
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/danishshaikh2207-code/ShopEase-E-Commerce-Website.git
```

### 2. Install Frontend Dependencies

```bash
cd frontend
npm install
```

### 3. Install Backend Dependencies

Open another terminal:

```bash
cd backend
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the backend folder.

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=ecommerce_db
```

Use your own MySQL credentials. Never upload your `.env` file to GitHub.

### 5. Setup MySQL Database

Create a MySQL database named:

```sql
CREATE DATABASE ecommerce_db;
```

Create the required tables according to the database schema used by the application.

### 6. Start Backend

```bash
cd backend
node server.js
```

### 7. Start Frontend

Open another terminal:

```bash
cd frontend
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 🔐 Security

- Environment variables are used for database configuration.
- Passwords are stored using bcrypt hashing.
- `.env` files are excluded from Git tracking.

## 👨‍💻 Developer

**Danish Shaikh**

Computer Engineering Student | Aspiring Full Stack Developer

GitHub: https://github.com/danishshaikh2207-code

---

⭐ If you find this project interesting, feel free to explore the repository!