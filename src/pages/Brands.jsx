import { useState, useEffect } from 'react';
import axios from 'axios';
import { FiTag } from 'react-icons/fi';
import PageHeader from '../components/Common/PageHeader';
import '../components/Common/PageHeader.css';
import LoadingSpinner from '../components/Common/LoadingSpinner';
import './Brands.css';

const API_BASE = 'https://ecommerce.routemisr.com/api/v1';

export default function Brands() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${API_BASE}/brands`)
      .then(res => setBrands(res.data.data || []))
      .catch(() => setBrands([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="brands-page">
      <PageHeader
        title="Top Brands"
        subtitle="Shop from your favorite brands"
        gradient="purple"
        breadcrumbs={[
          { label: 'Home', link: '/' },
          { label: 'Brands' }
        ]}
        icon={<FiTag size={28} />}
      />

      <div className="container brands-content">
        {loading ? (
          <LoadingSpinner text="Loading brands..." />
        ) : (
          <div className="brands-grid">
            {brands.map(brand => (
              <div key={brand._id} className="brand-card" id={`brand-${brand._id}`}>
                <div className="brand-card-img">
                  <img src={brand.image} alt={brand.name} loading="lazy" />
                </div>
                <span className="brand-card-name">{brand.name}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
