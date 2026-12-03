import React, { useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';

function ManageProducts() {
  const { products, setProducts } = useOutletContext();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All Categories');
  const [page, setPage] = useState(1);
  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) && (category === 'All Categories' || p.category === category));
  const pages = Math.max(1, Math.ceil(filtered.length / 5));
  const current = Math.min(page, pages);
  const visible = filtered.slice((current - 1) * 5, current * 5);

  function removeProduct(id) {
    if (window.confirm('Delete this product from the demo?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  }

  return (
    <>
      <div className="admin-heading">
        <div>
          <h1>Manage Products</h1>
          <p className="admin-subtitle">Add, edit or remove products from the store.</p>
        </div>
        <Link to="/admin/products/add" className="admin-button">+ Add Product</Link>
      </div>
      <div className="admin-stats">
        <div>Total Products<strong>{products.length}</strong></div>
        <div>Active<strong>{products.filter(p => p.status === 'Active').length}</strong></div>
        <div>Low Stock<strong>{products.filter(p => p.stock > 0 && p.stock <= 5).length}</strong></div>
        <div>Out of Stock<strong>{products.filter(p => p.stock === 0).length}</strong></div>
      </div>
      <section className="admin-card">
        <div className="admin-card-title">
          <h2>Product List</h2>
          <div className="admin-filters">
            <input aria-label="Search products" placeholder="Search products..." value={search} onChange={e => {
              setSearch(e.target.value);
              setPage(1);
            }} />
            <select aria-label="Category" value={category} onChange={e => {
              setCategory(e.target.value);
              setPage(1);
            }}>{['All Categories', 'Skimboards', 'Supplies', 'Apparel'].map(c => <option key={c}>{c}</option>)}</select>
          </div>
        </div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map(p => <tr key={p.id}>
                <td>
                  <div className="admin-product-cell">{p.images[0] && <img src={p.images[0]} alt="" />}{p.name}</div>
                </td>
                <td>${p.price.toFixed(2)}</td>
                <td>{p.stock}</td>
                <td>
                  <span className="admin-pill">{p.status}</span>
                </td>
                <td>
                  <div className="admin-actions">
                    <Link className="admin-outline" to={`/admin/products/edit/${p.id}`}>Edit</Link>
                    <button className="admin-button" onClick={() => removeProduct(p.id)}>Delete</button>
                  </div>
                </td>
              </tr>)}
            </tbody>
          </table>
        </div>
        {!visible.length && <p className="admin-empty">No products found.</p>}
        <div className="admin-pagination">
          <span>Showing {filtered.length ? (current - 1) * 5 + 1 : 0}–{Math.min(current * 5, filtered.length)} of {filtered.length} products</span>
          <div>
            <button className="admin-outline" disabled={current === 1} onClick={() => setPage(current - 1)}>←</button>
            <span>{current} / {pages}</span>
            <button className="admin-outline" disabled={current === pages} onClick={() => setPage(current + 1)}>→</button>
          </div>
        </div>
      </section>
    </>
  );
}
export default ManageProducts;
