import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer
      className="site-footer"
      style={{
        backgroundImage: 'url("/images/footer-bg.png")'
      }}
    >

      <div className="footer-content">

        {/* Logo */}

        <div className="footer-brand">
          <img
            src="/images/logo-white.png"
            alt="LITTLE.HD"
          />

          <p>PREMIUM SKIMBOARDS</p>
        </div>


        {/* Shop Links */}

        <div className="footer-shop">
          <h4>SHOP</h4>

          <Link to="/shop">All Boards</Link>
          <Link to="/shop?category=supplies">Supply</Link>
          <Link to="/shop?category=apparel">Apparel</Link>
        </div>


        {/* Newsletter */}

        <div className="footer-newsletter">

          <h4>STAY IN THE WAVES</h4>

          <p>
            Get updates, news and deals by following
            us on social media.
          </p>

          <form
            className="newsletter-form"
            onSubmit={(event) => {
              event.preventDefault();
              alert("Newsletter is not connected yet.");
            }}
          >
            <input
              type="email"
              placeholder="Enter your email"
              aria-label="Email address"
              required
            />

            <button type="submit" aria-label="Subscribe">
              ➤
            </button>
          </form>

        </div>

      </div>

      <div className="footer-bottom">
        © 2026 LITTLE.HD. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;