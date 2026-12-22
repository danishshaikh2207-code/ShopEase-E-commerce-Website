import OrderSuccess from "./components/OrderSuccess";
import { useState, useRef, useEffect } from "react";
import Login from "./components/Login";
import AdminDashboard from "./components/AdminDashboard";
import Signup from "./components/Signup";
import Wishlist from "./components/Wishlist";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import Products from "./components/Products";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import MyOrders from "./components/MyOrders";
import { placeOrder } from "./services/orderService";

function App() {
  const productsRef = useRef(null);

const handleCategorySelect = (category) => {
  setSelectedCategory(category);

  setTimeout(() => {
    productsRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, 100);
};
  const [cartItems, setCartItems] = useState([]);
  const [wishlist, setWishlist] = useState(() => {
  const savedWishlist = localStorage.getItem("wishlist");
  return savedWishlist ? JSON.parse(savedWishlist) : [];
});

useEffect(() => {
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
}, [wishlist]);

const toggleWishlist = (product) => {
  setWishlist((prevWishlist) => {
    const alreadySaved = prevWishlist.some(
      (item) => item.id === product.id
    );

    if (alreadySaved) {
      return prevWishlist.filter(
        (item) => item.id !== product.id
      );
    }

    return [...prevWishlist, product];
  });
};

const removeFromWishlist = (id) => {
  setWishlist((prevWishlist) =>
    prevWishlist.filter((item) => item.id !== id)
  );
};
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isMyOrdersOpen, setIsMyOrdersOpen] = useState(false);
  const [authView, setAuthView] = useState("none");
const [currentUser, setCurrentUser] = useState(() => {
  const savedUser = localStorage.getItem("currentUser");
  return savedUser ? JSON.parse(savedUser) : null;
});
const [orderDetails, setOrderDetails] = useState(null);
  
const addToCart = (product) => {
  setCartItems((prevItems) => {
    const existingItem = prevItems.find(
      (item) => item.id === product.id
    );

    if (existingItem) {
      return prevItems.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }

    return [...prevItems, { ...product, quantity: 1 }];
  });

  setIsCartOpen(true);
};


  const increaseQuantity = (id) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== id)
    );
  };

  const handlePlaceOrder = async (customer) => {
    try {
      console.log("Logged-in User:", currentUser);
      console.log("Sending User ID:", currentUser?.id);
      const result = await placeOrder(
  customer,
  cartItems,
  currentUser?.id
);
setOrderDetails({
  ...result,
  customer,
  items: cartItems,
});
      

      setCartItems([]);
      setIsCheckoutOpen(false);

    } catch (error) {
      console.error("Order Error:", error);
      alert(error.message || "Unable to place order.");
    }
  };

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );
if (currentUser?.role === "admin") {
  return (
    <AdminDashboard
      currentUser={currentUser}
      onLogout={() => {
        localStorage.removeItem("currentUser");
        setCurrentUser(null);
      }}
    />
  );
}
  
return (
  <>
    {orderDetails ? (
      <OrderSuccess
        orderDetails={orderDetails}
        onContinueShopping={() => {
          setOrderDetails(null);
          setCartItems([]);
        }}
      />
    ) : (
      <>
        <Navbar
  cartCount={cartCount}
  onCartClick={() => setIsCartOpen(true)}
  onWishlistClick={() => setIsWishlistOpen(true)}
  onAccountClick={() => setAuthView("login")}
  onMyOrdersClick={() => {
  setIsMyOrdersOpen(true);
  setIsCartOpen(false);
  setIsCheckoutOpen(false);
}}
  currentUser={currentUser}
  onLogout={() => {
  localStorage.removeItem("currentUser");
  setCurrentUser(null);
}}
/>
{authView === "login" && (
  <Login
    onLogin={(user) => {
  localStorage.setItem("currentUser", JSON.stringify(user));
  setCurrentUser(user);
  setAuthView("none");
}}
    onSwitchToSignup={() => setAuthView("signup")}
  />
)}

{authView === "signup" && (
  <Signup
    onSignup={() => setAuthView("login")}
    onSwitchToLogin={() => setAuthView("login")}
  />
)}
        
{isMyOrdersOpen ? (
  <MyOrders
    userId={currentUser?.id}
    onBack={() => setIsMyOrdersOpen(false)}
  />
) : isWishlistOpen ? (
  <Wishlist
    wishlist={wishlist}
    onBack={() => setIsWishlistOpen(false)}
    onRemove={removeFromWishlist}
    onAddToCart={(product) => {
      addToCart(product);
      setIsWishlistOpen(false);
    }}
  />
) : (
  <>
    <Hero />
    <Categories onCategorySelect={handleCategorySelect} />
    <div ref={productsRef}>
      <Products
        onAddToCart={addToCart}
        selectedCategory={selectedCategory}
        wishlist={wishlist}
        onToggleWishlist={toggleWishlist}
      />
    </div>
  </>
)}


        {isCartOpen && (
          <Cart
            cartItems={cartItems}
            onClose={() => setIsCartOpen(false)}
            onIncrease={increaseQuantity}
            onDecrease={decreaseQuantity}
            onRemove={removeItem}
            onCheckout={() => {
  if (!currentUser) {
    setIsCartOpen(false);
    setAuthView("login");
    return;
  }

  setIsCartOpen(false);
  setIsCheckoutOpen(true);
}}
          />
        )}

        {isCheckoutOpen && (
          <Checkout
            cartItems={cartItems}
            onPlaceOrder={handlePlaceOrder}
            onBack={() => setIsCheckoutOpen(false)}
          />
        )}
      </>
    )}
  </>
);
}

export default App;
