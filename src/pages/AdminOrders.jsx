import React, { useState, useEffect } from 'react';
import { PackageSearch } from 'lucide-react';
import { mockDb } from '../utils/mockDb';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    setOrders(mockDb.getOrders());
  }, []);

  const handleStatusChange = (id, newStatus) => {
    mockDb.updateOrderStatus(id, newStatus);
    setOrders(mockDb.getOrders());
  };

  const statusColors = {
    pending: 'badge-pending',
    processing: 'badge-processing',
    delivered: 'badge-delivered',
    cancelled: 'badge-cancelled'
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Order Management</h1>
        <p className="text-sm text-gray-500">Track and fulfill customer orders.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-500">
            <thead className="bg-gray-50 border-b border-gray-100 text-gray-700">
              <tr>
                <th className="px-6 py-4 font-semibold uppercase text-xs">Order ID / Date</th>
                <th className="px-6 py-4 font-semibold uppercase text-xs">Customer Details</th>
                <th className="px-6 py-4 font-semibold uppercase text-xs">Product</th>
                <th className="px-6 py-4 font-semibold uppercase text-xs">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-6 py-12 text-center">
                    <PackageSearch className="h-10 w-10 text-gray-300 mx-auto mb-3" />
                    <p className="text-lg font-medium text-gray-900">No Orders Yet</p>
                    <p className="text-gray-500 mt-1">Orders will appear here once customers make a purchase.</p>
                  </td>
                </tr>
              ) : orders.map(order => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-bold text-gray-900">{order.id}</div>
                    <div className="text-xs text-gray-400 mt-0.5">
                      {new Date(order.date).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">{order.customerName}</div>
                    <div className="text-xs text-gray-500">{order.customerPhone}</div>
                    <div className="text-xs text-gray-400 mt-1 max-w-[200px] truncate" title={order.address}>
                      {order.address}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900 line-clamp-1">{order.productName}</div>
                    <div className="font-bold text-blue-600 mt-0.5">৳{order.price.toLocaleString()}</div>
                  </td>
                  <td className="px-6 py-4">
                    <select
                      className={`input-field capitalize font-medium text-xs h-8 py-1 px-2 cursor-pointer w-auto ${
                        order.status === 'pending' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                        order.status === 'processing' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                        order.status === 'delivered' ? 'bg-green-50 text-green-700 border-green-200' :
                        'bg-red-50 text-red-700 border-red-200'
                      }`}
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
