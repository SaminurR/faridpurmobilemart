import React, { useEffect, useState } from 'react';
import { Outlet, Navigate, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import AdminSidebar from '../components/AdminSidebar';
import { mockDb } from '../utils/mockDb';
import { TrendingUp, Package, ShoppingCart, DollarSign } from 'lucide-react';

export function AdminDashboardMetrics() {
  const [metrics, setMetrics] = useState({ totalRevenue: 0, totalOrders: 0, totalProducts: 0 });

  useEffect(() => {
    const orders = mockDb.getOrders();
    const products = mockDb.getProducts();
    
    // Only count delivered orders for revenue
    const revenue = orders
      .filter(o => o.status === 'delivered')
      .reduce((sum, order) => sum + order.price, 0);

    setMetrics({
      totalRevenue: revenue,
      totalOrders: orders.length,
      totalProducts: products.length
    });
  }, []);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="text-sm text-gray-500">Welcome back to the admin center.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-500">Total Revenue</h3>
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><DollarSign size={20} /></div>
          </div>
          <p className="text-2xl font-bold text-gray-900">৳{metrics.totalRevenue.toLocaleString()}</p>
          <p className="text-xs text-green-600 mt-2 flex items-center gap-1"><TrendingUp size={12} /> From delivered orders</p>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-500">Total Orders</h3>
            <div className="p-2 bg-purple-50 text-purple-600 rounded-lg"><ShoppingCart size={20} /></div>
          </div>
          <p className="text-2xl font-bold text-gray-900">{metrics.totalOrders}</p>
          <p className="text-xs text-gray-400 mt-2">All time orders</p>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-500">Active Products</h3>
            <div className="p-2 bg-orange-50 text-orange-600 rounded-lg"><Package size={20} /></div>
          </div>
          <p className="text-2xl font-bold text-gray-900">{metrics.totalProducts}</p>
          <p className="text-xs text-gray-400 mt-2">In inventory</p>
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboardLayout() {
  const location = useLocation();
  
  if (location.pathname === '/admin') {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <div className="flex flex-1 max-w-7xl mx-auto w-full">
        <AdminSidebar />
        <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
