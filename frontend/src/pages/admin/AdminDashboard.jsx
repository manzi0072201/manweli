import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";

function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gray-100">
      
      {/* Shared Navbar */}
      <Navbar />

      {/* Page Title */}
      <div className="max-w-7xl mx-auto px-6 mt-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Admin Dashboard
        </h1>
        <p className="text-gray-500 mt-1">
          AGC Library Management System
        </p>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto p-6">

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow p-6">
            <p className="text-gray-500">Total Users</p>
            <h2 className="text-3xl font-bold text-indigo-600">128</h2>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <p className="text-gray-500">Books Available</p>
            <h2 className="text-3xl font-bold text-indigo-600">542</h2>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <p className="text-gray-500">Borrowed Books</p>
            <h2 className="text-3xl font-bold text-indigo-600">34</h2>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link to="/admin/users" className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold">👥 Manage Users</h3>
            <p className="text-gray-500 mt-2">Create librarians, view users</p>
          </Link>

          <Link to="/admin/books" className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold">📚 Manage Books</h3>
            <p className="text-gray-500 mt-2">Add, update, remove books</p>
          </Link>

          <Link to="/admin/categories" className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold">🏷️ Categories</h3>
            <p className="text-gray-500 mt-2">Organize books</p>
          </Link>
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;
