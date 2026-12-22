
import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";
import "./Products.css";
import ProductDetails from "./ProductDetails";
function Products({
  onAddToCart,
  selectedCategory,
  wishlist,
  onToggleWishlist
}) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
const [searchTerm, setSearchTerm] = useState("");
const [sortOption, setSortOption] = useState("");
const [selectedProduct, setSelectedProduct] = useState(null);

if (selectedProduct) {
  return (
    <ProductDetails
      product={selectedProduct}
      onBack={() => setSelectedProduct(null)}
      onAddToCart={onAddToCart}
    />
  );
}
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        console.error("Products Error:", err);
        setError("Unable to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <p>Loading products...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }
const filteredProducts = products.filter((product) => {
  const matchesCategory = selectedCategory
    ? product.category?.toLowerCase() === selectedCategory.toLowerCase()
    : true;

  const matchesSearch = product.name
    ?.toLowerCase()
    .includes(searchTerm.toLowerCase());

  return matchesCategory && matchesSearch;
});
const sortedProducts = [...filteredProducts].sort((a, b) => {
  switch (sortOption) {
    case "price-low":
      return Number(a.price) - Number(b.price);

    case "price-high":
      return Number(b.price) - Number(a.price);

    case "name-asc":
      return a.name.localeCompare(b.name);

    case "name-desc":
      return b.name.localeCompare(a.name);

    default:
      return 0;
  }
});
  return (
    <section className="products-section">
     <div className="products-heading">
  <h2>Featured Products</h2>
  <p>Discover our handpicked products just for you.</p>
</div>
<div className="product-search">
  <input
    type="text"
    placeholder="Search products..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />
</div>
<div className="product-sort">
  <label>Sort By: </label>

  <select
    value={sortOption}
    onChange={(e) => setSortOption(e.target.value)}
  >
    <option value="">Default</option>
    <option value="price-low">Price: Low to High</option>
    <option value="price-high">Price: High to Low</option>
    <option value="name-asc">Name: A to Z</option>
    <option value="name-desc">Name: Z to A</option>
  </select>
</div>
      <div className="products-grid">
        {filteredProducts.length === 0 && (
  <p className="no-products">
    No products found. Try another search.
  </p>
)}
        {sortedProducts.map((product) => (
          <div
  className="product-card"
  key={product.id}
  onClick={() => setSelectedProduct(product)}
  style={{ cursor: "pointer" }}
>
            <img src={product.image} alt={product.name} />
<button
  className="wishlist-btn"
  onClick={(e) => {
    e.stopPropagation();
    onToggleWishlist(product);
  }}
>
  {wishlist.some((item) => item.id === product.id) ? "❤️" : "🤍"}
</button>
            <div className="product-info">
              <h3>{product.name}</h3>

              <div className="product-rating">
                ⭐ {product.rating || 4.5}
              </div>

              <div className="product-bottom">
                <strong>
                  ₹{Number(product.price).toLocaleString("en-IN")}
                </strong>

                <button
  onClick={(e) => {
    e.stopPropagation();
    onAddToCart(product);
  }}
>
  Add to Cart
</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;
