
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const CartContext = createContext();

const API_URL = `${import.meta.env.VITE_API_URL}/api/cart`;

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Get logged-in user's token
  const getToken = () => {
    return localStorage.getItem("smartseed-token");
  };

  // Fetch cart from PostgreSQL
  const fetchCart = async () => {
    const token = getToken();

    if (!token) {
      setCartItems([]);
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(API_URL, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch cart");
      }

      const data = await response.json();

      const items = data.cart || data.items || data;

      setCartItems(Array.isArray(items) ? items : []);
    } catch (error) {
      console.error("Fetch cart error:", error);
      setCartItems([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch cart when the provider loads
  useEffect(() => {
    fetchCart();
  }, []);

  // Add product to cart
  const addToCart = async (product) => {
    const token = getToken();

    if (!token) {
      alert("Please login to add products to cart.");
      return;
    }

    const stock = Number(product.stock) || 0;

    if (stock <= 0) {
      return;
    }

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          productId: product.id,
          quantity: 1,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Failed to add product");
        return;
      }

      await fetchCart();
    } catch (error) {
      console.error("Add to cart error:", error);
    }
  };

  // Remove product from cart
  const removeFromCart = async (cartItemId) => {
    const token = getToken();

    try {
      const response = await fetch(`${API_URL}/${cartItemId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to remove product");
      }

      await fetchCart();
    } catch (error) {
      console.error("Remove cart item error:", error);
    }
  };

  // Update quantity in database
  const updateQuantity = async (cartItemId, quantity) => {
    const token = getToken();

    if (quantity <= 0) {
      await removeFromCart(cartItemId);
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${cartItemId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          quantity,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Failed to update quantity");
        return;
      }

      await fetchCart();
    } catch (error) {
      console.error("Update quantity error:", error);
    }
  };

  // Increase quantity
  const increaseQuantity = async (cartItemId) => {
    const item = cartItems.find(
      (item) => item.id === cartItemId
    );

    if (!item) return;

    const stock = Number(item.stock) || 0;

    if (Number(item.quantity) >= stock) {
      return;
    }

    await updateQuantity(
      cartItemId,
      Number(item.quantity) + 1
    );
  };

  // Decrease quantity
  const decreaseQuantity = async (cartItemId) => {
    const item = cartItems.find(
      (item) => item.id === cartItemId
    );

    if (!item) return;

    await updateQuantity(
      cartItemId,
      Number(item.quantity) - 1
    );
  };

  // Clear logged-in user's cart
  const clearCart = async () => {
    const token = getToken();

    try {
      const response = await fetch(API_URL, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to clear cart");
      }

      setCartItems([]);
    } catch (error) {
      console.error("Clear cart error:", error);
    }
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        loading,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  return useContext(CartContext);
};