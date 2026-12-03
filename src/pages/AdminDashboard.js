import React from 'react';
import { Link, useOutletContext } from 'react-router-dom';

function AdminDashboard() {
  const { products, orders } = useOutletContext();
  const lowStock = products.filter(p => p.stock > 0 && p.stock <= 5);
  const paidOrders = orders.filter(o => o.payment === 'Paid');
  const revenue = paidOrders.reduce((sum, o) => sum + (o.subtotal ?? o.total), 0);
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - 6 + i);
    const key = date.toLocaleDateString('en-CA');
    return { label: date.toLocaleDateString('en-SG', { weekday: 'short' }), value: paidOrders.filter(o => o.date === key).reduce((sum, o) => sum + (o.subtotal ?? o.total), 0) };
  });
  const max = Math.max(100, ...days.map(d => d.value));
  const points = days.map((d, i) => `${48 + i * 63},${202 - d.value / max * 170}`).join(' ');

  return (
    <>
      <h1>Dashboard</h1>
      <p className="admin-subtitle">Manage your store, products and orders.</p>
      <div className="admin-stats three">
        <div>Total Orders<strong>{orders.length}</strong></div>
        <div>Total Products<strong>{products.length}</strong></div>
        <div>Total Revenue<strong>${revenue.toFixed(2)}</strong></div>
      </div>
      <div className="admin-two-columns">
        <section className="admin-card">
          <div className="admin-card-title">
            <h2>Products with Low Stock</h2>
            <Link className="admin-button" to="/admin/products/add">Add Product</Link>
          </div>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Stock</th>
              </tr>
            </thead>
            <tbody>
              {lowStock.map(p => <tr key={p.id}>
                <td>
                  <div className="admin-product-cell">{p.images[0] && <img src={p.images[0]} alt="" />}{p.name}</div>
                </td>
                <td>
                  <span className="admin-pill warning">{p.stock}</span>
                </td>
              </tr>)}
            </tbody>
          </table>
          {!lowStock.length && <p className="admin-empty">No low-stock products.</p>}
        </section>
        <section className="admin-card">
          <div className="admin-card-title">
            <h2>Sales Overview</h2>
            <span>Last 7 days</span>
          </div>
          <svg className="admin-chart" viewBox="0 0 450 240" role="img" aria-label="Sales over the last seven days">
            {[0, 1, 2, 3, 4].map(i => <g key={i}>
              <line x1="48" y1={32 + i * 42.5} x2="426" y2={32 + i * 42.5} stroke="#D9D9D9" />
              <text x="42" y={36 + i * 42.5} textAnchor="end" fontSize="10">${Math.round(max * (1 - i / 4))}</text>
            </g>)}
            <polyline points={points} fill="none" stroke="#DD5471" strokeWidth="3" />
            {days.map((d, i) => <g key={i}>
              <circle cx={48 + i * 63} cy={202 - d.value / max * 170} r="4" fill="#DD5471" />
              <text x={48 + i * 63} y="225" fontSize="11" textAnchor="middle">{d.label}</text>
            </g>)}
          </svg>
        </section>
      </div>
    </>
  );
}
export default AdminDashboard;
