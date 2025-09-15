import { useContext } from "react";
import { CartContext } from "../context/CartContext.jsx";

const ProductList = () => {
  const { products, add } = useContext(CartContext);

  return (
    <div>
      {products.map((p) => (
        <div key={p.id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px", width: "250px" }}>
          <h3>{p.title}</h3>
          <p>Price: ${p.price}</p>
          <p>Category: {p.category}</p>
          <img src={p.image} alt={p.title} style={{ width: "100px" }} />
          <br />
          <button onClick={() => add(p)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
