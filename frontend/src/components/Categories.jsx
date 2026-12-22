import "./Checkout.css";
import "./Categories.css";

function Categories({ onCategorySelect }) {
 const categories = [
    { name: "All Products", icon: "🛍️" },
  { name: "Fashion", icon: "👕" },
  { name: "Footwear", icon: "👟" },
  { name: "Accessories", icon: "⌚" },
  { name: "Bags", icon: "👜" }
];

  return (
    <section className="categories-section">
      <div className="section-heading">
        <span>EXPLORE OUR COLLECTION</span>
        <h2>Shop by Categories</h2>
        <p>Find everything you need in one place.</p>
      </div>

      <div className="categories-grid">
        {categories.map((category) => (
          <div
  className="category-card"
  key={category.name}
  onClick={() =>
  onCategorySelect(
    category.name === "All Products" ? "" : category.name
  )
}
  style={{ cursor: "pointer" }}
>
            <div className="category-icon">
              <span>{category.icon}</span>
            </div>
            <h3>{category.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;
