import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Home.css';

const boards = [
  { id: 1, name: 'Midnight Wave', type: 'Designer', price: 300, image: 'midnight-wave.png' },
  { id: 2, name: 'Wavy White', type: 'Basic', price: 250, image: 'wavy-white.png' },
  { id: 3, name: 'Peach Beach', type: 'Designer', price: 300, image: 'peach-beach.png' }
];

function Home() {
  return (
    <div className="home-page">
      <Navbar />
      <section className="home-hero" style={{ backgroundImage: 'url("/images/hero-banner.png")' }}>
        <div className="hero-content"><h1>GET YOUR<br />SKIMBOARD</h1><Link to="/shop" className="pink-button">Shop Now</Link></div>
      </section>
      <section className="featured-boards">
        <h2>Featured Skimboards</h2>
        <div className="featured-products">
          {boards.map(board => (
            <Link className="featured-card" key={board.id} to={'/product/' + board.id}>
              <img src={'/images/' + board.image} alt={board.name} />
              <div className="pink-card"><span className="board-type">{board.type}</span><h3>{board.name}</h3><p>${board.price.toFixed(2)}</p></div>
            </Link>
          ))}
        </div>
      </section>
      <section className="custom-section">
        <div className="custom-banner" style={{ backgroundImage: 'url("/images/custom-banner.png")' }}>
          <div className="custom-content"><h2>USE YOUR<br />IMAGINATION</h2><div className="pink-line" /><p>Design your own skimboard.</p><Link to="/custom-board" className="pink-button">Customize Now</Link></div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
export default Home;
