import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="p-5 md:px-8 flex justify-between items-center bg-black text-blue-500">
      <Link className="text-xl font-bold md:text-2xl" to="/">
        Movie App
      </Link>
      <div className="flex gap-4 md:gap-8">
        <Link to="/" className="p-2 md:px-4 rounded transition-colors duration-200 hover:bg-white/10">
          Home
        </Link>
        <Link to="/favourite" className="p-2 md:px-4 rounded transition-colors duration-200 hover:bg-white/10">
          Favourite
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
