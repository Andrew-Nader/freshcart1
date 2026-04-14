import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { FiShoppingBag } from 'react-icons/fi';
import PageHeader from '../components/Common/PageHeader';
import '../components/Common/PageHeader.css';
import ProductCard from '../components/UI/ProductCard';
import LoadingSpinner from '../components/Common/LoadingSpinner';
import './Products.css';

const API_BASE = 'https://ecommerce.routemisr.com/api/v1';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        // Fetch all products (both pages)
        const [page1, page2] = await Promise.all([
          axios.get(`${API_BASE}/products?limit=40&page=1`),
          axios.get(`${API_BASE}/products?limit=40&page=2`),
        ]);
        const all = [...(page1.data.data || []), ...(page2.data.data || [])];
        setProducts(all);
      } catch {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = searchQuery
    ? products.filter(p =>
        p.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand?.name?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : products;

  return (
    <div className="products-page">
      <PageHeader
        title="All Products"
        subtitle="Explore our complete product collection"
        gradient="green"
        breadcrumbs={[
          { label: 'Home', link: '/' },
          { label: 'All Products' }
        ]}
        icon={<FiShoppingBag size={28} />}
      />

      <div className="container products-content">
        <p className="products-count">
          Showing {filteredProducts.length} products
          {searchQuery && <span> for "<strong>{searchQuery}</strong>"</span>}
        </p>

        {loading ? (
          <LoadingSpinner text="Loading products..." />
        ) : (
          <div className="products-grid">
            {filteredProducts.map(product => (
              <ProductCard key={product._id || product.id} product={product} />
            ))}
          </div>
        )}

        {!loading && filteredProducts.length === 0 && (
          <div className="empty-state">
            <FiShoppingBag size={48} />
            <h3>No products found</h3>
            <p>Try adjusting your search criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}
