import ProductList from "./components/ProductList.jsx";
import Cart from "./components/Cart.jsx";

const App = () => {
  return (
    <div>
      <h1>SkillCart</h1>
      <h2>Products</h2>
      <ProductList />
      <h2>Your Cart</h2>
      <Cart />
    </div>
  );
};

export default App;
