import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Cart.css";

function Cart() {

  const [cardType, setCardType] = useState("visa");

  const subtotal = 0;
  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <div className="cart-page">

      <Navbar />

      <main className="cart-container">

        {/* Shopping Cart */}

        <section className="cart-left">

          <Link to="/shop" className="continue-shopping">
            ← Continue Shopping
          </Link>

          <h1>Shopping Cart</h1>

          <p>You have 0 items in your cart</p>

          {/* Empty Cart */}

          <div className="cart-empty">

            <h3>Your cart is empty</h3>

            <p>Add products to start shopping.</p>

            <Link to="/shop">
              Browse Products
            </Link>

          </div>

        </section>

        {/* Card Details */}

        <section className="cart-payment">

          <h2>Card Details</h2>

          <label>Card Type</label>

          <div className="card-types">

            <button
              type="button"
              className={
                cardType === "mastercard"
                  ? "selected-card"
                  : ""
              }
              onClick={() => setCardType("mastercard")}
            >
              Mastercard
            </button>

            <button
              type="button"
              className={
                cardType === "visa"
                  ? "selected-card"
                  : ""
              }
              onClick={() => setCardType("visa")}
            >
              VISA
            </button>

            <button
              type="button"
              className={
                cardType === "amex"
                  ? "selected-card"
                  : ""
              }
              onClick={() => setCardType("amex")}
            >
              AMEX
            </button>

          </div>

          <label>Name on Card</label>

          <input
            type="text"
            placeholder="Name"
            aria-label="Name on card"
            readOnly
          />

          <label>Card Number</label>

          <input
            type="text"
            placeholder="XXXX XXXX XXXX XXXX"
            aria-label="Card number"
            readOnly
          />

          <div className="card-input-row">

            <div>
              <label>Expiration Date</label>

              <input
                type="text"
                placeholder="MM/YY"
                aria-label="Expiration date"
                readOnly
              />
            </div>

            <div>
              <label>CVV</label>

              <input
                type="text"
                placeholder="XXX"
                aria-label="CVV"
                readOnly
              />
            </div>

          </div>

          <hr />

          {/* Order Summary */}

          <div className="cart-summary">

            <div>
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <div>
              <span>Shipping</span>
              <span>${shipping.toFixed(2)}</span>
            </div>

            <div className="cart-total">
              <strong>Total</strong>
              <strong>${total.toFixed(2)}</strong>
            </div>

          </div>

          {/* Disabled Checkout Button */}

          <button
            type="button"
            className="checkout-button"
            disabled
          >
            <span>${total.toFixed(2)}</span>
            <span>Checkout →</span>
          </button>

        </section>

      </main>

      <Footer />

    </div>
  );
}

export default Cart;