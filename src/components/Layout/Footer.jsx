import { Link } from 'react-router-dom';
import { FiFacebook, FiTwitter, FiInstagram, FiYoutube, FiMapPin, FiPhone, FiMail, FiArrowRight, FiTruck, FiRotateCcw, FiShield, FiHeadphones } from 'react-icons/fi';
import { FaStar, FaApple, FaGooglePlay } from 'react-icons/fa';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      {/* CTA Section — light outer bg, dark inner box */}
      <div className="footer-cta-outer">
        <div className="container">
          <div className="footer-cta-box">
            {/* Newsletter Left */}
            <div className="cta-newsletter">
              <div className="cta-newsletter-header">
                <div className="newsletter-icon-badge">
                  <FiMail size={22} />
                </div>
                <div>
                  <span className="newsletter-label">NEWSLETTER</span>
                  <span className="newsletter-subscribers">50,000+ subscribers</span>
                </div>
              </div>
              <h2 className="cta-title">
                Get the Freshest Updates <span className="cta-title-green">Delivered Free</span>
              </h2>
              <p className="cta-subtitle">Weekly recipes, seasonal offers & exclusive member perks.</p>

              <div className="cta-perks">
                <span className="perk-pill">🥬 Fresh Picks Weekly</span>
                <span className="perk-pill">🚚 Free Delivery Codes</span>
                <span className="perk-pill">💎 Members-Only Deals</span>
              </div>

              <form className="cta-form" onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="you@example.com" id="newsletter-email" />
                <button type="submit" id="newsletter-submit">Subscribe <FiArrowRight size={16} /></button>
              </form>
              <p className="cta-disclaimer">⚡ Unsubscribe anytime. No spam, ever.</p>
            </div>

            {/* App Right */}
            <div className="cta-app">
              <span className="app-badge">📱 MOBILE APP</span>
              <h3 className="app-title">Shop Faster on Our App</h3>
              <p className="app-subtitle">Get app-exclusive deals & 15% off your first order.</p>

              <a href="#" className="app-store-btn">
                <FaApple size={22} />
                <div>
                  <span className="store-label">DOWNLOAD ON</span>
                  <span className="store-name">App Store</span>
                </div>
              </a>
              <a href="#" className="app-store-btn">
                <FaGooglePlay size={18} />
                <div>
                  <span className="store-label">GET IT ON</span>
                  <span className="store-name">Google Play</span>
                </div>
              </a>

              <div className="app-rating">
                <div className="app-stars">
                  {[...Array(5)].map((_, i) => <FaStar key={i} size={14} color="#f59e0b" />)}
                </div>
                <span>4.9 · 100K+ downloads</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Bar */}
      <div className="footer-features">
        <div className="container features-bar">
          <div className="feature-bar-item">
            <div className="feature-bar-icon">
              <FiTruck size={22} />
            </div>
            <div>
              <strong>Free Shipping</strong>
              <span>On orders over 500 EGP</span>
            </div>
          </div>
          <div className="feature-bar-item">
            <div className="feature-bar-icon">
              <FiRotateCcw size={22} />
            </div>
            <div>
              <strong>Easy Returns</strong>
              <span>14-day return policy</span>
            </div>
          </div>
          <div className="feature-bar-item">
            <div className="feature-bar-icon">
              <FiShield size={22} />
            </div>
            <div>
              <strong>Secure Payment</strong>
              <span>100% secure checkout</span>
            </div>
          </div>
          <div className="feature-bar-item">
            <div className="feature-bar-icon">
              <FiHeadphones size={22} />
            </div>
            <div>
              <strong>24/7 Support</strong>
              <span>Contact us anytime</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="footer-main">
        <div className="container footer-grid">
          {/* Brand */}
          <div className="footer-col footer-brand-col">
            <div className="footer-logo-badge">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" fill="#0aad0a"/>
              </svg>
              <span className="footer-logo-text">FreshCart</span>
            </div>
            <p className="footer-desc">
              FreshCart is your one-stop destination for quality products. From fashion to electronics, we bring you the best brands at competitive prices with a seamless shopping experience.
            </p>
            <div className="footer-contact-list">
              <div className="footer-contact-item">
                <FiPhone size={14} />
                <span>+1 (800) 123-4567</span>
              </div>
              <div className="footer-contact-item">
                <FiMail size={14} />
                <span>support@freshcart.com</span>
              </div>
              <div className="footer-contact-item">
                <FiMapPin size={14} />
                <span>123 Commerce Street, New York, NY 10001</span>
              </div>
            </div>
            <div className="footer-socials">
              <a href="#" className="social-link" aria-label="Facebook"><FiFacebook size={16} /></a>
              <a href="#" className="social-link" aria-label="Twitter"><FiTwitter size={16} /></a>
              <a href="#" className="social-link" aria-label="Instagram"><FiInstagram size={16} /></a>
              <a href="#" className="social-link" aria-label="YouTube"><FiYoutube size={16} /></a>
            </div>
          </div>

          {/* Shop */}
          <div className="footer-col">
            <h4>Shop</h4>
            <ul>
              <li><Link to="/products">All Products</Link></li>
              <li><Link to="/categories">Categories</Link></li>
              <li><Link to="/brands">Brands</Link></li>
              <li><Link to="/categories">Electronics</Link></li>
              <li><Link to="/categories">Men's Fashion</Link></li>
              <li><Link to="/categories">Women's Fashion</Link></li>
            </ul>
          </div>

          {/* Account */}
          <div className="footer-col">
            <h4>Account</h4>
            <ul>
              <li><Link to="/">My Account</Link></li>
              <li><Link to="/">Order History</Link></li>
              <li><Link to="/wishlist">Wishlist</Link></li>
              <li><Link to="/cart">Shopping Cart</Link></li>
              <li><Link to="/login">Sign In</Link></li>
              <li><Link to="/register">Create Account</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="footer-col">
            <h4>Support</h4>
            <ul>
              <li><Link to="/">Contact Us</Link></li>
              <li><Link to="/">Help Center</Link></li>
              <li><Link to="/">Shipping Info</Link></li>
              <li><Link to="/">Returns & Refunds</Link></li>
              <li><Link to="/">Track Order</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="footer-col">
            <h4>Legal</h4>
            <ul>
              <li><Link to="/">Privacy Policy</Link></li>
              <li><Link to="/">Terms of Service</Link></li>
              <li><Link to="/">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>&copy; {new Date().getFullYear()} FreshCart. All rights reserved.</p>
          <div className="footer-payments">
            <span className="payment-icon">💳 Visa</span>
            <span className="payment-icon">💳 Mastercard</span>
            <span className="payment-icon">💳 PayPal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
