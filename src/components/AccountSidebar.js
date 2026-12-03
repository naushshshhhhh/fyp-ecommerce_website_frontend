import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "../pages/Account.css";

function AccountSidebar() {

  const navigate = useNavigate();

  const role = sessionStorage.getItem("role");
  const email = sessionStorage.getItem("email");

  // Logout

  function logout() {

    sessionStorage.removeItem("role");
    sessionStorage.removeItem("email");

    navigate("/login");
  }

  return (
    <aside className="account-sidebar">

      {/* User Profile */}

      <div className="account-profile">

        <div className="account-avatar">

          <svg
            width="45"
            height="45"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="1.5"
          >
            <circle cx="12" cy="8" r="4" />
            <path d="M4 22v-3a8 8 0 0 1 16 0v3" />
          </svg>

        </div>

        <h3>
          {role === "admin" ? "ADMIN" : "CUSTOMER"}
        </h3>

        <p>{email || "Not logged in"}</p>

      </div>


      {/* Account Navigation */}

      <div className="account-menu">

        <NavLink to="/account">
          Account Settings
        </NavLink>

        <NavLink to="/track-orders">
          Track Orders
        </NavLink>

        <NavLink to="/wishlist">
          Wishlist
        </NavLink>

        <NavLink to="/addresses">
          Addresses
        </NavLink>


        {/* Admin Only */}

        {role === "admin" && (

          <NavLink
            to="/admin"
            className="account-admin-link"
          >
            Admin Dashboard
          </NavLink>

        )}

      </div>


      {/* Logout */}

      <div className="account-logout">

        <button onClick={logout}>
          Log Out
        </button>

      </div>

    </aside>
  );
}

export default AccountSidebar;