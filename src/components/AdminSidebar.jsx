import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, Store } from 'lucide-react';

export default function AdminSidebar() {
  const links = [
    { to: "/admin/dashboard", icon: <LayoutDashboard size={20} />, label: "Dashboard" },
    { to: "/admin/products", icon: <Package size={20} />, label: "Products" },
    { to: "/admin/orders", icon: <ShoppingCart size={20} />, label: "Orders" },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex-shrink-0 flex flex-col h-[calc(100vh-64px)] sticky top-16">
      <div className="p-4 flex-1">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-3">Management</p>
        <nav className="space-y-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/admin/dashboard"}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              <div className={({ isActive }) => isActive ? 'text-blue-600' : 'text-gray-400'}>
                {link.icon}
              </div>
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="p-4 border-t border-gray-100">
        <NavLink
            to="/"
            className="flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-xl font-medium border border-gray-200 transition-colors"
        >
            <Store size={18} />
            Back to Store
        </NavLink>
      </div>
    </aside>
  );
}
