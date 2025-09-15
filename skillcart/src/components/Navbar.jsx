import React from 'react'

const Navbar = () => {
  return (
   <>
     <nav className="bg-blue-500 text-white px-6 py-4 flex justify-between items-center shadow-md sticky top-0 z-50">
      <h1 className="text-2xl font-bold">SkillCart</h1>
      <ul className="hidden md:flex space-x-6">
        <li><a href="/" className="hover:text-gray-200">Home</a></li>
        <li><a href="/courses" className="hover:text-gray-200">Courses</a></li>
        <li><a href="/cart" className="hover:text-gray-200">Cart(2)</a></li>
        <li><a href="/profile" className="hover:text-gray-200">Profile</a></li>
        <li><a href="/admin" className="hover:text-gray-200">Admin</a></li>
      </ul>
      <button className="md:hidden">list</button>
    </nav>
   </>
  )
}

export default Navbar