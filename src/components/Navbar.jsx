import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md py-4">
      <div className="container mx-auto flex justify-between items-center px-4">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-600">
          JobHub
        </h1>

        {/* Navigation links */}
        <div className="flex space-x-6">

          <Link to="/" className="hover:text-blue-600">Home</Link>
          <Link to="/jobs" className="hover:text-blue-600">Jobs</Link>
          <Link to="/dashboard" className="hover:text-blue-600">Dashboard</Link>

          {/* ⭐ NEW: Upload CV Link */}
          <Link to="/upload-cv" className="hover:text-blue-600 font-semibold">
            Upload CV
          </Link>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
