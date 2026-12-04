import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { getDemoUsers } from '../services/demoUsers';
import '../pages/Account.css';

function AccountSidebar() {
  const navigate = useNavigate();
  const email = sessionStorage.getItem('email');
  const user = getDemoUsers().find(item => item.email === email);
  function logout() {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('role');
    sessionStorage.removeItem('email');
    sessionStorage.removeItem('name');  
    navigate('/login');
  }
  return (
    <aside className="account-sidebar">
      <div className="account-profile">
        <div className="account-avatar"><svg width="45" height="45" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5"><circle cx="12" cy="8" r="4" /><path d="M4 22v-3a8 8 0 0 1 16 0v3" /></svg></div>
        <h3>{user ? user.name.toUpperCase() : 'USERNAME'}</h3><p>{email || 'Not logged in'}</p>
      </div>
      <div className="account-menu">
        <NavLink to="/account">Account Settings</NavLink>
        <NavLink to="/track-orders">Track Orders</NavLink>
        <NavLink to="/wishlist">Wishlist</NavLink>
        <NavLink to="/addresses">Addresses</NavLink>
        {user && user.role === 'admin' && sessionStorage.getItem('role') === 'admin' && <NavLink className="account-admin-link" to="/admin">Admin Dashboard</NavLink>}
      </div>
      <div className="account-logout"><button onClick={logout}>Log Out</button></div>
    </aside>
  );
}
export default AccountSidebar;
