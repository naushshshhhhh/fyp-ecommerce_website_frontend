import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Shop.css";

function Shop() {

  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get("category") || "all";

  const [price, setPrice] = useState(1000);
  const [search, setSearch] = useState("");

  function changeCategory(value) {
    setSearchParams(
      value === "all" ? {} : { category: value }
    );
  }

  function resetFilters() {
    changeCategory("all");
    setPrice(1000);
    setSearch("");
  }

  return (
    <div className="shop-page">

      <Navbar />

      {/* Shop Banner */}

      <section
        className="shop-banner"
        style={{
          backgroundImage: 'url("/images/shop-banner.png")'
        }}
      >
        <h1>SHOP</h1>

        <p>
          EXPLORE OUR BOARDS, SUPPLIES & APPAREL
        </p>
      </section>


      {/* Main Shop Section */}

      <div className="shop-container">

        {/* Filter Sidebar */}

        <aside className="shop-filters">

          <h2>Filters</h2>

          <h3>Category</h3>

          <label>
            <input
              type="radio"
              name="category"
              checked={category === "all"}
              onChange={() => changeCategory("all")}
            />
            All Products
          </label>

          <label>
            <input
              type="radio"
              name="category"
              checked={category === "skimboards"}
              onChange={() => changeCategory("skimboards")}
            />
            Skimboards
          </label>

          <label>
            <input
              type="radio"
              name="category"
              checked={category === "supplies"}
              onChange={() => changeCategory("supplies")}
            />
            Supplies
          </label>

          <label>
            <input
              type="radio"
              name="category"
              checked={category === "apparel"}
              onChange={() => changeCategory("apparel")}
            />
            Apparel
          </label>

          <hr />


          {/* Price Slider */}

          <h3>Price</h3>

          <input
            className="price-slider"
            type="range"
            min="0"
            max="1000"
            step="10"
            value={price}
            aria-label="Maximum price"
            onChange={(event) => {
              setPrice(Number(event.target.value));
            }}
          />

          <div className="price-values">
            <span>$0</span>
            <span>${price}</span>
          </div>

          <button
            className="reset-filters"
            onClick={resetFilters}
          >
            Reset Filters
          </button>

        </aside>


        {/* Product Section */}

        <main className="shop-products">

          <div className="shop-search">

            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="10" cy="10" r="7" />
              <path d="M15 15l6 6" />
            </svg>

            <input
              type="text"
              placeholder="Search products..."
              aria-label="Search products"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
              }}
            />

          </div>

          <div className="shop-product-heading">

            <h2>
              {category === "all" && "All Products"}
              {category === "skimboards" && "Skimboards"}
              {category === "supplies" && "Supplies"}
              {category === "apparel" && "Apparel"}
            </h2>

            <span>0 Products</span>

          </div>


          {/* Empty Product List */}

          <div className="no-products">

            <h3>No products found</h3>

            <p>Products will be available soon.</p>

          </div>

        </main>

      </div>

      <Footer />

    </div>
  );
}

export default Shop;