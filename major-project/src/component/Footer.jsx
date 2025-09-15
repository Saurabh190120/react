import React from 'react';

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-tr from-blue-600 to-purple-600 text-white pt-10 pb-6 mt-20">
      {/* Top wave */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
        <svg
          className="relative block w-full h-8"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
        >
          <path
            fill="#ffffff"
            d="M0,64L60,74.7C120,85,240,107,360,117.3C480,128,600,128,720,117.3C840,107,960,85,1080,106.7C1200,128,1320,192,1380,224L1440,256L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"
          />
        </svg>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <h2 className="text-2xl font-bold">UniFooter</h2>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-gray-300">Privacy</a>
            <a href="#" className="hover:text-gray-300">Terms</a>
            <a href="#" className="hover:text-gray-300">Support</a>
          </div>
        </div>
        <p className="text-center text-sm mt-6 opacity-80">
          &copy; {new Date().getFullYear()} UniFooter. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
