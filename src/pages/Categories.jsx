import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FiLayers } from 'react-icons/fi';
import PageHeader from '../components/Common/PageHeader';
import '../components/Common/PageHeader.css';
import LoadingSpinner from '../components/Common/LoadingSpinner';
import './Categories.css';

const API_BASE = 'https://ecommerce.routemisr.com/api/v1';

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${API_BASE}/categories`)
      .then(res => setCategories(res.data.data || []))
      .catch(() => setCategories([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="categories-page">
      <PageHeader
        title="All Categories"
        subtitle="Browse our wide range of product categories"
        gradient="green"
        breadcrumbs={[
          { label: 'Home', link: '/' },
          { label: 'Categories' }
        ]}
        icon={<FiLayers size={28} />}
      />

      <div className="container categories-content">
        {loading ? (
          <LoadingSpinner text="Loading categories..." />
        ) : (
          <div className="categories-grid">
            {categories.map(cat => (
              <Link to={`/products`} key={cat._id} className="cat-card" id={`cat-${cat._id}`}>
                <div className="cat-card-img">
                  <img src={cat.image} alt={cat.name} loading="lazy" />
                </div>
                <h3 className="cat-card-name">{cat.name}</h3>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
