import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const token = localStorage.getItem("authToken");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    navigate("/login");
  };

  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-blue-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link
            to="/"
            className="text-white text-xl font-bold tracking-wide flex items-center gap-2"
          >
            📚 AGC Library
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex gap-6 text-white font-medium">
              <Link className="hover:text-yellow-300 transition" to="/">Home</Link>
              <Link className="hover:text-yellow-300 transition" to="/books">Books</Link>
              <Link className="hover:text-yellow-300 transition" to="/category">Category</Link>
              <Link className="hover:text-yellow-300 transition" to="/aboutus">About</Link>
              <Link className="hover:text-yellow-300 transition" to="/contactus">Contact</Link>
            </div>

            {/* Auth Buttons */}
            {token ? (
              <div className="relative group">
                <button className="bg-white text-blue-600 px-4 py-2 rounded-full font-semibold shadow hover:bg-gray-100 transition">
                  👤 Profile
                </button>
                <div className="absolute right-0 mt-2 w-44 bg-white rounded-lg shadow-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all">
                  <Link
                    to="/user"
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    My Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 text-red-500 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex gap-3">
                <Link
                  to="/login"
                  className="bg-white text-blue-600 px-4 py-2 rounded-full font-semibold hover:bg-gray-100 transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="border border-white text-white px-4 py-2 rounded-full hover:bg-white hover:text-blue-600 transition"
                >
                  Signup
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white text-3xl"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-blue-700 px-4 pb-4 space-y-3 text-white">
          <Link className="block hover:text-yellow-300" to="/">Home</Link>
          <Link className="block hover:text-yellow-300" to="/books">Books</Link>
          <Link className="block hover:text-yellow-300" to="/category">Category</Link>
          <Link className="block hover:text-yellow-300" to="/aboutus">About</Link>
          <Link className="block hover:text-yellow-300" to="/contactus">Contact</Link>

          {token ? (
            <>
              <Link className="block hover:text-yellow-300" to="/user">My Profile</Link>
              <button
                onClick={handleLogout}
                className="block text-left text-red-300 hover:text-red-200"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="block hover:text-yellow-300" to="/login">Login</Link>
              <Link className="block hover:text-yellow-300" to="/register">Signup</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
