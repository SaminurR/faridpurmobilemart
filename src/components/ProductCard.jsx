import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Battery, Zap, Smartphone } from 'lucide-react';

export default function ProductCard({ product, onBuy }) {
  return (
    <div className="group animate-slide-up opacity-0 [animation-fill-mode:forwards] h-full">
      <div className="bg-white dark:bg-gray-900 rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 hover:-translate-y-2 flex flex-col h-full relative">
        <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-gray-50 dark:bg-gray-800 transition-colors">
           {/* Verification Overlay */}
           <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 pointer-events-none">
                <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm text-[10px] font-bold text-gray-700 dark:text-gray-300 shadow-sm border border-gray-100 dark:border-gray-700">
                    <Battery className="h-3 w-3 text-green-500" />
                    {product.batteryHealth}%
                </span>
                {product.isNeverOpened && (
                  <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg bg-blue-600/90 backdrop-blur-sm text-[10px] font-bold text-white shadow-sm">
                      <ShieldCheck className="h-3 w-3" />
                      Original
                  </span>
                )}
           </div>

          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-contain p-6 group-hover:scale-110 transition-transform duration-700"
          />
          
          <div className="absolute bottom-3 right-3 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
             <div className="p-2 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm">
                <Smartphone className="h-4 w-4 text-blue-600" />
             </div>
          </div>
        </Link>
        
        <div className="p-5 flex flex-col flex-1">
          <div className="flex justify-between items-start mb-2">
            <div>
                <Link to={`/product/${product.id}`}>
                    <h3 className="font-bold text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors line-clamp-1">{product.name}</h3>
                </Link>
                <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">{product.brand} • {product.storage}</p>
            </div>
            <span className="px-2 py-0.5 rounded-md text-[10px] font-black uppercase bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 border border-amber-100 dark:border-amber-800 transition-colors">
                Used
            </span>
          </div>
          
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 line-clamp-2 leading-relaxed italic">
            "{product.description}"
          </p>
          
          <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-50 dark:border-gray-800 transition-colors">
            <div className="flex flex-col">
                <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase">Fixed Price</span>
                <span className="text-xl font-black text-blue-600 dark:text-blue-400">৳{product.price.toLocaleString()}</span>
            </div>
            <button 
              onClick={() => onBuy(product)}
              className="p-3 bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 dark:hover:text-white rounded-2xl transition-all duration-300 shadow-sm"
              title="Add to Cart"
            >
              <Zap className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
