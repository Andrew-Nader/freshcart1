import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FiSearch, FiHeart, FiShoppingCart, FiUser, FiMenu, FiX, FiChevronDown, FiPhone, FiMail, FiTruck, FiGift, FiHeadphones } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import axios from 'axios';
import './Navbar.css';

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const { cartCount } = useCart();
  const { wishlistIds } = useWishlist();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    axios.get('https://ecommerce.routemisr.com/api/v1/categories')
      .then(res => setCategories(res.data.data || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setCategoriesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className={`navbar-wrapper ${scrolled ? 'scrolled' : ''}`}>
      {/* Top Bar */}
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="top-bar-left">
            <span className="top-bar-item">
              <FiTruck size={14} />
              Free Shipping on Orders 500 EGP
            </span>
            <span className="top-bar-item">
              <FiGift size={14} />
              New Arrivals Daily
            </span>
          </div>
          <div className="top-bar-right">
            <span className="top-bar-item">
              <FiPhone size={14} />
              +1 (800) 123-4567
            </span>
            <span className="top-bar-item">
              <FiMail size={14} />
              support@freshcart.com
            </span>
            <span className="top-bar-divider"></span>
            {isAuthenticated ? (
              <button className="top-bar-link" onClick={handleLogout}>Sign Out</button>
            ) : (
              <>
                <Link to="/login" className="top-bar-link"><FiUser size={14} /> Sign In</Link>
                <Link to="/register" className="top-bar-link"><FiUser size={14} /> Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="main-navbar">
        <div className="container navbar-inner">
          {/* Logo */}
          <Link to="/" className="navbar-logo" id="navbar-logo">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" fill="#0aad0a"/>
            </svg>
            <span className="logo-text"><span className="logo-fresh">Fresh</span>Cart</span>
          </Link>

          {/* Search Bar */}
          <form className="search-bar" onSubmit={handleSearch} id="search-bar">
            <input
              type="text"
              placeholder="Search for products, brands and more..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              id="search-input"
            />
            <button type="submit" className="search-btn" id="search-btn">
              <FiSearch size={18} />
            </button>
          </form>

          {/* Nav Links */}
          <div className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
            <NavLink to="/" className="nav-link" onClick={() => setMobileMenuOpen(false)} id="nav-home">Home</NavLink>
            <NavLink to="/products" className="nav-link" onClick={() => setMobileMenuOpen(false)} id="nav-shop">Shop</NavLink>
            <div className="nav-dropdown" ref={dropdownRef}>
              <button
                className="nav-link dropdown-trigger"
                onClick={() => setCategoriesOpen(!categoriesOpen)}
                onMouseEnter={() => setCategoriesOpen(true)}
                id="nav-categories"
              >
                Categories <FiChevronDown size={14} className={`chevron ${categoriesOpen ? 'open' : ''}`} />
              </button>
              {categoriesOpen && (
                <div className="dropdown-menu" onMouseLeave={() => setCategoriesOpen(false)}>
                  <Link to="/categories" className="dropdown-item dropdown-item-all" onClick={() => setCategoriesOpen(false)}>
                    All Categories
                  </Link>
                  {categories.map(cat => (
                    <Link
                      key={cat._id}
                      to={`/categories`}
                      className="dropdown-item"
                      onClick={() => setCategoriesOpen(false)}
                    >
                      <img src={cat.image} alt={cat.name} className="dropdown-item-img" />
                      {cat.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <NavLink to="/brands" className="nav-link" onClick={() => setMobileMenuOpen(false)} id="nav-brands">Brands</NavLink>
          </div>

          {/* Right Actions */}
          <div className="nav-actions">
            <Link to="/" className="nav-action-item support-badge" id="nav-support">
              <FiHeadphones size={20} />
              <span className="support-text">Support<br /><strong>24/7 Help</strong></span>
            </Link>

            {isAuthenticated && (
              <>
                <Link to="/wishlist" className="nav-action-item" id="nav-wishlist">
                  <FiHeart size={20} />
                  {wishlistIds.size > 0 && <span className="badge wishlist-badge">{wishlistIds.size}</span>}
                </Link>
                <Link to="/cart" className="nav-action-item" id="nav-cart">
                  <FiShoppingCart size={20} />
                  {cartCount > 0 && <span className="badge cart-badge">{cartCount}</span>}
                </Link>
              </>
            )}

            {isAuthenticated ? (
              <button className="sign-in-btn" onClick={handleLogout} id="nav-signout">
                <FiUser size={16} />
                Sign Out
              </button>
            ) : (
              <Link to="/login" className="sign-in-btn" id="nav-signin">
                <FiUser size={16} />
                Sign In
              </Link>
            )}

            <button className="mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} id="mobile-menu-toggle">
              {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
