import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from './AuthContext';

const WishlistContext = createContext();

const API_BASE = 'https://ecommerce.routemisr.com/api/v1';

export function WishlistProvider({ children }) {
  const { token } = useAuth();
  const [wishlistIds, setWishlistIds] = useState(new Set());
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const getWishlist = useCallback(async () => {
    if (!token) return;
    try {
      const { data } = await axios.get(`${API_BASE}/wishlist`, { headers: { token } });
      setWishlistItems(data.data || []);
      setWishlistIds(new Set((data.data || []).map(item => item._id || item.id)));
    } catch {
      setWishlistItems([]);
      setWishlistIds(new Set());
    }
  }, [token]);

  useEffect(() => {
    getWishlist();
  }, [getWishlist]);

  const addToWishlist = async (productId) => {
    if (!token) {
      toast.error('Please login first');
      return false;
    }
    setLoading(true);
    try {
      const { data } = await axios.post(`${API_BASE}/wishlist`, { productId }, { headers: { token } });
      setWishlistIds(new Set(data.data));
      toast.success('Added to wishlist');
      return true;
    } catch {
      toast.error('Failed to add to wishlist');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const removeFromWishlist = async (productId) => {
    setLoading(true);
    try {
      const { data } = await axios.delete(`${API_BASE}/wishlist/${productId}`, { headers: { token } });
      setWishlistIds(new Set(data.data));
      setWishlistItems(prev => prev.filter(item => (item._id || item.id) !== productId));
      toast.success('Removed from wishlist');
      return true;
    } catch {
      toast.error('Failed to remove from wishlist');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const toggleWishlist = async (productId) => {
    if (wishlistIds.has(productId)) {
      return removeFromWishlist(productId);
    }
    return addToWishlist(productId);
  };

  const isWishlisted = (productId) => wishlistIds.has(productId);

  return (
    <WishlistContext.Provider value={{
      wishlistIds, wishlistItems, loading,
      addToWishlist, removeFromWishlist, toggleWishlist,
      isWishlisted, getWishlist
    }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used within WishlistProvider');
  return context;
};
