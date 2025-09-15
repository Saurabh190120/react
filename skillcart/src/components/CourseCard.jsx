import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function CourseCard({ course }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="border rounded p-4">
      <h2 className="text-lg font-bold">{course.title}</h2>
      <p>₹{course.price}</p>
      <button
        onClick={() => addToCart(course)}
        className="bg-blue-500 text-white px-4 py-2 rounded mt-2 hover:bg-blue-600"
      >
        Add to Cart
      </button>
    </div>
  );
}
