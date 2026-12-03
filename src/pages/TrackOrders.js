import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import AccountSidebar from "../components/AccountSidebar";
import "./Account.css";

function TrackOrders() {
  return (
    <div className="account-page">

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
                <span>0 Orders</span>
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
                  <path d="M3 5l9-3 9 3v14l-9 3-9-3z" />
                  <path d="M3 5l9 4 9-4M12 9v13" />
                </svg>

                <h3>No orders yet</h3>

                <p>Your orders will appear here once you make a purchase.</p>

                <Link
                  to="/shop"
                  className="account-navy-button"
                >
                  Start Shopping
                </Link>

              </div>

            </section>

          </div>

        </div>

      </main>

    </div>
  );
}

export default TrackOrders;