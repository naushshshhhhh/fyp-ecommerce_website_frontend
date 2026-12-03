import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
const statuses = ['Order Confirmed', 'Shipped', 'Out for Delivery', 'Delivered'];

function ManageOrders() {
  const { orders, setOrders } = useOutletContext();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All Status');
  const [editing, setEditing] = useState(null);
  const filtered = orders.filter(o => `${o.id} ${o.customer}`.toLowerCase().includes(search.toLowerCase()) && (status === 'All Status' || o.status === status));
  function save(e) {
    e.preventDefault();
    if (editing.status !== 'Order Confirmed' && !editing.tracking.trim()) {
      alert('Enter a tracking number first.');
      return;
    }
    if (setOrders(old => old.map(o => o.id === editing.id ? editing : o))) setEditing(null);
  }
  return (
    <>
      <h1>Manage Orders</h1>
      <p className="admin-subtitle">View customer orders and update delivery information.</p>
      <div className="admin-stats">
        <div>Total Orders<strong>{orders.length}</strong></div>
        <div>Confirmed<strong>{orders.filter(o => o.status === statuses[0]).length}</strong></div>
        <div>In Delivery<strong>{orders.filter(o => statuses.slice(1, 3).includes(o.status)).length}</strong></div>
        <div>Delivered<strong>{orders.filter(o => o.status === statuses[3]).length}</strong></div>
      </div>
      <section className="admin-card">
        <div className="admin-card-title">
          <h2>Orders List</h2>
          <div className="admin-filters">
            <input aria-label="Search orders" placeholder="Search orders..." value={search} onChange={e => setSearch(e.target.value)} />
            <select aria-label="Order status" value={status} onChange={e => setStatus(e.target.value)}>{['All Status', ...statuses].map(s => <option key={s}>{s}</option>)}</select>
          </div>
        </div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>{filtered.map(o => <tr key={o.id}>
              <td>#{o.id}</td>
              <td>{o.customer}</td>
              <td>{o.date}</td>
              <td>${o.total.toFixed(2)}</td>
              <td>{o.payment}</td>
              <td>
                <span className="admin-pill">{o.status}</span>
              </td>
              <td>
                <button className="admin-outline" onClick={() => setEditing({ ...o })}>View / Edit</button>
              </td>
            </tr>)}</tbody>
          </table>
        </div>
        {!filtered.length && <p className="admin-empty">No orders found.</p>}
        <div className="admin-pagination">
          <span>{filtered.length} orders</span>
        </div>
      </section>
      {editing && <form className="admin-card admin-edit-order" onSubmit={save}>
        <h2>Order #{editing.id}</h2>
        <p>{editing.customer} · ${editing.total.toFixed(2)}</p>
        <h3>Items</h3>
        {editing.items.map((item, i) => <p key={i}>{item.name} × {item.qty}{item.design && <small className="admin-design">Custom design: {item.design}{item.image && <img src={item.image} alt="Custom board preview" style={{ display: 'block', width: 90, height: 130, objectFit: 'contain' }} />}</small>}</p>)}
        <div className="admin-form-row">
          <label>Delivery Status<select value={editing.status} onChange={e => setEditing({ ...editing, status: e.target.value })}>{statuses.map(s => <option key={s}>{s}</option>)}</select></label>
          <label>Tracking Number<input value={editing.tracking} onChange={e => setEditing({ ...editing, tracking: e.target.value })} placeholder="Enter tracking number" /></label>
        </div>
        <div className="admin-form-actions">
          <button type="button" className="admin-outline" onClick={() => setEditing(null)}>Cancel</button>
          <button className="admin-button" type="submit">Save Changes</button>
        </div>
      </form>}
    </>
  );
}
export default ManageOrders;
