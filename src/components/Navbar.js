import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar({ hideLogin = false }) {
  const email = sessionStorage.getItem('email');
  return (
    <header className="site-navbar">
      <Link to="/" className="site-logo"><img src="/images/logo-white.png" alt="LITTLE.HD" /></Link>
      <nav className="site-nav-links">
        <Link to="/">HOME</Link>
        <div className="shop-menu">
          <Link to="/shop">SHOP ▾</Link>
          <div className="shop-dropdown">
            <Link to="/shop">All Products</Link>
            <Link to="/shop?category=skimboards">Skimboards</Link>
            <Link to="/shop?category=supplies">Supplies</Link>
            <Link to="/shop?category=apparel">Apparel</Link>
          </div>
        </div>
        <Link to="/custom-board">CUSTOM BOARD</Link>
        <Link to="/contact">CONTACT US</Link>
      </nav>
      <div className="nav-actions">
        {!hideLogin && (email ? <Link className="nav-login" to="/account">My Account</Link> : <Link className="nav-login" to="/login">Login</Link>)}
        <Link to="/cart" aria-label="Shopping cart">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M3 9h18l-2 12H5L3 9zM7 9l5-7 5 7M9 13v5M15 13v5" /></svg>
        </Link>
      </div>
    </header>
  );
}
export default Navbar;
