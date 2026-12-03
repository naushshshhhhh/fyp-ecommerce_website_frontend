import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./ProductDetails.css";

// Temporary Product Data

const products = {
  1: {
    name: "Midnight Wave",
    price: 300,
    type: "Designer",
    images: ["midnight-wave.png"],
    description:
      "A sleek black skimboard featuring flowing white wave graphics and a modern finish."
  },

  2: {
    name: "Wavy White",
    price: 250,
    type: "Basic",
    images: ["wavy-white.png"],
    description:
      "A clean and minimalist white skimboard designed for a timeless beach look."
  },

  3: {
    name: "Peach Beach",
    price: 300,
    type: "Designer",
    images: [
      "peach-beach.png",
      "peach-angle.png",
      "peach-side.png"
    ],
    description:
      "Inspired by the beauty of the shoreline, the Peach Beach skimboard features a stunning blend of deep turquoise waters, white sea foam and golden sand. Its sleek shape and glossy finish make it the perfect companion for your next beach adventure."
  }
};


function ProductDetails() {

  const { id } = useParams();
  const product = products[id];

  if (!product) {
    return (
      <div className="product-page">

        <Navbar />

        <div style={{ padding: "150px 5%" }}>
          <h1>Product not found</h1>
          <Link to="/shop">Back to Shop</Link>
        </div>

        <Footer />

      </div>
    );
  }

  return (
    <ProductContent key={id} product={product} />
  );
}


function ProductContent({ product }) {

  const [mainImage, setMainImage] = useState(
    product.images[0]
  );

  const [size, setSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [tab, setTab] = useState("Reviews");
  const [showReview, setShowReview] = useState(false);


  // Temporary Customer Reviews

  const [reviews, setReviews] = useState(
    product.name === "Peach Beach"
      ? [
          {
            name: "Ethan L.",
            rating: 5,
            date: "22 November 2026",
            comment:
              "The Peach Beach design looks even better in person! The board is easy to control and glides smoothly across the water."
          },
          {
            name: "Sarah T.",
            rating: 4,
            date: "25 November 2026",
            comment:
              "Love the ocean-inspired design and glossy finish. Overall, a great skimboard!"
          }
        ]
      : []
  );


  // Calculate Average Rating

  const average = reviews.length > 0
    ? reviews.reduce(
        (total, review) => total + review.rating, 0
      ) / reviews.length
    : 0;


  // Add Review

  function addReview(event) {

    event.preventDefault();

    const newReview = {
      name: "Guest",
      rating: Number(event.target.rating.value),
      date: new Date().toLocaleDateString("en-SG"),
      comment: event.target.comment.value
    };

    setReviews([...reviews, newReview]);
    setShowReview(false);
  }


  // Temporary Add to Cart

  function addToCart() {
    alert("Shopping Cart is not connected yet.");
  }


  return (
    <div className="product-page">

      <Navbar />

      <main className="product-container">

        <Link to="/shop" className="product-back">
          ← Back to Shop
        </Link>

        <div className="product-top">

          {/* Product Images */}

          <section className="product-gallery">

            {/* Small Images */}

            <div className="product-thumbnails">

              {product.images.map((image) => (

                <button
                  key={image}
                  className={
                    mainImage === image
                      ? "thumbnail-selected"
                      : ""
                  }
                  onClick={() => setMainImage(image)}
                >

                  <img
                    src={`/images/${image}`}
                    alt="Product view"
                  />

                </button>

              ))}

            </div>


            {/* Main Image */}

            <div className="product-main-image">

              <img
                src={`/images/${mainImage}`}
                alt={product.name}
              />

            </div>

          </section>


          {/* Product Information */}

          <section className="product-info">

            <span className="product-type">
              {product.type}
            </span>

            <h1>{product.name}</h1>

            <h2 className="product-price">
              ${product.price.toFixed(2)}
            </h2>


            {/* Product Rating */}

            <div className="product-rating">

              <span className="rating-stars">
                {"★".repeat(Math.round(average))}
                {"☆".repeat(5 - Math.round(average))}
              </span>

              <span>
                ({reviews.length} Reviews)
              </span>

            </div>


            {/* Product Description */}

            <p className="product-description">
              {product.description}
            </p>

            <hr />


            {/* Size Selection */}

            <div className="product-size">

              <strong>Size:</strong>

              {["S", "M", "L"].map((item) => (

                <button
                  key={item}
                  className={
                    size === item
                      ? "size-selected"
                      : ""
                  }
                  onClick={() => setSize(item)}
                >
                  {item}
                </button>

              ))}

            </div>


            {/* Quantity Selection */}

            <div className="product-quantity">

              <strong>Quantity:</strong>

              <div className="quantity-control">

                <button
                  disabled={quantity === 1}
                  onClick={() =>
                    setQuantity(quantity - 1)
                  }
                >
                  −
                </button>

                <span>{quantity}</span>

                <button
                  onClick={() =>
                    setQuantity(quantity + 1)
                  }
                >
                  +
                </button>

              </div>

            </div>


            {/* Shopping Buttons */}

            <div className="product-buttons">

              <button
                className="product-add-cart"
                onClick={addToCart}
              >
                Add to Cart
              </button>

              <button
                className="product-buy"
                onClick={addToCart}
              >
                Buy Now
              </button>

            </div>

          </section>

        </div>


        {/* Information Tabs */}

        <div className="product-tabs">

          {["Description", "Specifications", "Reviews"].map(
            (item) => (

              <button
                key={item}
                className={
                  tab === item
                    ? "product-tab-active"
                    : ""
                }
                onClick={() => setTab(item)}
              >

                {item}

                {item === "Reviews" &&
                  ` (${reviews.length})`
                }

              </button>

            )
          )}

        </div>


        {/* Description Tab */}

        {tab === "Description" && (

          <div className="product-tab-content">

            <h2>Product Description</h2>

            <p>{product.description}</p>

          </div>

        )}


        {/* Specifications Tab */}

        {tab === "Specifications" && (

          <div className="product-tab-content">

            <h2>Specifications</h2>

            <div className="product-specifications">

              <div>
                <strong>Category</strong>
                <span>Skimboard</span>
              </div>

              <div>
                <strong>Available Sizes</strong>
                <span>S, M, L</span>
              </div>

              <div>
                <strong>Brand</strong>
                <span>LITTLE.HD</span>
              </div>

              <div>
                <strong>Design</strong>
                <span>{product.name}</span>
              </div>

            </div>

          </div>

        )}


        {/* Reviews Tab */}

        {tab === "Reviews" && (

          <div className="product-tab-content">

            <div className="review-overview">


              {/* Average Rating */}

              <div className="review-average">

                <h1>{average.toFixed(1)}</h1>

                <div className="rating-stars">
                  {"★".repeat(Math.round(average))}
                  {"☆".repeat(5 - Math.round(average))}
                </div>

                <p>
                  Based on {reviews.length} reviews
                </p>

              </div>


              {/* Rating Bars */}

              <div className="review-bars">

                {[5, 4, 3, 2, 1].map((rating) => {

                  const count = reviews.filter(
                    (review) => review.rating === rating
                  ).length;

                  const percentage = reviews.length > 0
                    ? count / reviews.length * 100
                    : 0;

                  return (

                    <div
                      className="review-bar-row"
                      key={rating}
                    >

                      <span>{rating} ★</span>

                      <div className="review-bar">

                        <div
                          className="review-bar-fill"
                          style={{
                            width: `${percentage}%`
                          }}
                        />

                      </div>

                    </div>

                  );

                })}

              </div>


              {/* Write Review Button */}

              <button
                className="write-review"
                onClick={() =>
                  setShowReview(!showReview)
                }
              >
                {showReview
                  ? "Cancel"
                  : "Write a Review"
                }
              </button>

            </div>


            {/* Review Form */}

            {showReview && (

              <form
                className="review-form"
                onSubmit={addReview}
              >

                <label>Rating</label>

                <select name="rating">

                  <option value="5">5 Stars</option>
                  <option value="4">4 Stars</option>
                  <option value="3">3 Stars</option>
                  <option value="2">2 Stars</option>
                  <option value="1">1 Star</option>

                </select>

                <textarea
                  name="comment"
                  placeholder="Write your review..."
                  rows="4"
                  required
                />

                <button type="submit">
                  Submit Review
                </button>

              </form>

            )}


            {/* Customer Reviews */}

            {reviews.length === 0 && (
              <p>No reviews yet.</p>
            )}

            {reviews.map((review, index) => (

              <div
                className="customer-review"
                key={index}
              >

                <div className="review-customer">

                  <div className="review-avatar">
                    {review.name.charAt(0)}
                  </div>

                  <div>

                    <strong>{review.name}</strong>

                    <p>{review.date}</p>

                  </div>

                </div>

                <div className="review-comment">

                  <div className="rating-stars">

                    {"★".repeat(review.rating)}
                    {"☆".repeat(5 - review.rating)}

                  </div>

                  <p>{review.comment}</p>

                </div>

              </div>

            ))}

          </div>

        )}

      </main>

      <Footer />

    </div>
  );
}

export default ProductDetails;