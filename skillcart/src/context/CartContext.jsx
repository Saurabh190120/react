import { createContext, useState, useEffect } from "react";
import Cart from "../pages/Cart";

 const CartContext = createContext();

 const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Fetch cart from JSON server
  const fetchCart = async () => {
    const res = await fetch("http://localhost:3000/cart");
    const data = await res.json();
    setCart(data);
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // Add to Cart via API
  const addToCart = async (course) => {
    // Prevent duplicates
    const exists = cart.find((item) => item.id === course.id);
    if (!exists) {
      await fetch("http://localhost:3000/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(course)
      });
      fetchCart();
    }
  };

  // Remove from Cart via API
  const removeFromCart = async (id) => {
    await fetch(`http://localhost:3000/cart/${id}`, { method: "DELETE" });
    fetchCart();
  };

  // Calculate total price
  const getTotal = () => {
    return cart.reduce((total, item) => total + Number(item.price), 0);
  };

  return ( <>
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, getTotal }}>
      {children}
    </CartContext.Provider>
    </>
  );
};
export {CartContext}