import React from 'react'

const Home = () => {
  return (
    <>
    <div>
      {/* Hero Section */}
      <section className="bg-gray-100 py-20 text-center">
        <h2 className="text-4xl font-bold mb-4">Learn Skills Anytime, Anywhere</h2>
        <p className="mb-6 text-lg">Join thousands of learners from around the world.</p>
        <a href="/courses" className="bg-blue-500 text-white px-6 py-3 rounded hover:bg-blue-600">
          Explore Courses
        </a>
      </section>

      {/* Featured Courses */}
      <section className="p-8">
        <h3 className="text-2xl font-bold mb-6">Featured Courses</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {/* Sample Course Card */}
          <div className="border rounded shadow hover:shadow-lg transition">
            <img src="https://via.placeholder.com/300x200" alt="Course" className="w-full h-40 object-cover" />
            <div className="p-4">
              <h4 className="text-lg font-bold">React for Beginners</h4>
              <p className="text-gray-700">₹500</p>
              <button className="bg-blue-500 text-white px-4 py-2 mt-2 rounded hover:bg-blue-600">
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
    </>
  )
}

export default Home