import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getProducts } from '../services/productStorage';
import './Shop.css';
import './ShopProducts.css';

function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') || 'all';
  const [price, setPrice] = useState(1000);
  const [search, setSearch] = useState('');
  const [products, setProducts] = useState(getProducts);

  // Refresh the list if products change in another tab.
  useEffect(() => {
    function refresh() {
      setProducts(getProducts());
    }
    window.addEventListener('storage', refresh);
    window.addEventListener('focus', refresh);
    return () => {
      window.removeEventListener('storage', refresh);
      window.removeEventListener('focus', refresh);
    };
  }, []);

  const categories = [
    { value: 'all', label: 'All Products' },
    { value: 'skimboards', label: 'Skimboards' },
    { value: 'supplies', label: 'Supplies' },
    { value: 'apparel', label: 'Apparel' }
  ];

  // Show only active products matching the selected filters.
  const filteredProducts = products.filter(product =>
    product.status === 'Active' &&
    (category === 'all' || product.category.toLowerCase() === category) &&
    product.price <= price &&
    product.name.toLowerCase().includes(search.toLowerCase().trim())
  );

  function changeCategory(value) {
    setSearchParams(value === 'all' ? {} : { category: value });
  }

  function resetFilters() {
    changeCategory('all');
    setPrice(1000);
    setSearch('');
  }

  return (
    <div className="shop-page">
      <Navbar />
      <section className="shop-banner" style={{ backgroundImage: 'url("/images/shop-banner.png")' }}>
        <h1>SHOP</h1>
        <p>EXPLORE OUR BOARDS, SUPPLIES &amp; APPAREL</p>
      </section>
      <div className="shop-container">
        <aside className="shop-filters">
          <h2>Filters</h2>
          <h3>Category</h3>
          {categories.map(item => (
            <label key={item.value}>
              <input type="radio" name="category" checked={category === item.value} onChange={() => changeCategory(item.value)} />
              {item.label}
            </label>
          ))}
          <hr />
          <h3>Price</h3>
          <input className="price-slider" type="range" min="0" max="1000" step="10" value={price} aria-label="Maximum price" onChange={event => setPrice(Number(event.target.value))} />
          <div className="price-values">
            <span>$0</span>
            <span>${price}</span>
          </div>
          <button className="reset-filters" onClick={resetFilters}>Reset Filters</button>
        </aside>
        <main className="shop-products">
          <div className="shop-search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="10" cy="10" r="7" />
              <path d="M15 15l6 6" />
            </svg>
            <input type="text" placeholder="Search products..." aria-label="Search products" value={search} onChange={event => setSearch(event.target.value)} />
          </div>
          <div className="shop-product-heading">
            <h2>{categories.find(item => item.value === category)?.label || 'All Products'}</h2>
            <span>{filteredProducts.length} Products</span>
          </div>
          {filteredProducts.length === 0 ? (
            <div className="no-products">
              <h3>No products found</h3>
              <p>Try changing your filters, or check back soon.</p>
            </div>
          ) : (
            <div className="shop-product-grid">
              {filteredProducts.map(product => (
                <Link className="shop-product-card" key={product.id} to={`/product/${product.id}`}>
                  <img src={product.images[0]} alt={product.name} />
                  <span className="shop-product-category">{product.category}</span>
                  <h3>{product.name}</h3>
                  <p>${product.price.toFixed(2)}</p>
                  {product.stock === 0 ? <span className="shop-stock-label">Out of Stock</span> : <span className="shop-view-product">View Product</span>}
                </Link>
              ))}
            </div>
          )}
        </main>
      </div>
      <Footer />
    </div>
  );
}
export default Shop;
