import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiCreditCard, FiTruck, FiMapPin } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';
import './Checkout.css';

export default function Checkout() {
  const { cart, cartCount, checkout, cashOnDelivery } = useCart();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('online');
  const [address, setAddress] = useState({ details: '', phone: '', city: '' });
  const [loading, setLoading] = useState(false);

  if (!cart || cartCount === 0) {
    navigate('/cart');
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!address.details || !address.phone || !address.city) {
      toast.error('Please fill all address fields');
      return;
    }
    setLoading(true);
    try {
      if (paymentMethod === 'online') {
        await checkout(address);
      } else {
        const result = await cashOnDelivery(address);
        if (result) navigate('/');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page">
      <div className="container checkout-content">
        <h1 className="checkout-title">Checkout</h1>

        <div className="checkout-layout">
          {/* Form */}
          <div className="checkout-form-section">
            {/* Shipping Address */}
            <div className="checkout-card">
              <div className="checkout-card-header">
                <FiMapPin size={20} />
                <h2>Shipping Address</h2>
              </div>
              <form onSubmit={handleSubmit} id="checkout-form">
                <div className="form-group">
                  <label>Address Details*</label>
                  <textarea
                    placeholder="Enter your full delivery address"
                    value={address.details}
                    onChange={(e) => setAddress(prev => ({ ...prev, details: e.target.value }))}
                    rows={3}
                    id="checkout-address"
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>City*</label>
                    <input
                      type="text"
                      placeholder="e.g., Cairo"
                      value={address.city}
                      onChange={(e) => setAddress(prev => ({ ...prev, city: e.target.value }))}
                      id="checkout-city"
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone*</label>
                    <input
                      type="tel"
                      placeholder="+20 1xx xxx xxxx"
                      value={address.phone}
                      onChange={(e) => setAddress(prev => ({ ...prev, phone: e.target.value }))}
                      id="checkout-phone"
                    />
                  </div>
                </div>
              </form>
            </div>

            {/* Payment Method */}
            <div className="checkout-card">
              <div className="checkout-card-header">
                <FiCreditCard size={20} />
                <h2>Payment Method</h2>
              </div>
              <div className="payment-options">
                <label className={`payment-option ${paymentMethod === 'online' ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="payment"
                    value="online"
                    checked={paymentMethod === 'online'}
                    onChange={() => setPaymentMethod('online')}
                  />
                  <FiCreditCard size={20} />
                  <div>
                    <strong>Credit/Debit Card</strong>
                    <span>Secure online payment via Stripe</span>
                  </div>
                </label>
                <label className={`payment-option ${paymentMethod === 'cod' ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                  />
                  <FiTruck size={20} />
                  <div>
                    <strong>Cash on Delivery</strong>
                    <span>Pay when you receive the order</span>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="checkout-summary">
            <h3>Order Summary</h3>
            <div className="checkout-items">
              {cart.products?.map(item => (
                <div key={item._id} className="checkout-item">
                  <img src={item.product?.imageCover} alt={item.product?.title} />
                  <div>
                    <p className="checkout-item-title">{item.product?.title?.substring(0, 30)}...</p>
                    <span>Qty: {item.count} × {item.price} EGP</span>
                  </div>
                  <span className="checkout-item-total">{item.count * item.price} EGP</span>
                </div>
              ))}
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row">
              <span>Subtotal</span>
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
            <button
              className="place-order-btn"
              onClick={handleSubmit}
              disabled={loading}
              id="place-order-btn"
            >
              {loading ? 'Processing...' : paymentMethod === 'online' ? 'Pay Now' : 'Place Order'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
