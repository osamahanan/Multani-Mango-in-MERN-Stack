import React from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 bg-green-800 text-white flex flex-col p-4">
        <h2 className="text-2xl font-bold mb-6">Admin Panel</h2>
        <nav className="flex flex-col gap-4">
          <Link to="/admin/dashboard" className="hover:bg-green-700 p-2 rounded">Dashboard</Link>
          <Link to="/admin/add-mango" className="hover:bg-green-700 p-2 rounded">Add Mango</Link>
          <Link to="/admin/mangoes" className="hover:bg-green-700 p-2 rounded">View Mangos</Link>
          <Link to="/admin/contacts" className="hover:bg-green-700 p-2 rounded">View Contacts</Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 bg-gray-100">
        <h1 className="text-3xl font-semibold mb-6">Welcome, Admin!</h1>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-lg font-bold text-gray-700">Total Mangos</h3>
            <p className="text-2xl font-semibold text-green-600">12</p>
          </div>
          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-lg font-bold text-gray-700">Total Contacts</h3>
            <p className="text-2xl font-semibold text-green-600">8</p>
          </div>
          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-lg font-bold text-gray-700">Sold Orders</h3>
            <p className="text-2xl font-semibold text-green-600">5</p>
          </div>
          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-lg font-bold text-gray-700">Pending Orders</h3>
            <p className="text-2xl font-semibold text-green-600">3</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
