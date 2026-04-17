import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ChevronLeft, ShoppingBag, ShieldCheck, 
  Droplets, Battery, Cpu, Smartphone, 
  CheckCircle, Globe, Zap, MessageSquare,
  Calculator, Info
} from 'lucide-react';
import { mockDb } from '../utils/mockDb';
import CheckoutModal from '../components/CheckoutModal';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedProductForCheckout, setSelectedProductForCheckout] = useState(null);
  const [emiMonths, setEmiMonths] = useState(6);

  useEffect(() => {
    const data = mockDb.getProductById(id);
    if (data) {
      setProduct(data);
    }
  }, [id]);

  // Gallery images (simulated)
  const images = product ? [
    product.image,
    "https://images.unsplash.com/photo-1556656793-062ff987b50c?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&q=80&w=800"
  ] : [];

  // Auto-play Carousel
  useEffect(() => {
    if (images.length === 0) return;
    const timer = setInterval(() => {
      setActiveImageIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [images.length]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="text-center">
          <Smartphone className="h-12 w-12 text-gray-300 dark:text-gray-700 mx-auto mb-4 animate-pulse" />
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Product Not Found</h2>
          <Link to="/" className="text-blue-600 dark:text-blue-400 font-medium hover:text-blue-700 mt-2 inline-block transition-colors">
            Back to Store
          </Link>
        </div>
      </div>
    );
  }

  const monthlyPayment = Math.round(product.price / emiMonths);
  const whatsappMsg = encodeURIComponent(`Hi! I'm interested in the ${product.name} (৳${product.price.toLocaleString()}) available at Faridpur Mobile Mart. Can I see some real photos?`);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0c0f16] pb-20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link to="/" className="inline-flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors mb-8 group">
          <ChevronLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
          Back to Browse
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery Side */}
          <div className="space-y-6 animate-fade-in">
            <div className="bg-white dark:bg-gray-900 rounded-[2.5rem] p-10 border border-gray-100 dark:border-gray-800 shadow-sm flex items-center justify-center aspect-square overflow-hidden group transition-all duration-500">
              <img 
                src={images[activeImageIndex]} 
                alt={product.name} 
                className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700" 
              />
            </div>
            
            <div className="grid grid-cols-3 gap-4">
               {images.map((img, i) => (
                 <button 
                    key={i} 
                    onClick={() => setActiveImageIndex(i)}
                    className={`bg-white dark:bg-gray-900 rounded-3xl p-4 border transition-all duration-300 flex items-center justify-center aspect-square overflow-hidden ${
                        activeImageIndex === i 
                        ? 'border-blue-600 ring-2 ring-blue-500/20 opacity-100 scale-105' 
                        : 'border-gray-100 dark:border-gray-800 opacity-50 hover:opacity-80'
                    }`}
                 >
                    <img src={img} alt="" className="w-full h-full object-contain" />
                 </button>
               ))}
            </div>
          </div>

          {/* Info Side */}
          <div className="flex flex-col animate-slide-up">
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400">
                  Certified Pre-owned
                </span>
                <span className="text-sm font-medium text-gray-400 dark:text-gray-500">{product.brand} • Global Variant</span>
              </div>
              <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-2 leading-tight">
                {product.name}
              </h1>
              <div className="flex items-center gap-6 text-gray-500 dark:text-gray-400 mb-6 font-medium">
                <div className="flex items-center gap-1.5">
                    <Zap className="h-4 w-4 text-blue-500" />
                    {product.storage}
                </div>
                <div className="flex items-center gap-1.5">
                    <Globe className="h-4 w-4 text-gray-400" />
                    {product.color}
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Verification Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <div className="flex items-center gap-3 p-4 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm transition-colors">
                    <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl flex items-center justify-center shrink-0">
                        <Battery className="h-5 w-5" />
                    </div>
                    <div>
                        <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">Battery</p>
                        <p className="text-sm font-bold text-gray-900 dark:text-white">{product.batteryHealth}% Health</p>
                    </div>
                </div>

                <div className="flex items-center gap-3 p-4 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm transition-colors">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        product.isNeverOpened ? 'bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400' : 'bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                    }`}>
                        <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div>
                        <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">Internal</p>
                        <p className="text-sm font-bold text-gray-900 dark:text-white">{product.isNeverOpened ? 'Never Opened' : 'Fully Repaired'}</p>
                    </div>
                </div>

                <div className="flex items-center gap-3 p-4 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm transition-colors">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        product.isWaterproof ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' : 'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-600'
                    }`}>
                        <Droplets className="h-5 w-5" />
                    </div>
                    <div>
                        <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">Protection</p>
                        <p className="text-sm font-bold text-gray-900 dark:text-white">{product.isWaterproof ? 'Waterproof' : 'Not Tested'}</p>
                    </div>
                </div>
            </div>

            {/* EMI Calculator */}
            <div className="mb-8 p-6 bg-blue-50/50 dark:bg-blue-900/10 rounded-3xl border border-blue-100/50 dark:border-blue-900/30">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Calculator className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    <h3 className="font-bold text-gray-900 dark:text-white">EMI Calculator</h3>
                  </div>
                  <div className="flex gap-2">
                    {[3, 6, 12].map(m => (
                      <button 
                        key={m}
                        onClick={() => setEmiMonths(m)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                          emiMonths === m 
                            ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30' 
                            : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-100 dark:border-gray-700'
                        }`}
                      >
                        {m}M
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-2xl font-black text-gray-900 dark:text-white">৳{monthlyPayment.toLocaleString()}<span className="text-sm font-medium text-gray-500 dark:text-gray-400">/mo</span></p>
                    <p className="text-[10px] text-blue-600 dark:text-blue-400 font-bold uppercase mt-1 flex items-center gap-1">
                      <Info size={10} /> 0% Markup with select cards
                    </p>
                  </div>
                  <p className="text-xs text-gray-400 dark:text-gray-500 text-right">Estimate for {emiMonths} months</p>
                </div>
            </div>

            {/* Specs Table */}
            <div className="bg-gray-900 dark:bg-gray-800 text-white rounded-3xl p-8 mb-8 shadow-xl shadow-gray-200/50 dark:shadow-none transition-colors border border-transparent dark:border-gray-700">
                <div className="flex items-center gap-2 mb-6">
                    <Cpu className="h-6 w-6 text-blue-400" />
                    <h3 className="text-xl font-bold">Hardware Profile</h3>
                </div>
                <div className="space-y-4">
                    <div className="flex justify-between items-start border-b border-white/10 pb-3">
                        <span className="text-gray-400 text-sm">Official Specs</span>
                        <span className="text-right text-sm font-medium max-w-[200px] leading-tight">{product.specs}</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-white/10 pb-3">
                        <span className="text-gray-400 text-sm">Mart Verification</span>
                        <span className="text-sm font-medium flex items-center gap-1.5 text-blue-400">
                            <CheckCircle className="h-4 w-4" />
                            Pre-owned Premium Grade
                        </span>
                    </div>
                </div>
            </div>

            {/* Pricing and Action */}
            <div className="mt-auto pt-6 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="w-full sm:w-auto">
                   <p className="text-sm font-medium text-gray-400 dark:text-gray-500 mb-1">Final Price</p>
                   <p className="text-4xl font-extrabold text-blue-600 dark:text-blue-400">৳{product.price.toLocaleString()}</p>
                </div>
                <div className="flex gap-3 w-full sm:w-auto">
                  <a 
                    href={`https://wa.me/8801700000000?text=${whatsappMsg}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 h-14 bg-green-500 hover:bg-green-600 text-white rounded-2xl font-bold transition-all shadow-lg shadow-green-500/20"
                  >
                    <MessageSquare className="h-5 w-5 fill-white" />
                    Ask Info
                  </a>
                  <button 
                    onClick={() => setSelectedProductForCheckout(product)}
                    className="btn-primary flex-1 sm:flex-none h-14 px-10 text-lg justify-center shadow-xl shadow-blue-500/20"
                  >
                    <ShoppingBag className="h-5 w-5" />
                    Buy Now
                  </button>
                </div>
            </div>
          </div>
        </div>
      </div>

      {selectedProductForCheckout && (
        <CheckoutModal 
          product={selectedProductForCheckout} 
          onClose={() => setSelectedProductForCheckout(null)} 
        />
      )}
    </div>
  );
}
