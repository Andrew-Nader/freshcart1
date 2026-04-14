import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { FiHeart, FiShare2, FiTruck, FiRotateCcw, FiShield, FiMinus, FiPlus, FiShoppingCart, FiZap, FiCheckCircle, FiHome } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import StarRating from '../components/Common/StarRating';
import LoadingSpinner from '../components/Common/LoadingSpinner';
import ProductCard from '../components/UI/ProductCard';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import './ProductDetails.css';

const API_BASE = 'https://ecommerce.routemisr.com/api/v1';

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('details');

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setQuantity(1);
      setSelectedImage(0);
      try {
        const { data } = await axios.get(`${API_BASE}/products/${id}`);
        setProduct(data.data);
        // Fetch related products
        if (data.data?.category?._id) {
          const related = await axios.get(`${API_BASE}/products?category=${data.data.category._id}&limit=5`);
          setRelatedProducts((related.data.data || []).filter(p => (p._id || p.id) !== id));
        }
      } catch {
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) return <LoadingSpinner text="Loading product..." />;
  if (!product) return <div className="container" style={{ padding: '80px 20px', textAlign: 'center' }}>Product not found</div>;

  const images = [product.imageCover, ...(product.images || [])];
  const wishlisted = isWishlisted(product._id || product.id);
  const totalPrice = (product.priceAfterDiscount || product.price) * quantity;

  const handleAddToCart = async () => {
    for (let i = 0; i < quantity; i++) {
      await addToCart(product._id || product.id);
    }
  };

  return (
    <div className="product-details-page">
      {/* Breadcrumb */}
      <div className="container pd-breadcrumb">
        <Link to="/"><FiHome size={14} /> Home</Link>
        <span>&gt;</span>
        <Link to="/categories">{product.category?.name}</Link>
        <span>&gt;</span>
        <Link to="/categories">{product.subcategory?.[0]?.name}</Link>
        <span>&gt;</span>
        <span className="current">{product.title?.substring(0, 30)}{product.title?.length > 30 ? '...' : ''}</span>
      </div>

      {/* Product Main */}
      <div className="container pd-main">
        {/* Image Gallery */}
        <div className="pd-gallery">
          <div className="pd-main-image">
            <img src={images[selectedImage]} alt={product.title} />
          </div>
          <div className="pd-thumbnails">
            {images.slice(0, 5).map((img, i) => (
              <button
                key={i}
                className={`pd-thumb ${i === selectedImage ? 'active' : ''}`}
                onClick={() => setSelectedImage(i)}
              >
                <img src={img} alt={`${product.title} ${i + 1}`} />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="pd-info">
          {/* Category & Brand Badges */}
          <div className="pd-badges">
            <span className="pd-badge pd-badge-green">{product.category?.name}</span>
            <span className="pd-badge pd-badge-gray">{product.brand?.name}</span>
          </div>

          <h1 className="pd-title">{product.title}</h1>

          <StarRating rating={product.ratingsAverage} count={product.ratingsQuantity} size={18} />

          <div className="pd-price">
            <span className="pd-price-current">
              {product.priceAfterDiscount || product.price} EGP
            </span>
            {product.priceAfterDiscount && (
              <span className="pd-price-original">{product.price} EGP</span>
            )}
          </div>

          <div className="pd-stock">
            <span className="stock-dot"></span>
            In Stock
          </div>

          <p className="pd-description">{product.description}</p>

          {/* Quantity */}
          <div className="pd-quantity-section">
            <label className="pd-label">Quantity</label>
            <div className="pd-quantity-row">
              <div className="pd-quantity">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} id="qty-minus"><FiMinus size={16} /></button>
                <span className="qty-value">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} id="qty-plus"><FiPlus size={16} /></button>
              </div>
              <span className="pd-available">{product.quantity} available</span>
            </div>
          </div>

          {/* Total Price */}
          <div className="pd-total">
            <span>Total Price:</span>
            <span className="pd-total-value">{totalPrice.toFixed(2)} EGP</span>
          </div>

          {/* Action Buttons */}
          <div className="pd-actions">
            <button className="pd-btn pd-btn-cart" onClick={handleAddToCart} id="add-to-cart-btn">
              <FiShoppingCart size={18} /> Add to Cart
            </button>
            <Link to="/checkout" className="pd-btn pd-btn-buy" id="buy-now-btn">
              <FiZap size={18} /> Buy Now
            </Link>
          </div>

          {/* Wishlist + Share */}
          <div className="pd-secondary-actions">
            <button
              className={`pd-wishlist-btn ${wishlisted ? 'active' : ''}`}
              onClick={() => toggleWishlist(product._id || product.id)}
              id="wishlist-toggle"
            >
              {wishlisted ? <FaHeart size={16} /> : <FiHeart size={16} />}
              {wishlisted ? 'In Wishlist' : 'Add to Wishlist'}
            </button>
            <button className="pd-share-btn" id="share-btn">
              <FiShare2 size={16} />
            </button>
          </div>

          {/* Delivery Info */}
          <div className="pd-delivery-info">
            <div className="delivery-item">
              <FiTruck size={20} className="delivery-icon" />
              <div>
                <strong>Free Delivery</strong>
                <span>Orders over 550</span>
              </div>
            </div>
            <div className="delivery-item">
              <FiRotateCcw size={20} className="delivery-icon" />
              <div>
                <strong>30 Days Return</strong>
                <span>Money back</span>
              </div>
            </div>
            <div className="delivery-item">
              <FiShield size={20} className="delivery-icon" />
              <div>
                <strong>Secure Payment</strong>
                <span>100% Protected</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="container pd-tabs-section">
        <div className="pd-tabs">
          <button
            className={`pd-tab ${activeTab === 'details' ? 'active' : ''}`}
            onClick={() => setActiveTab('details')}
          >
            <FiHome size={16} /> Product Details
          </button>
          <button
            className={`pd-tab ${activeTab === 'reviews' ? 'active' : ''}`}
            onClick={() => setActiveTab('reviews')}
          >
            ⭐ Reviews ({product.ratingsQuantity})
          </button>
          <button
            className={`pd-tab ${activeTab === 'shipping' ? 'active' : ''}`}
            onClick={() => setActiveTab('shipping')}
          >
            <FiTruck size={16} /> Shipping & Returns
          </button>
        </div>

        <div className="pd-tab-content">
          {activeTab === 'details' && (
            <div className="tab-details">
              <h3>About this Product</h3>
              <p>{product.description}</p>
              <div className="tab-info-grid">
                <div className="tab-info-card">
                  <h4>Product Information</h4>
                  <table>
                    <tbody>
                      <tr><td>Category</td><td><strong>{product.category?.name}</strong></td></tr>
                      <tr><td>Subcategory</td><td><strong>{product.subcategory?.[0]?.name}</strong></td></tr>
                      <tr><td>Brand</td><td><strong>{product.brand?.name}</strong></td></tr>
                      <tr><td>Items Sold</td><td><strong>{product.sold}+ sold</strong></td></tr>
                    </tbody>
                  </table>
                </div>
                <div className="tab-info-card">
                  <h4>Key Features</h4>
                  <ul className="feature-list">
                    <li><FiCheckCircle size={16} color="#0aad0a" /> Premium Quality Product</li>
                    <li><FiCheckCircle size={16} color="#0aad0a" /> 100% Authentic Guarantee</li>
                    <li><FiCheckCircle size={16} color="#0aad0a" /> Fast & Secure Packaging</li>
                    <li><FiCheckCircle size={16} color="#0aad0a" /> Quality Tested</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
          {activeTab === 'reviews' && (
            <div className="tab-reviews">
              <div className="reviews-summary">
                <div className="rating-big">
                  <span className="rating-number">{product.ratingsAverage}</span>
                  <StarRating rating={product.ratingsAverage} count={product.ratingsQuantity} size={20} />
                  <span className="rating-text">Based on {product.ratingsQuantity} reviews</span>
                </div>
              </div>
            </div>
          )}
          {activeTab === 'shipping' && (
            <div className="tab-shipping">
              <h3>Shipping Information</h3>
              <p>Free shipping on orders over 550 EGP. Standard delivery takes 3-5 business days.</p>
              <h3 style={{ marginTop: '20px' }}>Return Policy</h3>
              <p>30-day return policy. Items must be in original condition with tags attached.</p>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="container pd-related">
          <h2 className="section-title" style={{ marginBottom: '24px' }}>
            <span className="title-accent"></span>
            Related <span className="text-primary">Products</span>
          </h2>
          <div className="products-grid">
            {relatedProducts.slice(0, 5).map(p => (
              <ProductCard key={p._id || p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
