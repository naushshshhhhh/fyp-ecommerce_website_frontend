import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import AccountSidebar from '../components/AccountSidebar';
import { getOrders } from '../services/checkoutStorage';
import './Account.css';
import './OrderTracking.css';
const stages = ['Order Confirmed', 'Shipped', 'Out for Delivery', 'Delivered'];
function TrackOrders() {
  const email = sessionStorage.getItem('email');
  const [orders, setOrders] = useState(getOrders);
  useEffect(() => {
    const refresh = () => setOrders(getOrders());
    window.addEventListener('storage', refresh);
    window.addEventListener('focus', refresh);
    return () => {
      window.removeEventListener('storage', refresh);
      window.removeEventListener('focus', refresh);
    };
  }, []);
  const mine = email ? orders.filter(o => o.email === email) : [];
  return <div className="account-page">
    <Navbar hideLogin={true} />
    <main className="account-container">
      <h1>Track Orders</h1>
      <p>View your orders and delivery status.</p>
      <div className="account-layout">
        <AccountSidebar />
        <div className="account-content">
          <section className="account-card">
            <div className="account-card-heading">
              <h2>My Orders</h2>
              <span>{mine.length} Orders</span>
            </div>
            {!mine.length && <div className="account-empty">
              <h3>No orders yet</h3>
              <p>Your orders will appear here once you make a purchase.</p>
              <Link to={email ? '/shop' : '/login'} className="account-navy-button">{email ? 'Start Shopping' : 'Log In'}</Link>
            </div>}
            {mine.map(order => <article className="tracking-order" key={order.id}>
              <div className="tracking-heading">
                <strong>#{order.id}</strong>
                <span>{order.date}</span>
              </div>
              <div className="tracking-steps">{stages.map((stage, i) => <div key={stage} className={i <= stages.indexOf(order.status) ? 'tracking-done' : ''}>
                <span className="tracking-dot" />
                {stage}
              </div>)}</div>
              <p>Tracking number: {order.tracking || 'Not assigned yet'}</p>
              {order.items.map((item, i) => <div className="tracking-item" key={i}>
                <span>{item.name} × {item.qty}</span>
                <strong>${(item.price * item.qty).toFixed(2)}</strong>
              </div>)}
              <div className="tracking-item">
                <strong>Total (including shipping)</strong>
                <strong>${order.total.toFixed(2)}</strong>
              </div>
              <p>Demo order · {order.status}</p>
            </article>)}
          </section>
        </div>
      </div>
    </main>
  </div>;
}
export default TrackOrders;
