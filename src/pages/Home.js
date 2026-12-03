import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">

      <Navbar />

      {/* Hero Banner */}

      <section
        className="home-hero"
        style={{
          backgroundImage: 'url("/images/hero-banner.png")'
        }}
      >
        <div className="hero-content">
          <h1>
            GET YOUR
            <br />
            SKIMBOARD
          </h1>

          <Link to="/shop" className="pink-button">
            Shop Now &nbsp; →
          </Link>
        </div>
      </section>


      {/* Featured Boards */}

      <section className="featured-boards">

        <h2>Featured Boards</h2>

        <div className="featured-products">

          <Link to="/product/1" className="featured-card">
            <img
              src="/images/midnight-wave.png"
              alt="Midnight Wave"
            />

            <h3>Midnight Wave</h3>
            <p>$300</p>
            <span className="board-type">Designer</span>
          </Link>


          <Link to="/product/2" className="featured-card pink-card">
            <img
              src="/images/wavy-white.png"
              alt="Wavy White"
            />

            <h3>Wavy White</h3>
            <p>$250</p>
            <span className="board-type">Basic</span>
          </Link>


          <Link to="/product/3" className="featured-card">
            <img
              src="/images/peach-beach.png"
              alt="Peach Beach"
            />

            <h3>Peach Beach</h3>
            <p>$300</p>
            <span className="board-type">Designer</span>
          </Link>

        </div>
      </section>


      {/* Custom Board Banner */}

      <section className="custom-section">

        <div
          className="custom-banner"
          style={{
            backgroundImage: 'url("/images/custom-banner.png")'
          }}
        >
          <div className="custom-content">

            <p>CUSTOM BOARD</p>

            <div className="pink-line"></div>

            <h2>
              USE YOUR
              <br />
              IMAGINATION
            </h2>

            <Link to="/custom-board" className="pink-button">
              Get your Custom Board &nbsp; →
            </Link>

          </div>
        </div>

      </section>

      <Footer />

    </div>
  );
}

export default Home;