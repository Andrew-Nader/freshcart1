import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiTrash2, FiShoppingBag } from 'react-icons/fi';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import LoadingSpinner from '../components/Common/LoadingSpinner';
import './Wishlist.css';

export default function Wishlist() {
  const { wishlistItems, loading, removeFromWishlist, getWishlist } = useWishlist();
  const { addToCart } = useCart();

  useEffect(() => {
    getWishlist();
  }, [getWishlist]);

  const handleMoveToCart = async (productId) => {
    const added = await addToCart(productId);
    if (added) await removeFromWishlist(productId);
  };

  if (loading) return <LoadingSpinner text="Loading wishlist..." />;

  if (!wishlistItems || wishlistItems.length === 0) {
    return (
      <div className="wishlist-empty">
        <FiHeart size={64} />
        <h2>Your wishlist is empty</h2>
        <p>Browse our products and add items you love</p>
        <Link to="/products" className="wishlist-empty-btn">Browse Products</Link>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <div className="container wishlist-content">
        <h1 className="wishlist-title">
          <FiHeart size={28} /> My Wishlist
          <span className="wishlist-count">{wishlistItems.length} items</span>
        </h1>

        <div className="wishlist-list">
          {wishlistItems.map(item => (
            <div key={item._id || item.id} className="wishlist-item" id={`wishlist-${item._id || item.id}`}>
              <Link to={`/product/${item._id || item.id}`} className="wishlist-item-img">
                <img src={item.imageCover} alt={item.title} />
              </Link>
              <div className="wishlist-item-info">
                <Link to={`/product/${item._id || item.id}`} className="wishlist-item-title">{item.title}</Link>
                <span className="wishlist-item-cat">{item.category?.name}</span>
                <span className="wishlist-item-price">{item.priceAfterDiscount || item.price} EGP</span>
              </div>
              <div className="wishlist-item-actions">
                <button
                  className="move-to-cart-btn"
                  onClick={() => handleMoveToCart(item._id || item.id)}
                >
                  <FiShoppingBag size={16} /> Move to Cart
                </button>
                <button
                  className="remove-wishlist-btn"
                  onClick={() => removeFromWishlist(item._id || item.id)}
                >
                  <FiTrash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
