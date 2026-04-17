import React, { useState, useEffect, useMemo } from 'react';
import Hero from '../components/Hero';
import TrustSection from '../components/TrustSection';
import ProductCard from '../components/ProductCard';
import CheckoutModal from '../components/CheckoutModal';
import { mockDb } from '../utils/mockDb';
import { Search, Filter, Smartphone } from 'lucide-react';

export default function Storefront() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  // Filters
  const [search, setSearch] = useState('');
  const [brandFilter, setBrandFilter] = useState('');

  useEffect(() => {
    setProducts(mockDb.getProducts());
  }, []);

  const brands = useMemo(() => {
    const uniqueBrands = new Set(products.map(p => p.brand));
    return ['All', ...Array.from(uniqueBrands)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                            p.brand.toLowerCase().includes(search.toLowerCase());
      const matchesBrand = brandFilter && brandFilter !== 'All' ? p.brand === brandFilter : true;
      return matchesSearch && matchesBrand;
    });
  }, [products, search, brandFilter]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <Hero />
      <TrustSection />
      
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full" id="products">
        {/* Header & Filters */}
        <div className="bg-white dark:bg-gray-900 p-8 rounded-[2.5rem] shadow-sm border border-gray-100 dark:border-gray-800 mb-12 animate-slide-up">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Verified Inventory</h2>
              <p className="text-gray-500 dark:text-gray-400 mt-1 font-medium">Faridpur's most trusted used phone collection.</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <div className="relative w-full sm:w-80">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search model or brand..." 
                  className="input-field pl-12 h-14 bg-gray-50 dark:bg-gray-800 border-transparent dark:border-gray-700"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              
              <div className="flex items-center gap-3">
                <span className="hidden sm:block text-sm font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest ml-2">Brand:</span>
                <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-hide">
                    {brands.map(b => (
                        <button
                            key={b}
                            onClick={() => setBrandFilter(b)}
                            className={`px-6 py-3 rounded-2xl text-sm font-bold transition-all whitespace-nowrap ${
                                (brandFilter === b || (!brandFilter && b === 'All'))
                                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                                : 'bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                            }`}
                        >
                            {b}
                        </button>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-10">
            {filteredProducts.map((product, index) => (
              <div key={product.id} style={{ animationDelay: `${index * 100}ms` }}>
                <ProductCard 
                    product={product} 
                    onBuy={setSelectedProduct} 
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-900 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 p-20 text-center animate-fade-in shadow-sm">
            <Smartphone className="h-16 w-16 text-gray-200 dark:text-gray-800 mx-auto mb-6" />
            <h3 className="text-2xl font-black text-gray-900 dark:text-white">Sold out on this criteria</h3>
            <p className="text-gray-500 dark:text-gray-400 mt-2 max-w-xs mx-auto">Try another brand or search for something else. New stock arrives daily!</p>
            <button 
                onClick={() => { setSearch(''); setBrandFilter('All'); }}
                className="mt-8 text-blue-600 dark:text-blue-400 font-bold hover:underline"
            >
                View all inventory
            </button>
          </div>
        )}
      </main>

      <footer className="bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 py-16 mt-20 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-4">Faridpur<span className="text-blue-600">Mobile</span>Mart</h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto mb-10 font-medium">Faridpur's leading destination for certified pre-owned smartphones. Premium quality, local trust.</p>
            <div className="flex justify-center gap-8 mb-10 text-gray-400 dark:text-gray-600">
                <span className="font-bold">Locally Owned</span>
                <span className="font-bold">Verified Units</span>
                <span className="font-bold">24h Support</span>
            </div>
            <div className="text-xs text-gray-400 dark:text-gray-600 font-bold uppercase tracking-widest">
                &copy; {new Date().getFullYear()} Faridpur Mobile Mart. Precision in Pre-owned.
            </div>
        </div>
      </footer>

      {selectedProduct && (
        <CheckoutModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}
    </div>
  );
}
