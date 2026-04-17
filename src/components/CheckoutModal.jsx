import React, { useState } from 'react';
import { X, CheckCircle, Truck, ShieldCheck, MapPin } from 'lucide-react';
import { mockDb } from '../utils/mockDb';

export default function CheckoutModal({ product, onClose }) {
  const [step, setStep] = useState(1); // 1 = form, 2 = success
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    mockDb.addOrder({
      customerName: formData.name,
      customerPhone: formData.phone,
      address: formData.address,
      productId: product.id,
      productName: product.name,
      price: product.price,
      totalAmount: product.price
    });
    setStep(2);
  };

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {step === 1 ? (
          <>
            <div className="flex items-center justify-between p-5 border-b border-gray-100 bg-gray-50/50">
              <h2 className="text-lg font-bold text-gray-900">Complete Purchase</h2>
              <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="p-6">
              <div className="flex gap-4 mb-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
                <div className="w-16 h-16 bg-white rounded-lg p-2 overflow-hidden flex-shrink-0 border border-blue-50">
                  <img src={product.image} alt={product.name} className="w-full h-full object-contain" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm leading-tight mb-1">{product.name}</h3>
                  <p className="text-blue-600 font-bold mb-1">৳{product.price.toLocaleString()}</p>
                  <p className="text-xs text-blue-600/80 bg-blue-100 inline-block px-1.5 py-0.5 rounded font-medium">Cash on Delivery</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Enter your full name"
                    className="input-field" 
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
                  <input 
                    required
                    type="tel" 
                    placeholder="01XXXXXXXXX"
                    className="input-field" 
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Delivery Address</label>
                  <textarea 
                    required
                    placeholder="Inside Faridpur Sadar or outside?"
                    className="input-field min-h-[80px] resize-none" 
                    value={formData.address}
                    onChange={e => setFormData({...formData, address: e.target.value})}
                  />
                </div>
                
                <div className="pt-2">
                  <button type="submit" className="btn-primary w-full justify-center text-base py-3">
                    Confirm Order
                  </button>
                </div>
              </form>
            </div>
          </>
        ) : (
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-green-50">
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Order Confirmed!</h2>
            <p className="text-gray-500 mb-6">Thank you for your purchase. We will contact you shortly to verify your order.</p>
            
            <div className="bg-gray-50 rounded-xl p-4 mb-6 text-left border border-gray-100">
                <div className="flex items-start gap-3 mb-3">
                    <Truck className="h-5 w-5 text-blue-500 mt-0.5" />
                    <div>
                        <p className="text-sm font-semibold text-gray-900">Fast Delivery</p>
                        <p className="text-xs text-gray-500">Usually within 24 hours inside Faridpur.</p>
                    </div>
                </div>
                <div className="flex items-start gap-3">
                    <ShieldCheck className="h-5 w-5 text-green-500 mt-0.5" />
                    <div>
                        <p className="text-sm font-semibold text-gray-900">Cash on Delivery</p>
                        <p className="text-xs text-gray-500">Pay safely when the product arrives.</p>
                    </div>
                </div>
            </div>

            <button onClick={onClose} className="btn-secondary w-full justify-center">
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
