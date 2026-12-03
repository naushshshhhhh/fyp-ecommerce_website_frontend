import React from 'react';
import { NavLink, Link } from 'react-router-dom';

function AdminSidebar() {
  return (
    <aside className="admin-sidebar">
      <NavLink to="/admin" end>Dashboard</NavLink>
      <NavLink to="/admin/products">Products</NavLink>
      <NavLink to="/admin/orders">Orders</NavLink>
      <NavLink to="/admin/sales">Sales Report</NavLink>
      <NavLink to="/admin/users">User Permissions</NavLink>
      <Link className="admin-back-account" to="/account">← My Account</Link>
    </aside>
  );
}

export default AdminSidebar;
