import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FiTruck, FiShield, FiRotateCcw, FiHeadphones, FiArrowRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import ProductCard from '../components/UI/ProductCard';
import LoadingSpinner from '../components/Common/LoadingSpinner';
import './Home.css';

const API_BASE = 'https://ecommerce.routemisr.com/api/v1';

const heroSlides = [
  {
    title: 'Fresh Products Delivered to your Door',
    subtitle: 'Get 20% off your first order',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=1400&h=500&fit=crop',
    color: '#0aad0a',
  },
  {
    title: 'Quality Fashion for Everyone',
    subtitle: 'Latest trends at the best prices',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400&h=500&fit=crop',
    color: '#2563eb',
  },
  {
    title: 'Electronics & Gadgets',
    subtitle: 'Up to 40% off on selected items',
    image: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=1400&h=500&fit=crop',
    color: '#7c3aed',
  },
];

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          axios.get(`${API_BASE}/products?limit=40`),
          axios.get(`${API_BASE}/categories`),
        ]);
        setProducts(productsRes.data.data || []);
        setCategories(categoriesRes.data.data || []);
      } catch (err) {
        console.error('Failed to fetch data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Auto-slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  }, []);

  if (loading) return <LoadingSpinner text="Loading FreshCart..." />;

  const featuredProducts = products.slice(0, 10);
  const newArrivals = products.slice(10, 20);

  return (
    <div className="home-page">
      {/* Hero Slider */}
      <section className="hero-section" id="hero-section">
        <div className="hero-slider">
          {heroSlides.map((slide, index) => (
            <div
              key={index}
              className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
              style={{
                backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.3) 100%), url(${slide.image})`,
              }}
            >
              <div className="container hero-content">
                <h1 className="hero-title">{slide.title}</h1>
                <p className="hero-subtitle">{slide.subtitle}</p>
                <div className="hero-buttons">
                  <Link to="/products" className="hero-btn hero-btn-primary">Shop Now</Link>
                  <Link to="/products" className="hero-btn hero-btn-outline">View Deals</Link>
                </div>
              </div>
            </div>
          ))}
          <button className="slider-arrow slider-arrow-left" onClick={prevSlide} aria-label="Previous slide">
            <FiChevronLeft size={24} />
          </button>
          <button className="slider-arrow slider-arrow-right" onClick={nextSlide} aria-label="Next slide">
            <FiChevronRight size={24} />
          </button>
          <div className="slider-dots">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                className={`slider-dot ${i === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(i)}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="features-section">
        <div className="container features-grid">
          <div className="feature-item">
            <div className="feature-icon" style={{ color: '#3b82f6', background: '#eff6ff' }}>
              <FiTruck size={24} />
            </div>
            <div>
              <strong>Free Shipping</strong>
              <span>On orders over 500 EGP</span>
            </div>
          </div>
          <div className="feature-item">
            <div className="feature-icon" style={{ color: '#10b981', background: '#ecfdf5' }}>
              <FiShield size={24} />
            </div>
            <div>
              <strong>Secure Payment</strong>
              <span>100% secure transactions</span>
            </div>
          </div>
          <div className="feature-item">
            <div className="feature-icon" style={{ color: '#f59e0b', background: '#fffbeb' }}>
              <FiRotateCcw size={24} />
            </div>
            <div>
              <strong>Easy Returns</strong>
              <span>14-day return policy</span>
            </div>
          </div>
          <div className="feature-item">
            <div className="feature-icon" style={{ color: '#6366f1', background: '#eef2ff' }}>
              <FiHeadphones size={24} />
            </div>
            <div>
              <strong>24/7 Support</strong>
              <span>Dedicated support team</span>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="section" id="categories-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <span className="title-accent"></span>
              Shop By <span className="text-primary">Category</span>
            </h2>
            <Link to="/categories" className="view-all-link">
              View All Categories <FiArrowRight size={16} />
            </Link>
          </div>
          <div className="categories-carousel">
            {categories.slice(0, 10).map((cat) => (
              <Link to="/categories" key={cat._id} className="category-card" id={`home-cat-${cat._id}`}>
                <div className="category-card-img-wrapper">
                  <img src={cat.image} alt={cat.name} loading="lazy" />
                </div>
                <span className="category-card-name">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banners */}
      <section className="section promo-section">
        <div className="container promo-grid">
          <div className="promo-card promo-green">
            <div className="promo-content">
              <span className="promo-label">🔥 Deal of the Day</span>
              <h3 className="promo-title">Fresh Organic Fruits</h3>
              <p className="promo-text">Get up to 40% off on selected organic fruits</p>
              <div className="promo-discount">
                <span className="discount-value">40% OFF</span>
                <span className="promo-code">Use code: <strong>ORGANIC40</strong></span>
              </div>
              <Link to="/products" className="promo-btn">Shop Now <FiArrowRight size={16} /></Link>
            </div>
          </div>
          <div className="promo-card promo-coral">
            <div className="promo-content">
              <span className="promo-label">✨ New Arrivals</span>
              <h3 className="promo-title">Exotic Vegetables</h3>
              <p className="promo-text">Discover our latest collection of premium vegetables</p>
              <div className="promo-discount">
                <span className="discount-value">25% OFF</span>
                <span className="promo-code">Use code: <strong>FRESH25</strong></span>
              </div>
              <Link to="/products" className="promo-btn promo-btn-light">Explore Now <FiArrowRight size={16} /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section" id="featured-products">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <span className="title-accent"></span>
              Featured <span className="text-primary">Products</span>
            </h2>
            <Link to="/products" className="view-all-link">
              View All Products <FiArrowRight size={16} />
            </Link>
          </div>
          <div className="products-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id || product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="section section-gray" id="new-arrivals">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <span className="title-accent"></span>
              New <span className="text-primary">Arrivals</span>
            </h2>
            <Link to="/products" className="view-all-link">
              View All <FiArrowRight size={16} />
            </Link>
          </div>
          <div className="products-grid">
            {newArrivals.map((product) => (
              <ProductCard key={product._id || product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
