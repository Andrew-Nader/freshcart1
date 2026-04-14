export default function LoadingSpinner({ text = 'Loading...' }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '80px 20px',
      gap: '16px',
    }}>
      <div className="spinner"></div>
      <p style={{ color: '#6b7280', fontSize: '14px' }}>{text}</p>
    </div>
  );
}
