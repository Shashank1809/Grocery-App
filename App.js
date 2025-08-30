import { useState } from 'react';

// Root component for the entire application
function FilterableProductGrid({ products }) {
  const [filterText, setFilterText] = useState('');
  const [inStockOnly, setInStockOnly] = useState(false);

  return (
    <>
      {/* Styles for the app, now in a single file */}
      <style>{`
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
          background-color: #f0f2f5;
          color: #333;
          margin: 0;
          padding: 20px;
        }

        .container {
          max-width: 960px;
          margin: 0 auto;
          padding: 30px;
          background-color: #fff;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          box-sizing: border-box;
        }

        /* Header */
        .main-title {
          font-size: 2.5em;
          font-weight: 700;
          margin-bottom: 5px;
          color: #1a1a1a;
          text-align: center;
        }

        .slogan {
          font-size: 1em;
          color: #666;
          margin-top: 0;
          margin-bottom: 25px;
          text-align: center;
        }

        /* Search Bar */
        .search-bar {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 10px;
          margin-bottom: 30px;
        }

        .search-input {
          width: 100%;
          padding: 12px 15px;
          border: 1px solid #ddd;
          border-radius: 8px;
          font-size: 1em;
          box-sizing: border-box;
          transition: border-color 0.2s;
        }

        .search-input:focus {
          outline: none;
          border-color: #007bff;
          box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.25);
        }

        .stock-label {
          display: flex;
          align-items: center;
          font-size: 0.95em;
          color: #555;
          cursor: pointer;
        }

        .stock-label input[type="checkbox"] {
          margin-right: 8px;
          width: 18px;
          height: 18px;
        }

        /* Product Grid */
        .product-grid-container {
          margin-top: 20px;
        }
        
        .category-section {
          background-color: #fff;
          border-radius: 12px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
          padding: 20px;
          margin-bottom: 30px;
          border: 1px solid #f0f0f0;
        }

        .category-title {
          font-size: 1.5em;
          font-weight: 600;
          color: #1a1a1a;
          margin-top: 0;
          margin-bottom: 15px;
          border-bottom: 2px solid #eee;
          padding-bottom: 5px;
        }

        .product-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 20px;
        }

        .product-card {
          background-color: #fff;
          border-radius: 12px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
          overflow: hidden;
          transition: transform 0.2s, box-shadow 0.2s;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
        }

        .product-image-container {
          width: 100%;
          height: 150px;
          overflow: hidden;
          background-color: #f8f8f8;
          border-bottom: 1px solid #eee;
        }

        .product-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .product-details {
          padding: 15px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 5px;
        }

        .product-name {
          font-size: 1.1em;
          font-weight: 600;
          color: #333;
        }

        .price {
          font-size: 1em;
          color: #28a745;
          font-weight: 500;
        }

        .out-of-stock-text {
          font-size: 1em;
          color: #dc3545;
          font-weight: 500;
        }

        .no-results {
          text-align: center;
          color: #6c757d;
          font-style: italic;
          margin-top: 40px;
        }
      `}</style>

      <div className="container">
        <h1 className="main-title">Grocery Lane 🛒</h1>
        <p className="slogan">Your one-stop shop for fresh groceries.</p>
        <SearchBar 
          filterText={filterText} 
          inStockOnly={inStockOnly} 
          onFilterTextChange={setFilterText} 
          onInStockOnlyChange={setInStockOnly} />
        <ProductGrid 
          products={products} 
          filterText={filterText}
          inStockOnly={inStockOnly} />
      </div>
    </>
  );
}

// Displays the category title for each section
function ProductCategoryTitle({ category }) {
  return (
    <h2 className="category-title">{category}</h2>
  );
}

// Renders a single product card with its image, name, and price
function ProductCard({ product }) {
  const priceDisplay = product.stocked ? product.price : 'Out of Stock';
  const priceClassName = product.stocked ? 'price' : 'out-of-stock-text';
  
  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.name} className="product-image" />
      </div>
      <div className="product-details">
        <span className="product-name">{product.name}</span>
        <span className={priceClassName}>{priceDisplay}</span>
      </div>
    </div>
  );
}

// The main component that handles filtering and displays the product grid
function ProductGrid({ products, filterText, inStockOnly }) {
  const categories = {};
  
  // Group products by category
  products.forEach(product => {
    if (
      product.name.toLowerCase().indexOf(filterText.toLowerCase()) === -1 ||
      (inStockOnly && !product.stocked)
    ) {
      return;
    }
    if (!categories[product.category]) {
      categories[product.category] = [];
    }
    categories[product.category].push(product);
  });
  
  const categorySections = Object.keys(categories).map(category => (
    <div key={category} className="category-section">
      <ProductCategoryTitle category={category} />
      <div className="product-grid">
        {categories[category].map(product => (
          <ProductCard key={product.name} product={product} />
        ))}
      </div>
    </div>
  ));

  return (
    <div className="product-grid-container">
      {categorySections.length > 0 ? (
        categorySections
      ) : (
        <p className="no-results">No products found matching your criteria.</p>
      )}
    </div>
  );
}

// Search bar and "in stock only" checkbox component
function SearchBar({
  filterText,
  inStockOnly,
  onFilterTextChange,
  onInStockOnlyChange
}) {
  return (
    <form className="search-bar">
      <input 
        className="search-input"
        type="text" 
        value={filterText} 
        placeholder="Search for items..." 
        onChange={(e) => onFilterTextChange(e.target.value)} />
      <label className="stock-label">
        <input 
          type="checkbox" 
          checked={inStockOnly} 
          onChange={(e) => onInStockOnlyChange(e.target.checked)} />
        Only show products in stock
      </label>
    </form>
  );
}

// Sample data for the grocery products, now with image URLs
const PRODUCTS = [
  { category: "Fruits", price: "₹80", stocked: true, name: "Apple", image: 'https://i.ibb.co/6P0qXm4/apple.jpg' },
  { category: "Fruits", price: "₹90", stocked: true, name: "Dragonfruit", image: 'https://i.ibb.co/3k5fHwS/dragonfruit.jpg' },
  { category: "Fruits", price: "₹120", stocked: false, name: "Passionfruit", image: 'https://i.ibb.co/S60c0Jb/passionfruit.jpg' },
  { category: "Fruits", price: "₹150", stocked: true, name: "Mango Raw", image: 'https://i.ibb.co/N1nB8yS/mango.jpg' },
  { category: "Fruits", price: "₹250", stocked: false, name: "Grapes", image: 'https://i.ibb.co/rQW1sBw/grapes.jpg' },
  { category: "Fruits", price: "₹55", stocked: true, name: "Banana", image: 'https://i.ibb.co/p30d0Xb/banana.jpg' },
  { category: "Fruits", price: "₹300", stocked: true, name: "Pineapple", image: 'https://i.ibb.co/y4L0D0q/pineapple.jpg' },
  { category: "Fruits", price: "₹180", stocked: true, name: "Orange", image: 'https://i.ibb.co/s6C8b1v/orange.jpg' },
  { category: "Vegetables", price: "₹60", stocked: true, name: "Spinach", image: 'https://i.ibb.co/Q8b5g3g/spinach.jpg' },
  { category: "Vegetables", price: "₹160", stocked: false, name: "Pumpkin", image: 'https://i.ibb.co/1K5z3vG/pumpkin.jpg' },
  { category: "Vegetables", price: "₹40", stocked: true, name: "Peas", image: 'https://i.ibb.co/3s6m2K1/peas.jpg' },
  { category: "Dairy", price: "₹60", stocked: true, name: "Milk", image: 'https://i.ibb.co/R2t6p0S/milk.jpg' },
  { category: "Dairy", price: "₹100", stocked: true, name: "Cheese", image: 'https://i.ibb.co/mF9v1sB/cheese.jpg' },
  { category: "Dairy", price: "₹80", stocked: true, name: "Yogurt", image: 'https://i.ibb.co/f4g8m7t/yogurt.jpg' },
  { category: "Snacks", price: "₹30", stocked: true, name: "Chips", image: 'https://i.ibb.co/Q2p7r4z/chips.jpg' },
  { category: "Snacks", price: "₹20", stocked: true, name: "Biscuits", image: 'https://i.ibb.co/d7z5q1L/biscuits.jpg' },
  { category: "Snacks", price: "₹50", stocked: false, name: "Peanuts", image: 'https://i.ibb.co/1K2z7yW/peanuts.jpg' },
  { category: "Beverages", price: "₹25", stocked: true, name: "Tea", image: 'https://i.ibb.co/S1B7K2V/tea.jpg' },
  { category: "Beverages", price: "₹100", stocked: false, name: "Coffee", image: 'https://i.ibb.co/9V0C1bW/coffee.jpg' },
  { category: "Beverages", price: "₹15", stocked: true, name: "Lemonade", image: 'https://i.ibb.co/d9L0v7R/lemonade.jpg' },
  { category: "Sweets", price: "₹120", stocked: true, name: "Gulab Jamun", image: 'https://i.ibb.co/5c3r2yD/gulab-jamun.jpg' },
  { category: "Sweets", price: "₹80", stocked: false, name: "Jalebi", image: 'https://i.ibb.co/2Z5h4yL/jalebi.jpg' },
  { category: "Sweets", price: "₹200", stocked: true, name: "Rasgulla", image: 'https://i.ibb.co/9t8yW4z/rasgulla.jpg' }
];

export default function App() {
  return <FilterableProductGrid products={PRODUCTS} />;
}
