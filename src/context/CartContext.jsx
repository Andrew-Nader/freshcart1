import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from './AuthContext';

const CartContext = createContext();

const API_BASE = 'https://ecommerce.routemisr.com/api/v1';

export function CartProvider({ children }) {
  const { token } = useAuth();
  const [cart, setCart] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [loading, setLoading] = useState(false);

  const getCart = useCallback(async () => {
    if (!token) return;
    try {
      const { data } = await axios.get(`${API_BASE}/cart`, { headers: { token } });
      setCart(data.data);
      setCartCount(data.numOfCartItems);
    } catch {
      setCart(null);
      setCartCount(0);
    }
  }, [token]);

  useEffect(() => {
    getCart();
  }, [getCart]);

  const addToCart = async (productId) => {
    if (!token) {
      toast.error('Please login first');
      return false;
    }
    setLoading(true);
    try {
      const { data } = await axios.post(`${API_BASE}/cart`, { productId }, { headers: { token } });
      setCart(data.data);
      setCartCount(data.numOfCartItems);
      toast.success('Product added to cart');
      return true;
    } catch {
      toast.error('Failed to add product');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (productId, count) => {
    if (count < 1) return removeFromCart(productId);
    try {
      const { data } = await axios.put(`${API_BASE}/cart/${productId}`, { count }, { headers: { token } });
      setCart(data.data);
      setCartCount(data.numOfCartItems);
    } catch {
      toast.error('Failed to update quantity');
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const { data } = await axios.delete(`${API_BASE}/cart/${productId}`, { headers: { token } });
      setCart(data.data);
      setCartCount(data.numOfCartItems);
      toast.success('Product removed from cart');
    } catch {
      toast.error('Failed to remove product');
    }
  };

  const clearCart = async () => {
    try {
      await axios.delete(`${API_BASE}/cart`, { headers: { token } });
      setCart(null);
      setCartCount(0);
      toast.success('Cart cleared');
    } catch {
      toast.error('Failed to clear cart');
    }
  };

  const checkout = async (shippingAddress) => {
    try {
      const { data } = await axios.post(
        `${API_BASE}/orders/checkout-session/${cart._id}?url=${window.location.origin}`,
        { shippingAddress },
        { headers: { token } }
      );
      if (data.status === 'success') {
        window.location.href = data.session.url;
        return true;
      }
      return false;
    } catch {
      toast.error('Checkout failed');
      return false;
    }
  };

  const cashOnDelivery = async (shippingAddress) => {
    try {
      const { data } = await axios.post(
        `${API_BASE}/orders/${cart._id}`,
        { shippingAddress },
        { headers: { token } }
      );
      if (data.status === 'success') {
        setCart(null);
        setCartCount(0);
        toast.success('Order placed successfully!');
        return true;
      }
      return false;
    } catch {
      toast.error('Order failed');
      return false;
    }
  };

  return (
    <CartContext.Provider value={{
      cart, cartCount, loading, addToCart, updateQuantity,
      removeFromCart, clearCart, getCart, checkout, cashOnDelivery
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};
