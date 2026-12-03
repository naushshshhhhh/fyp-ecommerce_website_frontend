import React, { useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import AdminSidebar from './AdminSidebar';
import { getDemoUsers } from '../services/demoUsers';
import '../pages/Admin.css';

function AdminLayout() {
  // Shared temporary data for all admin pages.
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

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
