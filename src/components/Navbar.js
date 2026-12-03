import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar({ hideLogin = false }) {
  return (
    <nav className="site-navbar">

      {/* Logo */}

      <Link to="/">
        <img
          className="site-logo"
          src="/images/logo-white.png"
          alt="LITTLE.HD"
        />
      </Link>

      {/* Navigation Links */}

      <div className="site-nav-links">

        <Link to="/">HOME</Link>

        {/* Shop Dropdown */}

        <div className="shop-dropdown">
          <Link to="/shop">SHOP ▾</Link>

          <div className="dropdown-menu">
            <Link to="/shop">All Products</Link>

            <Link to="/shop?category=skimboards">
              Skimboards
            </Link>

            <Link to="/shop?category=supplies">
              Supplies
            </Link>

            <Link to="/shop?category=apparel">
              Beach Apparel
            </Link>
          </div>
        </div>

        <Link to="/custom-board">CUSTOM BOARD</Link>

        <Link to="/contact">CONTACT US</Link>

        {/* Login Button */}

        {!hideLogin && (
          <Link to="/login" className="nav-login">
            Login
          </Link>
        )}

        {/* Shopping Basket */}

        <Link to="/cart" aria-label="Shopping cart">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path d="M3 9h18l-2 12H5L3 9Z" />
            <path d="M7 9l5-6 5 6M9 12v6M15 12v6" />
          </svg>
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;