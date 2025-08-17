import React from 'react'
import { FaSearch } from "react-icons/fa";
import { FiShoppingBag } from "react-icons/fi";




function Navbar() {
  return (
   <nav className="w-full h-[60px]  flex justify-between items-center px-6 gap-3">
      {/* Logo */}
        <h1 className="md:text-xl text-lg font-bold text-green-400">SajoraX</h1>
      {/* Search Bar */}
      <div className="flex items-center bg-white rounded-md px-2 py-1 gap-2 w-full shadow-gray-400
       h-[50px] sm:w-[300px] md:w-[400px] lg:w-[500px]">
        <FaSearch className=" text-green-400" />
        <input
          type="text"
          placeholder="Search Here"
          className="w-full outline-none  text-gray-400"
        />
      </div>

      {/* Cart Icon */}
      <div className="relative">
        <FiShoppingBag className="w-8 h-8 text-green-400" />
        {/* Example cart badge */}
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1 rounded-full">
          3
        </span>
      </div>
    </nav>
  )
}

export default Navbar