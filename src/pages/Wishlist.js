import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import AccountSidebar from "../components/AccountSidebar";
import "./Account.css";

function Wishlist() {
  return (
    <div className="account-page">

      <Navbar hideLogin={true} />

      <main className="account-container">

        <h1>My Wishlist</h1>
        <p>Keep all your favourite products in one place.</p>

        <div className="account-layout">

          <AccountSidebar />

          <div className="account-content">

            <section className="account-card">

              <div className="account-card-heading">
                <h2>Saved Products</h2>
                <span>0 Products</span>
              </div>

              <div className="account-empty">

                <svg
                  width="65"
                  height="65"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#D9D9D9"
                  strokeWidth="1.5"
                >
                  <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z" />
                </svg>

                <h3>Your wishlist is empty</h3>

                <p>Save your favourite products to find them easily later.</p>

                <Link
                  to="/shop"
                  className="account-navy-button"
                >
                  Explore Products
                </Link>

              </div>

            </section>

          </div>

        </div>

      </main>

    </div>
  );
}

export default Wishlist;