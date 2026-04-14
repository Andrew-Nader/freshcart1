import { Link } from 'react-router-dom';
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag, FiArrowRight } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import LoadingSpinner from '../components/Common/LoadingSpinner';
import './Cart.css';

export default function Cart() {
  const { cart, cartCount, updateQuantity, removeFromCart, clearCart } = useCart();

  if (!cart || cartCount === 0) {
    return (
      <div className="cart-empty">
        <FiShoppingBag size={64} />
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything to your cart yet</p>
        <Link to="/products" className="cart-empty-btn">Start Shopping <FiArrowRight size={16} /></Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container cart-content">
        <div className="cart-header">
          <h1>Shopping Cart</h1>
          <span className="cart-count-text">{cartCount} items</span>
        </div>

        <div className="cart-layout">
          {/* Cart Items */}
          <div className="cart-items">
            {cart.products?.map((item) => (
              <div className="cart-item" key={item._id} id={`cart-item-${item.product?._id}`}>
                <Link to={`/product/${item.product?._id || item.product?.id}`} className="cart-item-img">
                  <img src={item.product?.imageCover} alt={item.product?.title} />
                </Link>
                <div className="cart-item-info">
                  <Link to={`/product/${item.product?._id || item.product?.id}`} className="cart-item-title">
                    {item.product?.title}
                  </Link>
                  <span className="cart-item-category">{item.product?.category?.name}</span>
                  <span className="cart-item-price">{item.price} EGP</span>
                </div>
                <div className="cart-item-qty">
                  <button onClick={() => updateQuantity(item.product?._id || item.product?.id, item.count - 1)}>
                    <FiMinus size={14} />
                  </button>
                  <span>{item.count}</span>
                  <button onClick={() => updateQuantity(item.product?._id || item.product?.id, item.count + 1)}>
                    <FiPlus size={14} />
                  </button>
                </div>
                <span className="cart-item-subtotal">{item.price * item.count} EGP</span>
                <button
                  className="cart-item-remove"
                  onClick={() => removeFromCart(item.product?._id || item.product?.id)}
                  title="Remove"
                >
                  <FiTrash2 size={18} />
                </button>
              </div>
            ))}

            <button className="clear-cart-btn" onClick={clearCart}>
              <FiTrash2 size={16} /> Clear Cart
            </button>
          </div>

          {/* Cart Summary */}
          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal ({cartCount} items)</span>
              <span>{cart.totalCartPrice} EGP</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span className="free-shipping">Free</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row summary-total">
              <span>Total</span>
              <span>{cart.totalCartPrice} EGP</span>
            </div>
            <Link to="/checkout" className="checkout-btn" id="checkout-btn">
              Proceed to Checkout <FiArrowRight size={16} />
            </Link>
            <Link to="/products" className="continue-shopping">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
