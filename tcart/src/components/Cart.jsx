import { useContext } from "react";
import { CartContext } from "../context/CartContext.jsx";

const Cart = () => {
  const { cart, remove } = useContext(CartContext);

  if (!Array.isArray(cart) || cart.length === 0) {
    return <p>Cart is empty</p>;
  }

  return (
    <div>
      {cart.map((item) => (
        <div key={item.id} style={{ border: "1px solid #ddd", padding: 10, marginBottom: 8 }}>
          <h3>{item.title}</h3>
          <p>Price: ${item.price}</p>
          <p>Category: {item.category}</p>
          <button onClick={() => remove(item.id)}>Remove</button>
        </div>
      ))}
    </div>
  );
};

export default Cart;
