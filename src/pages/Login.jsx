import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import { FaFacebook } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './Auth.css';

export default function Login() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [keepSignedIn, setKeepSignedIn] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!email.trim()) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) errs.email = 'Invalid email format';
    if (!password) errs.password = 'Password is required';
    else if (password.length < 6) errs.password = 'Password must be at least 6 characters';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const result = await login(email, password);
    if (result.success) {
      toast.success('Welcome back!');
      navigate('/');
    } else {
      toast.error(result.message || 'Login failed');
    }
  };

  return (
    <div className="auth-page">
      {/* Left Panel */}
      <div className="auth-left">
        <div className="auth-left-content">
          <div className="auth-illustration">
            <img
              src="https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=600&h=500&fit=crop"
              alt="Fresh grocery cart"
              className="auth-hero-img"
            />
          </div>
          <h2 className="auth-left-title">FreshCart - Your One-Stop Shop for Fresh Products</h2>
          <p className="auth-left-desc">
            Join thousands of happy customers who trust FreshCart for their daily grocery needs
          </p>
          <div className="auth-left-features">
            <span>🚚 Free Delivery</span>
            <span>🛡️ Secure Payment</span>
            <span>📞 24/7 Support</span>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="auth-right">
        <div className="auth-form-wrapper">
          <div className="auth-brand">
            <span className="auth-brand-fresh">Fresh</span><span className="auth-brand-cart">Cart</span>
          </div>
          <h1 className="auth-title">Welcome Back!</h1>
          <p className="auth-subtitle">Sign in to continue your fresh shopping experience</p>

          {/* Social Buttons */}
          <button className="social-btn" type="button">
            <FcGoogle size={20} />
            Continue with Google
          </button>
          <button className="social-btn" type="button">
            <FaFacebook size={20} color="#1877F2" />
            Continue with Facebook
          </button>

          <div className="auth-divider">
            <span>OR CONTINUE WITH EMAIL</span>
          </div>

          <form onSubmit={handleSubmit} className="auth-form" id="login-form">
            <div className="form-group">
              <label htmlFor="login-email">Email Address</label>
              <div className={`input-wrapper ${errors.email ? 'error' : ''}`}>
                <FiMail size={18} className="input-icon" />
                <input
                  type="email"
                  id="login-email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="form-group">
              <div className="label-row">
                <label htmlFor="login-password">Password</label>
                <Link to="/login" className="forgot-link">Forgot Password?</Link>
              </div>
              <div className={`input-wrapper ${errors.password ? 'error' : ''}`}>
                <FiLock size={18} className="input-icon" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="login-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button type="button" className="toggle-password" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                </button>
              </div>
              {errors.password && <span className="error-text">{errors.password}</span>}
            </div>

            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={keepSignedIn}
                onChange={(e) => setKeepSignedIn(e.target.checked)}
              />
              <span>Keep me signed in</span>
            </label>

            <button type="submit" className="auth-submit-btn" disabled={loading} id="login-submit">
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p className="auth-switch">
            New to FreshCart? <Link to="/register" className="auth-switch-link">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
