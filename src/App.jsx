import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Storefront from './pages/Storefront';
import ProductDetail from './pages/ProductDetail';
import AdminDashboardLayout, { AdminDashboardMetrics } from './pages/AdminDashboard';
import AdminProducts from './pages/AdminProducts';
import AdminOrders from './pages/AdminOrders';
import WhatsAppButton from './components/WhatsAppButton';
import { mockDb } from './utils/mockDb';

function StoreLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-1">
        {children}
      </div>
      <WhatsAppButton />
    </div>
  );
}

function App() {
  useEffect(() => {
    // Initialize mock database on app start
    mockDb.initialize();
  }, []);

  return (
    <Router>
      <Routes>
        {/* Public Storefront Routes */}
        <Route path="/" element={<StoreLayout><Storefront /></StoreLayout>} />
        <Route path="/product/:id" element={<StoreLayout><ProductDetail /></StoreLayout>} />
        
        {/* Admin Routes */}
        <Route path="/admin" element={<AdminDashboardLayout />}>
          <Route path="dashboard" element={<AdminDashboardMetrics />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="orders" element={<AdminOrders />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
