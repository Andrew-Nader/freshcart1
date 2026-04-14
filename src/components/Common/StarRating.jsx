import { FiStar } from 'react-icons/fi';
import { FaStar, FaStarHalfAlt } from 'react-icons/fa';

export default function StarRating({ rating = 0, count = 0, size = 14 }) {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.3;

  for (let i = 0; i < 5; i++) {
    if (i < fullStars) {
      stars.push(<FaStar key={i} size={size} color="#f59e0b" />);
    } else if (i === fullStars && hasHalf) {
      stars.push(<FaStarHalfAlt key={i} size={size} color="#f59e0b" />);
    } else {
      stars.push(<FiStar key={i} size={size} color="#f59e0b" />);
    }
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
      <div style={{ display: 'flex', gap: '1px' }}>{stars}</div>
      {count !== undefined && (
        <span style={{ fontSize: '13px', color: '#6b7280' }}>
          {rating > 0 ? rating : '0'} ({count})
        </span>
      )}
    </div>
  );
}
