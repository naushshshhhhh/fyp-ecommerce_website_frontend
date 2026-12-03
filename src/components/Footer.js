import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  function subscribe(event) {
    event.preventDefault();
    alert('Newsletter signup is not connected yet.');
  }
  return (
    <footer className="site-footer" style={{ backgroundImage: 'linear-gradient(#0B2545AA,#0B2545AA), url("/images/footer-bg.png")' }}>
      <div className="footer-content">
        <div className="footer-brand"><img src="/images/logo-white.png" alt="LITTLE.HD" /><p>Made for the shore.</p></div>
        <div className="footer-shop"><h3>Shop</h3><Link to="/shop?category=skimboards">Skimboards</Link><Link to="/shop?category=supplies">Supplies</Link><Link to="/shop?category=apparel">Apparel</Link><Link to="/custom-board">Custom Board</Link><Link to="/contact">Contact Us</Link></div>
        <div className="footer-newsletter"><h3>Stay Updated</h3><p>Sign up for our latest news and products.</p><form onSubmit={subscribe}><input type="email" placeholder="Email address" aria-label="Newsletter email" required /><button>Subscribe</button></form></div>
      </div>
      <p className="footer-copyright">© LITTLE.HD. All rights reserved.</p>
    </footer>
  );
}
export default Footer;
