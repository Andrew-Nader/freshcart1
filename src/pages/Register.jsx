import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiUser, FiMail, FiLock, FiPhone } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import { FaFacebook, FaStar } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './Auth.css';

export default function Register() {
  const { register, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', rePassword: '', phone: '' });
  const [errors, setErrors] = useState({});

  const updateField = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  const getPasswordStrength = () => {
    const { password } = form;
    if (!password) return { level: 0, label: '', color: '' };
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    const levels = [
      { level: 1, label: 'Weak', color: '#ef4444' },
      { level: 2, label: 'Fair', color: '#f59e0b' },
      { level: 3, label: 'Good', color: '#3b82f6' },
      { level: 4, label: 'Strong', color: '#0aad0a' },
    ];
    return levels[Math.min(score, 4) - 1] || { level: 0, label: 'Too short', color: '#ef4444' };
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Invalid email';
    if (!form.password) errs.password = 'Password is required';
    else if (form.password.length < 6) errs.password = 'Min 6 characters';
    if (form.password !== form.rePassword) errs.rePassword = 'Passwords don\'t match';
    if (!form.phone.trim()) errs.phone = 'Phone is required';
    else if (!/^01[0125][0-9]{8}$/.test(form.phone)) errs.phone = 'Invalid Egyptian phone';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const result = await register(form.name, form.email, form.password, form.rePassword, form.phone);
    if (result.success) {
      toast.success('Account created successfully!');
      navigate('/');
    } else {
      toast.error(result.message || 'Registration failed');
    }
  };

  const strength = getPasswordStrength();

  return (
    <div className="auth-page">
      {/* Left Panel */}
      <div className="auth-left auth-left-register">
        <div className="auth-left-content">
          <h2 className="auth-left-title">Welcome to <span className="text-primary">FreshCart</span></h2>
          <p className="auth-left-desc">
            Join thousands of happy customers who enjoy fresh groceries delivered right to their doorstep.
          </p>

          <div className="register-features">
            <div className="register-feature">
              <div className="register-feature-icon" style={{ background: '#ecfdf5' }}>⭐</div>
              <div>
                <strong>Premium Quality</strong>
                <span>Premium quality products sourced from trusted suppliers.</span>
              </div>
            </div>
            <div className="register-feature">
              <div className="register-feature-icon" style={{ background: '#ecfdf5' }}>🚚</div>
              <div>
                <strong>Fast Delivery</strong>
                <span>Same-day delivery available in most areas</span>
              </div>
            </div>
            <div className="register-feature">
              <div className="register-feature-icon" style={{ background: '#ecfdf5' }}>🛡️</div>
              <div>
                <strong>Secure Shopping</strong>
                <span>Your data and payments are completely secure</span>
              </div>
            </div>
          </div>

          {/* Testimonial */}
          <div className="auth-testimonial">
            <div className="testimonial-header">
              <div className="testimonial-avatar">👩</div>
              <div>
                <strong>Sarah Johnson</strong>
                <div className="testimonial-stars">
                  {[...Array(5)].map((_, i) => <FaStar key={i} size={14} color="#f59e0b" />)}
                </div>
              </div>
            </div>
            <p className="testimonial-text">
              "FreshCart has transformed my shopping experience. The quality of the products is outstanding, and the delivery is always on time. Highly recommend!"
            </p>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="auth-right">
        <div className="auth-form-wrapper">
          <h1 className="auth-title">Create Your Account</h1>
          <p className="auth-subtitle">Start your fresh journey with us today</p>

          {/* Social Buttons */}
          <div className="social-buttons-row">
            <button className="social-btn social-btn-half" type="button">
              <FcGoogle size={20} /> Google
            </button>
            <button className="social-btn social-btn-half" type="button">
              <FaFacebook size={20} color="#1877F2" /> Facebook
            </button>
          </div>

          <div className="auth-divider"><span>or</span></div>

          <form onSubmit={handleSubmit} className="auth-form" id="register-form">
            <div className="form-group">
              <label>Name*</label>
              <div className={`input-wrapper ${errors.name ? 'error' : ''}`}>
                <input type="text" placeholder="Ali" value={form.name} onChange={(e) => updateField('name', e.target.value)} id="register-name" />
              </div>
              {errors.name && <span className="error-text">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label>Email*</label>
              <div className={`input-wrapper ${errors.email ? 'error' : ''}`}>
                <input type="email" placeholder="ali@example.com" value={form.email} onChange={(e) => updateField('email', e.target.value)} id="register-email" />
              </div>
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label>Password*</label>
              <div className={`input-wrapper ${errors.password ? 'error' : ''}`}>
                <input type="password" placeholder="create a strong password" value={form.password} onChange={(e) => updateField('password', e.target.value)} id="register-password" />
              </div>
              {form.password && (
                <div className="password-strength">
                  <div className="strength-bar">
                    <div className="strength-fill" style={{ width: `${strength.level * 25}%`, background: strength.color }}></div>
                  </div>
                  <span style={{ color: strength.color, fontSize: '12px' }}>{strength.label}</span>
                </div>
              )}
              <span className="hint-text">Must be at least 8 characters with numbers and symbols</span>
              {errors.password && <span className="error-text">{errors.password}</span>}
            </div>

            <div className="form-group">
              <label>Confirm Password*</label>
              <div className={`input-wrapper ${errors.rePassword ? 'error' : ''}`}>
                <input type="password" placeholder="confirm your password" value={form.rePassword} onChange={(e) => updateField('rePassword', e.target.value)} id="register-repassword" />
              </div>
              {errors.rePassword && <span className="error-text">{errors.rePassword}</span>}
            </div>

            <div className="form-group">
              <label>Phone Number*</label>
              <div className={`input-wrapper ${errors.phone ? 'error' : ''}`}>
                <input type="tel" placeholder="+1 234 567 8900" value={form.phone} onChange={(e) => updateField('phone', e.target.value)} id="register-phone" />
              </div>
              {errors.phone && <span className="error-text">{errors.phone}</span>}
            </div>

            <button type="submit" className="auth-submit-btn" disabled={loading} id="register-submit">
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/login" className="auth-switch-link">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
