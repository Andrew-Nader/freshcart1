import { Link } from 'react-router-dom';
import { FiHome } from 'react-icons/fi';

export default function NotFound() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '60vh',
      textAlign: 'center',
      padding: '40px 20px',
    }}>
      <h1 style={{ fontSize: '120px', fontWeight: '900', color: '#0aad0a', lineHeight: 1, marginBottom: '8px' }}>404</h1>
      <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#21313c', marginBottom: '8px' }}>Page Not Found</h2>
      <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '24px' }}>
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: '#0aad0a',
          color: '#fff',
          padding: '12px 28px',
          borderRadius: '8px',
          fontWeight: '600',
          fontSize: '14px',
          transition: 'background 0.2s',
        }}
      >
        <FiHome size={18} /> Back to Home
      </Link>
    </div>
  );
}
