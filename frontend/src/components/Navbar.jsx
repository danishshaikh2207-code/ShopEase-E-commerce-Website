
import "./Navbar.css";

function Navbar({
  cartCount,
  onCartClick,
  onAccountClick,
  currentUser,
  onLogout,
  onMyOrdersClick,
  onWishlistClick
}) {
  return (
    <>
      <div className="top-bar">
        Free Shipping on Orders Above ₹999
      </div>

      <nav className="navbar">
        <h2>ShopEase.</h2>

        <input
          type="text"
          placeholder="Search products..."
        />

        <div>
          {currentUser ? (
            <>
              <span>
                Welcome, {currentUser.name || "User"}
              </span>

              {" | "}

              <button onClick={onMyOrdersClick}>
                My Orders
              </button>

              {" | "}

              <button onClick={onWishlistClick}>
                ❤️ Wishlist
              </button>

              {" | "}

              <button onClick={onLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <button onClick={onAccountClick}>
                Account
              </button>

              {" | "}

              <button onClick={onWishlistClick}>
                ❤️ Wishlist
              </button>
            </>
          )}

          {" | "}

          <button onClick={onCartClick}>
            🛒 Cart ({cartCount})
          </button>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
