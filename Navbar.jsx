import React from 'react';

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center p-5 bg-white shadow-md sticky top-0 z-50">
      <div className="text-xl font-bold text-blue-600 underline">Laundry Mart</div>
      <ul className="hidden md:flex gap-8 font-medium text-gray-700">
        <li className="hover:text-blue-600 cursor-pointer">Home</li>
        <li className="hover:text-blue-600 cursor-pointer">Services</li>
        <li className="hover:text-blue-600 cursor-pointer">About Us</li>
        <li className="hover:text-blue-600 cursor-pointer">Contact Us</li>
      </ul>
      <div className="bg-gray-100 px-4 py-2 rounded-full text-sm font-semibold">
        Hi, Guest User
      </div>
    </nav>
  );
};

export default Navbar;