import { Link } from 'react-router-dom';
import './PageHeader.css';

export default function PageHeader({ title, subtitle, breadcrumbs = [], icon, gradient = 'green' }) {
  const gradients = {
    green: 'linear-gradient(135deg, #0aad0a 0%, #088a08 50%, #065e06 100%)',
    purple: 'linear-gradient(135deg, #7c3aed 0%, #6d28d9 50%, #5b21b6 100%)',
    blue: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 50%, #1d4ed8 100%)',
  };

  return (
    <div className="page-header" style={{ background: gradients[gradient] || gradients.green }}>
      <div className="container page-header-inner">
        {breadcrumbs.length > 0 && (
          <nav className="breadcrumb" aria-label="breadcrumb">
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="breadcrumb-item">
                {i > 0 && <span className="breadcrumb-sep">/</span>}
                {crumb.link ? (
                  <Link to={crumb.link} className="breadcrumb-link">{crumb.label}</Link>
                ) : (
                  <span className="breadcrumb-current">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <div className="page-header-title-row">
          {icon && <div className="page-header-icon">{icon}</div>}
          <div>
            <h1 className="page-header-title">{title}</h1>
            {subtitle && <p className="page-header-subtitle">{subtitle}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
