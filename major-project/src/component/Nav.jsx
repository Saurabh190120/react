import React, { useState } from 'react';

const Nav = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className=" relative bg-gradient-to-br from-indigo-600 to-purple-500 p-4">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="text-white text-lg font-bold">MySite</div>

        {/* Menu Button (Mobile) */}
        <button
          className="text-white md:hidden"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        {/* Links */}
        <div className={` md:flex space-s-4 ${open ? 'block' : 'hidden'} md:block`}>
          <a href='#' className="block text-white mt-2 md:mt-0">Home</a>
          <a href="#" className="block text-white mt-2 md:mt-0">About</a>
          <a href="#" className="block text-white mt-2 md:mt-0">Services</a>
          <a href="#" className="block text-white mt-2 md:mt-0">Contact</a>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
