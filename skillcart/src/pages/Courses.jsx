import axios from 'axios';
import { useEffect, useState, useContext } from 'react';
import { CartContext} from '../context/CartContext'

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const  addToCart  = useContext(CartContext);

  useEffect(() => {
    axios.get('http://localhost:3000/courses')
         .then(res => setCourses(res.data))
         .catch(err => console.log(err));
  }, []);

  return (
    <div className="p-8">
      {/* Search & Filter */}
      <div className="flex flex-col md:flex-row md:justify-between mb-6 gap-4">
        <input type="text" placeholder="Search courses..." className="border p-2 rounded w-full md:w-1/3" />
        <select className="border p-2 rounded">
          <option>All Categories</option>
          <option>Web Development</option>
          <option>Programming</option>
        </select>
      </div>

      {/* Course Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Single Course Card */}
        <div className="border rounded shadow hover:shadow-lg transition">
          <img src="https://via.placeholder.com/300x200" alt="Course" className="w-full h-40 object-cover" />
          <div className="p-4">
            <h4 className="text-lg font-bold">Python Mastery</h4>
            <p className="text-gray-700">₹700</p>
            <button className="bg-blue-500 text-white px-4 py-2 mt-2 rounded hover:bg-blue-600">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
