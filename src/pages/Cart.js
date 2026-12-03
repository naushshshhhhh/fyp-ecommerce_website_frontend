import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  getCart,
  saveCart,
  currentCart,
  totals,
  checkout
} from "../services/checkoutStorage";
import "./Cart.css";

function Cart() {

  const navigate = useNavigate();

  const [items, setItems] = useState(
    () => currentCart(getCart())
  );

  const [card, setCard] = useState({
    name: "",
    number: "",
    expiry: "",
    cvv: ""
  });

  const [message, setMessage] = useState("");

  const { subtotal, shipping, total } = totals(items);

  const email = sessionStorage.getItem("email");

  // Update cart

  function update(next) {
    try {
      saveCart(next);
      setItems(currentCart(next));
      setMessage("");
    } catch {
      setMessage("Unable to save the cart.");
    }
  }

  function changeQuantity(item, amount) {

    const qty = item.qty + amount;

    if (qty < 1) return;

    update(items.map(p =>
      p.id === item.id ? { ...p, qty } : p
    ));
  }

  function changeCard(e) {
    setCard({
      ...card,
      [e.target.name]: e.target.value
    });
  }

  // Checkout

  function placeOrder(e) {
    e.preventDefault();

    if (!email) {
      navigate("/login", {
        state: { from: "/cart" }
      });
      return;
    }

    try {

      const order = checkout(email, card);

      setCard({
        name: "",
        number: "",
        expiry: "",
        cvv: ""
      });

      setItems([]);

      navigate("/order-confirmation", {
        state: {
          demoOrder: true,
          orderId: order.id
        }
      });

    } catch (error) {
      setItems(currentCart(getCart()));
      setMessage(error.message);
    }
  }

  return (
    <div className="cart-page">

      <Navbar />

      <main className="cart-container">

        {/* Shopping Cart */}

        <section className="cart-left">

          <h1>Shopping Cart</h1>

          <p>
            You have {items.reduce(
              (sum, p) => sum + p.qty, 0
            )} item(s) in your cart
          </p>

          {items.length === 0 && (
            <div className="cart-empty">

              <h3>Your cart is empty</h3>

              <p>Add products to start shopping.</p>

              <Link to="/shop">
                Browse Products
              </Link>

            </div>
          )}

          {items.map(item => (

            <div
              className="cart-product"
              style={{ marginBottom: 14 }}
              key={item.id}
            >

              {item.image && (
                <img
                  src={item.image}
                  alt={item.name}
                />
              )}

              <div className="cart-product-info">

                <h3>{item.name}</h3>

                <p>
                  {item.category} · ${item.price.toFixed(2)} each
                </p>

                {item.design && (
                  <p>{item.design}</p>
                )}

                {!item.available && (
                  <p>
                    Unavailable or insufficient stock.
                    Reduce quantity or remove.
                  </p>
                )}

              </div>

              <div className="cart-quantity">

                <button
                  onClick={() => changeQuantity(item, -1)}
                  disabled={item.qty <= 1}
                >
                  −
                </button>

                <span>{item.qty}</span>

                <button
                  onClick={() => changeQuantity(item, 1)}
                  disabled={
                    !item.available ||
                    (item.productId && item.qty >= item.stock)
                  }
                >
                  +
                </button>

              </div>

              <strong>
                ${(item.price * item.qty).toFixed(2)}
              </strong>

              <button
                className="cart-delete"
                aria-label={`Remove ${item.name}`}
                onClick={() => update(
                  items.filter(p => p.id !== item.id)
                )}
              >
                ✕
              </button>

            </div>

          ))}

          <Link
            to="/shop"
            className="continue-shopping"
          >
            ← Continue Shopping
          </Link>

        </section>


        {/* Card Details */}

        <section className="cart-payment">

          <h2>Card Details</h2>

          <form
            onSubmit={placeOrder}
            autoComplete="off"
          >

            <label>Card Type</label>

            <div className="card-types">

              <button
                type="button"
                className="mastercard-option"
                disabled
                title="Mastercard is not connected"
                aria-label="Mastercard (unavailable)"
              >
                <span
                  className="mastercard-logo"
                  aria-hidden="true"
                >
                  <span></span>
                  <span></span>
                </span>
              </button>

              <button
                type="button"
                className="selected-card visa-option"
                aria-pressed="true"
              >
                VISA
              </button>

              <button
                type="button"
                disabled
                title="Other cards are not connected"
                aria-label="Other cards (unavailable)"
              >
                <svg
                  width="32"
                  height="24"
                  viewBox="0 0 32 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <rect
                    x="1"
                    y="2"
                    width="30"
                    height="20"
                    rx="3"
                  />

                  <path d="M1 8h30M5 16h9" />

                </svg>
              </button>

              <button
                type="button"
                disabled
                title="PayPal is not connected"
              >
                PayPal
              </button>

            </div>

            <p className="payment-demo">
              Demo Visa only. Do not enter real card details.
            </p>


            <label htmlFor="demo-name">
              Name on Card
            </label>

            <input
              id="demo-name"
              name="name"
              value={card.name}
              onChange={changeCard}
              placeholder="Demo Customer"
              required={!!email}
              disabled={!items.length}
            />


            <label htmlFor="demo-number">
              Card Number
            </label>

            <input
              id="demo-number"
              name="number"
              value={card.number}
              onChange={changeCard}
              placeholder="4242 4242 4242 4242"
              inputMode="numeric"
              maxLength={19}
              required={!!email}
              disabled={!items.length}
            />


            <div className="card-input-row">

              <div>

                <label htmlFor="demo-expiry">
                  Expiration Date
                </label>

                <input
                  id="demo-expiry"
                  name="expiry"
                  value={card.expiry}
                  onChange={changeCard}
                  placeholder="MM/YY"
                  maxLength={5}
                  required={!!email}
                  disabled={!items.length}
                />

              </div>

              <div>

                <label htmlFor="demo-cvv">
                  CVV
                </label>

                <input
                  id="demo-cvv"
                  name="cvv"
                  value={card.cvv}
                  onChange={changeCard}
                  placeholder="XXX"
                  inputMode="numeric"
                  maxLength={3}
                  required={!!email}
                  disabled={!items.length}
                />

              </div>

            </div>

            <hr />


            {/* Price Summary */}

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


            {message && (
              <p
                role="alert"
                style={{ color: "#DD5471" }}
              >
                {message}
              </p>
            )}


            <button
              type="submit"
              className="checkout-button"
              disabled={
                !items.length ||
                items.some(p => !p.available)
              }
            >

              <span>${total.toFixed(2)}</span>

              <span>
                {email
                  ? "Checkout →"
                  : "Log in to Checkout →"}
              </span>

            </button>

          </form>

        </section>

      </main>

      <Footer />

    </div>
  );
}

export default Cart;