import { Link } from 'react-router-dom';
import { FiHeart, FiRefreshCw, FiEye } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import StarRating from '../Common/StarRating';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const { addToCart, loading: cartLoading } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const {
    _id, id, title, price, priceAfterDiscount, imageCover,
    category, ratingsAverage, ratingsQuantity
  } = product;

  const productId = _id || id;
  const wishlisted = isWishlisted(productId);
  const discount = priceAfterDiscount
    ? Math.round(((price - priceAfterDiscount) / price) * 100)
    : 0;

  return (
    <div className="product-card fade-in" id={`product-${productId}`}>
      {/* Image Section */}
      <div className="product-card-img-wrapper">
        <Link to={`/product/${productId}`}>
          <img src={imageCover} alt={title} className="product-card-img" loading="lazy" />
        </Link>

        {discount > 0 && (
          <span className="product-badge discount-badge">-{discount}%</span>
        )}

        {/* Action Buttons */}
        <div className="product-actions">
          <button
            className={`action-btn wishlist-btn ${wishlisted ? 'active' : ''}`}
            onClick={() => toggleWishlist(productId)}
            title={wishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
            id={`wishlist-btn-${productId}`}
          >
            {wishlisted ? <FaHeart size={16} /> : <FiHeart size={16} />}
          </button>
          <button className="action-btn" title="Compare">
            <FiRefreshCw size={16} />
          </button>
          <Link to={`/product/${productId}`} className="action-btn" title="Quick View">
            <FiEye size={16} />
          </Link>
        </div>
      </div>

      {/* Info Section */}
      <div className="product-card-info">
        <span className="product-category">{category?.name}</span>
        <Link to={`/product/${productId}`} className="product-title">
          {title?.length > 40 ? title.substring(0, 40) + '...' : title}
        </Link>

        <StarRating rating={ratingsAverage} count={ratingsQuantity} />

        <div className="product-price-row">
          <div className="product-prices">
            {priceAfterDiscount ? (
              <>
                <span className="price-current">{priceAfterDiscount} EGP</span>
                <span className="price-original">{price} EGP</span>
              </>
            ) : (
              <span className="price-current">{price} EGP</span>
            )}
          </div>
          <button
            className="add-to-cart-btn"
            onClick={() => addToCart(productId)}
            disabled={cartLoading}
            id={`add-cart-${productId}`}
            title="Add to Cart"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
