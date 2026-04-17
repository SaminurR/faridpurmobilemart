import React, { useState, useEffect } from 'react';
import { Plus, Trash2, ShieldCheck, Battery, Droplets, Edit, X } from 'lucide-react';
import { mockDb } from '../utils/mockDb';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  const initialFormState = {
    name: '', brand: '', condition: 'new',
    price: '', storage: '', color: '', image: '', description: '',
    batteryHealth: 100, isNeverOpened: true, isWaterproof: true, specs: ''
  };

  const [formData, setFormData] = useState(initialFormState);

  useEffect(() => {
    setProducts(mockDb.getProducts());
  }, []);

  const handleDelete = (id) => {
    if(confirm('Are you sure you want to delete this product?')) {
      mockDb.deleteProduct(id);
      setProducts(mockDb.getProducts());
    }
  };

  const handleEdit = (product) => {
    setFormData({
      ...product,
      price: product.price.toString(),
      batteryHealth: product.batteryHealth.toString()
    });
    setEditingId(product.id);
    setShowAddForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    const productData = {
      ...formData,
      price: Number(formData.price),
      batteryHealth: Number(formData.batteryHealth)
    };

    if (editingId) {
      mockDb.updateProduct(editingId, productData);
    } else {
      mockDb.addProduct(productData);
    }

    setProducts(mockDb.getProducts());
    setShowAddForm(false);
    setEditingId(null);
    setFormData(initialFormState);
  };

  const cancelForm = () => {
    setShowAddForm(false);
    setEditingId(null);
    setFormData(initialFormState);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Products Inventory</h1>
          <p className="text-sm text-gray-500">Manage your store's devices and details.</p>
        </div>
        {!showAddForm && (
            <button 
                onClick={() => setShowAddForm(true)}
                className="btn-primary"
            >
                <Plus className="h-5 w-5" />
                Add Product
            </button>
        )}
      </div>

      {showAddForm && (
        <div className="bg-white p-6 rounded-3xl shadow-sm border-2 border-blue-100 mb-8 animate-in fade-in slide-in-from-top-4 relative">
          <button onClick={cancelForm} className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600">
              <X size={24} />
          </button>
          
          <h2 className="text-xl font-bold mb-6 text-blue-600">
              {editingId ? 'Edit Product Unit' : 'Add New Product Arrival'}
          </h2>
          
          <form onSubmit={handleAddSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Model Name</label>
                    <input required type="text" className="input-field" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="iPhone 15 Pro" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Brand</label>
                    <input required type="text" className="input-field" value={formData.brand} onChange={e => setFormData({...formData, brand: e.target.value})} placeholder="Apple" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Storage</label>
                    <input required type="text" className="input-field" value={formData.storage} onChange={e => setFormData({...formData, storage: e.target.value})} placeholder="256GB" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Price (৳)</label>
                    <input required type="number" className="input-field" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} placeholder="155000" />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pb-6 border-b border-gray-100">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Condition</label>
                    <select className="input-field h-11" value={formData.condition} onChange={e => setFormData({...formData, condition: e.target.value})}>
                        <option value="new">New</option>
                        <option value="used">Used</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Battery Health (%)</label>
                    <input type="number" className="input-field" value={formData.batteryHealth} onChange={e => setFormData({...formData, batteryHealth: e.target.value})} placeholder="100" />
                </div>
                <div className="flex flex-col justify-center">
                    <label className="flex items-center gap-2 cursor-pointer select-none mt-4">
                        <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500" checked={formData.isNeverOpened} onChange={e => setFormData({...formData, isNeverOpened: e.target.checked})} />
                        <span className="text-sm font-medium text-gray-700">Never Opened</span>
                    </label>
                </div>
                <div className="flex flex-col justify-center">
                    <label className="flex items-center gap-2 cursor-pointer select-none mt-4">
                        <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500" checked={formData.isWaterproof} onChange={e => setFormData({...formData, isWaterproof: e.target.checked})} />
                        <span className="text-sm font-medium text-gray-700">Waterproof Guaranteed</span>
                    </label>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Image URL</label>
                    <input required type="url" className="input-field" value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} placeholder="https://..." />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Color</label>
                    <input required type="text" className="input-field" value={formData.color} onChange={e => setFormData({...formData, color: e.target.value})} placeholder="Natural Titanium" />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Marketing Description</label>
                    <textarea required className="input-field h-24 resize-none py-3" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="Short description for the home card..."></textarea>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Technical Specifications</label>
                    <textarea required className="input-field h-24 resize-none py-3" value={formData.specs} onChange={e => setFormData({...formData, specs: e.target.value})} placeholder="Internal specs (RAM, CPU, Cameras)..."></textarea>
                </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={cancelForm} className="btn-secondary px-8">Cancel</button>
                <button type="submit" className="btn-primary px-10">
                    {editingId ? 'Update Information' : 'Add Unit to Collection'}
                </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-500">
            <thead className="bg-gray-50 border-b border-gray-100 text-gray-700">
              <tr>
                <th className="px-6 py-4 font-semibold uppercase text-xs">Unit Info</th>
                <th className="px-6 py-4 font-semibold uppercase text-xs">Pricing & Condition</th>
                <th className="px-6 py-4 font-semibold uppercase text-xs">Verification</th>
                <th className="px-6 py-4 font-semibold uppercase text-xs text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.length === 0 ? (
                <tr><td colSpan="4" className="px-6 py-12 text-center text-gray-500 font-medium">No units found in your inventory. Start adding!</td></tr>
              ) : products.map(product => (
                <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl border border-gray-200 overflow-hidden bg-white flex-shrink-0 flex items-center justify-center p-1.5 shadow-sm">
                        <img src={product.image} alt="" className="w-full h-full object-contain" />
                      </div>
                      <div>
                        <div className="font-bold text-gray-900">{product.name}</div>
                        <div className="text-xs text-gray-400 font-medium">{product.brand} • {product.storage} • {product.color}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 tracking-tight">
                    <div className="font-bold text-blue-600">৳{product.price.toLocaleString()}</div>
                    <div className="mt-1 flex items-center gap-2">
                        <span className={`badge-${product.condition.toLowerCase()} capitalize`}>{product.condition}</span>
                        {product.condition === 'used' && (
                            <span className="flex items-center gap-1 text-[10px] font-bold text-green-600 uppercase">
                                <Battery className="h-3 w-3" /> {product.batteryHealth}%
                            </span>
                        )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-1.5">
                            <ShieldCheck className={`h-4 w-4 ${product.isNeverOpened ? 'text-green-500' : 'text-gray-300'}`} />
                            <span className={`text-[11px] font-semibold ${product.isNeverOpened ? 'text-gray-700' : 'text-gray-400'}`}>Never Opened</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <Droplets className={`h-4 w-4 ${product.isWaterproof ? 'text-blue-500' : 'text-gray-300'}`} />
                            <span className={`text-[11px] font-semibold ${product.isWaterproof ? 'text-gray-700' : 'text-gray-400'}`}>Waterproof</span>
                        </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => handleEdit(product)} className="p-2.5 text-blue-500 hover:bg-blue-50 rounded-xl transition-colors" title="Edit Unit">
                        <Edit className="h-4 w-4" />
                      </button>
                      <button onClick={() => handleDelete(product.id)} className="p-2.5 text-red-500 hover:bg-red-50 rounded-xl transition-colors" title="Delete Unit">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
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
