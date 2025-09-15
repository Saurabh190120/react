import { createContext, useState, useEffect } from "react";
import axios from "axios";

 const CartContext = createContext();

const API_PRODUCTS = "https://fakestoreapi.com/products";
const API_CART = "http://localhost:5000/cart"

const CartProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  // Fetch products
  useEffect(() => {
    axios.get(API_PRODUCTS)
      .then(res => setProducts(res.data))
      .catch(error=>console.log("Error fetching products:", error))
  }, []);

  // Fetch cart from JSON Server
 const fetchCart = async () => {
    try {
      const res = await axios.get(API_CART);
      setCart(res.data);
    } catch (err) {
      console.error("Error fetching cart:", err);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // Add to cart
  const add = async (item) => {
    try {
      const res = await axios.post(API_CART, item);
      setCart(prev => [...prev, res.data]);
    } catch (err) {
      console.error("Error adding to cart:", err);
    }
  };

  // Remove from cart
 const remove = async (id) => {
    try {
      console.log("remove() called with id:", id);
      // try delete
      await axios.delete(`${API_CART}/${id}`);
      // remove locally (handle string vs number ids)
      const idNum = typeof id === "string" && /^\d+$/.test(id) ? Number(id) : id;
      setCart((prev) => prev.filter((p) => p.id != id && p.id != idNum));
      // OPTIONALLY: re-fetch from server for absolute sync
      await fetchCart();
    } catch (error){
      console.log("or removing from cart:", error)
      // As fallback, re-fetch cart to sync
      await fetchCart();
    }
  };

  return (
    <CartContext.Provider value={{ products, cart, add, remove }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
export {CartContext}