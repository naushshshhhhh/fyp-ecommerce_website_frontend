import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getProducts } from '../services/productStorage';
import './ProductDetails.css';
import { addItem } from '../services/checkoutStorage';

// Keep the original featured homepage boards for the UI demo.
const featured = {
  1: { name: 'Midnight Wave', price: 300, type: 'Designer', images: ['/images/midnight-wave.png'], description: 'A sleek black skimboard featuring flowing white wave graphics and a modern finish.' },
  2: { name: 'Wavy White', price: 250, type: 'Basic', images: ['/images/wavy-white.png'], description: 'A clean and minimalist white skimboard designed for a timeless beach look.' },
  3: { name: 'Peach Beach', price: 300, type: 'Designer', images: ['/images/peach-beach.png', '/images/peach-angle.png', '/images/peach-side.png'], description: 'Inspired by the beauty of the shoreline, the Peach Beach skimboard features a stunning blend of deep turquoise waters, white sea foam and golden sand.' }
};

function ProductDetails() {
  const { id } = useParams();
  const savedProducts = getProducts();
  const savedProduct = savedProducts.find(item => item.id === id) || savedProducts.find(item => featured[id] && item.name.toLowerCase() === featured[id].name.toLowerCase());
  const product = savedProduct ? (savedProduct.status === 'Active' ? savedProduct : null) : featured[id];

  if (!product) return (
    <div className="product-page">
      <Navbar />
      <main className="product-container">
        <h1>Product not found</h1>
        <Link to="/shop">Back to Shop</Link>
      </main>
      <Footer />
    </div>
  );
  return <ProductContent key={id} product={product} productId={savedProduct?.id} routeId={id} isFeatured={!savedProduct} />;
}

function ProductContent({ product, productId, routeId, isFeatured }) {
  const navigate = useNavigate();
  const [mainImage, setMainImage] = useState(product.images[0]);
  const [quantity, setQuantity] = useState(1);
  const [tab, setTab] = useState('Reviews');
  const [showReview, setShowReview] = useState(false);
  const [reviews, setReviews] = useState(isFeatured && product.name === 'Peach Beach' ? [
    { name: 'Ethan L.', rating: 5, date: '22 November 2026', comment: 'The Peach Beach design looks even better in person! The board is easy to control and glides smoothly across the water.' },
    { name: 'Sarah T.', rating: 4, date: '25 November 2026', comment: 'Love the ocean-inspired design and glossy finish. Overall, a great skimboard!' }
  ] : []);
  const average = reviews.length ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0;
  const outOfStock = product.stock === 0;

  function addReview(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const review = { name: 'Guest', rating: Number(form.elements.rating.value), date: new Date().toLocaleDateString('en-SG'), comment: form.elements.comment.value };
    setReviews(old => [...old, review]);
    setShowReview(false);
  }
  function addToCart(buyNow = false) {
    try {
      addItem({ id: productId || `featured-${routeId}`, productId: productId || null, name: product.name, price: product.price, category: product.category || 'Skimboards', image: product.images[0], qty: quantity });
      if (buyNow) navigate('/cart');
      else alert('Added to cart!');
    } catch (error) {
      alert(error.message);
    }
  }
  function stars(rating) {
    return '★'.repeat(Math.round(rating)) + '☆'.repeat(5 - Math.round(rating));
  }

  return (
    <div className="product-page">
      <Navbar />
      <main className="product-container">
        <Link to="/shop" className="product-back">← Back to Shop</Link>
        <div className="product-top">
          <section className="product-gallery">
            <div className="product-thumbnails">
              {product.images.map((image, i) => <button key={i} className={mainImage === image ? 'thumbnail-selected' : ''} onClick={() => setMainImage(image)}>
                <img src={image} alt={`Product view ${i + 1}`} />
              </button>)}
            </div>
            <div className="product-main-image">
              <img src={mainImage} alt={product.name} />
            </div>
          </section>
          <section className="product-info">
            <span className="product-type">{product.type || product.category}</span>
            <h1>{product.name}</h1>
            <h2 className="product-price">${product.price.toFixed(2)}</h2>
            <div className="product-rating">
              <span className="rating-stars">{stars(average)}</span>
              <span>({reviews.length} Reviews)</span>
            </div>
            <p className="product-description">{product.description}</p>
            <hr />
            {!isFeatured && <p style={{ marginBottom: 20 }}>{outOfStock ? 'Out of stock' : `${product.stock} in stock`}</p>}
            <div className="product-quantity">
              <strong>Quantity:</strong>
              <div className="quantity-control">
                <button disabled={quantity === 1 || outOfStock} onClick={() => setQuantity(quantity - 1)}>−</button>
                <span>{outOfStock ? 0 : quantity}</span>
                <button disabled={outOfStock || (!isFeatured && quantity >= product.stock)} onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
            </div>
            <div className="product-buttons">
              <button className="product-add-cart" disabled={outOfStock} onClick={() => addToCart()}>Add to Cart</button>
              <button className="product-buy" disabled={outOfStock} onClick={() => addToCart(true)}>Buy Now</button>
            </div>
          </section>
        </div>
        <div className="product-tabs">
          {['Description', 'Specifications', 'Reviews'].map(item => <button key={item} className={tab === item ? 'product-tab-active' : ''} onClick={() => setTab(item)}>{item}{item === 'Reviews' && ` (${reviews.length})`}</button>)}
        </div>
        {tab === 'Description' && <div className="product-tab-content">
          <h2>Product Description</h2>
          <p>{product.description}</p>
        </div>}
        {tab === 'Specifications' && <div className="product-tab-content">
          <h2>Specifications</h2>
          <div className="product-specifications">
            <div>
              <strong>Category</strong>
              <span>{product.category || 'Skimboard'}</span>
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
        </div>}
        {tab === 'Reviews' && <div className="product-tab-content">
          <div className="review-overview">
            <div className="review-average">
              <h1>{average.toFixed(1)}</h1>
              <div className="rating-stars">{stars(average)}</div>
              <p>Based on {reviews.length} reviews</p>
            </div>
            <div className="review-bars">{[5, 4, 3, 2, 1].map(rating => {
              const percentage = reviews.length ? reviews.filter(r => r.rating === rating).length / reviews.length * 100 : 0;
              return <div className="review-bar-row" key={rating}>
                <span>{rating} ★</span>
                <div className="review-bar">
                  <div className="review-bar-fill" style={{ width: `${percentage}%` }} />
                </div>
              </div>;
            })}</div>
            <button className="write-review" onClick={() => setShowReview(!showReview)}>{showReview ? 'Cancel' : 'Write a Review'}</button>
          </div>
          {showReview && <form className="review-form" onSubmit={addReview}>
            <label>Rating</label>
            <select name="rating">{[5, 4, 3, 2, 1].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Star' : 'Stars'}</option>)}</select>
            <textarea name="comment" placeholder="Write your review..." rows="4" required />
            <button type="submit">Submit Review</button>
          </form>}
          {!reviews.length && <p>No reviews yet.</p>}
          {reviews.map((review, i) => <div className="customer-review" key={i}>
            <div className="review-customer">
              <div className="review-avatar">{review.name.charAt(0)}</div>
              <div>
                <strong>{review.name}</strong>
                <p>{review.date}</p>
              </div>
            </div>
            <div className="review-comment">
              <div className="rating-stars">{stars(review.rating)}</div>
              <p>{review.comment}</p>
            </div>
          </div>)}
        </div>}
      </main>
      <Footer />
    </div>
  );
}
export default ProductDetails;
