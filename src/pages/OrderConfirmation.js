import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { getOrders } from '../services/checkoutStorage';
import './OrderConfirmation.css';
function OrderConfirmation() {
  const { state } = useLocation();
  const order = getOrders().find(o => o.id === state?.orderId && o.email === sessionStorage.getItem('email'));
  return <div className="confirmation-page">
    <Navbar />
    <main className="confirmation-container">
      {order ? <>
        <div className="confirmation-icon">✓</div>
        <h1>Order Confirmed</h1>
        <p>Thank you! Your demo order #{order.id} was placed successfully.</p>
        <div className="confirmation-buttons">
          <Link to="/shop" className="confirmation-shop">Continue Shopping</Link>
          <Link to="/track-orders" className="confirmation-order">View Order</Link>
        </div>
      </> : <>
        <h1>No Order Found</h1>
        <p>Please complete checkout first.</p>
        <div className="confirmation-buttons">
          <Link to="/cart" className="confirmation-shop">Back to Cart</Link>
        </div>
      </>}
    </main>
  </div>;
}
export default OrderConfirmation;
