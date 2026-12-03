import React, { useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import AdminSidebar from './AdminSidebar';
import { getDemoUsers } from '../services/demoUsers';
import '../pages/Admin.css';
import { getProducts, saveProducts } from '../services/productStorage';
import { getOrders, saveOrders } from '../services/checkoutStorage';

function AdminLayout() {
  // Shared temporary data for all admin pages.
  const [products, setProductState] = useState(getProducts);

  // Save every admin product change to the browser.
  function setProducts(update) {
    const next = typeof update === 'function' ? update(products) : update;
    try {
      saveProducts(next);
      setProductState(next);
      return true;
    } catch {
      alert('Unable to save products. Browser storage may be full. Try smaller images or remove unused products.');
      return false;
    }
  }
  const [orders, setOrderState] = useState(getOrders);
  function setOrders(update) {
    const next = typeof update === 'function' ? update(orders) : update;
    try {
      saveOrders(next);
      setOrderState(next);
      return true;
    }
    catch {
      alert('Unable to save orders.');
      return false;
    }
  }

  const email = sessionStorage.getItem('email');
  const user = getDemoUsers().find(item => item.email === email);

  if (sessionStorage.getItem('role') !== 'admin' || user?.role !== 'admin') {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="admin-page">
      <Navbar hideLogin={true} />
      <div className="admin-layout">
        <AdminSidebar />
        <main className="admin-content">
          <Outlet context={{ products, setProducts, orders, setOrders }} />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
