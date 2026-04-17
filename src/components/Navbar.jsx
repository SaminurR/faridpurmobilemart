import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Smartphone, ShoppingCart, User, Settings, Sun, Moon } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check initial preference
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    const isNowDark = document.documentElement.classList.toggle('dark');
    setIsDark(isNowDark);
    localStorage.theme = isNowDark ? 'dark' : 'light';
  };

  return (
    <nav className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 dark:border-gray-800 shadow-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Smartphone className="h-8 w-8 text-blue-600 animate-pulse" />
            <span className="font-bold text-xl tracking-tight text-gray-900 dark:text-white">
              Faridpur<span className="text-blue-600">Mobile</span>Mart
            </span>
          </Link>
          
          <div className="flex items-center gap-4 sm:gap-6">
            {!isAdmin ? (
              <>
                <Link to="/" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">Store</Link>
                
                <button 
                    onClick={toggleTheme}
                    className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300"
                    aria-label="Toggle Theme"
                >
                    {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                </button>

                <Link to="/admin/dashboard" className="flex items-center gap-1 bg-blue-50 dark:bg-blue-900/40 hover:bg-blue-100 dark:hover:bg-blue-900/60 px-3 py-1.5 rounded-lg text-sm font-medium text-blue-700 dark:text-blue-300 transition-colors">
                  <Settings className="h-4 w-4" />
                  Admin
                </Link>
              </>
            ) : (
              <>
                <button 
                    onClick={toggleTheme}
                    className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 transition-all"
                >
                    {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                </button>
                <Link to="/" className="flex items-center gap-1 text-gray-600 dark:text-gray-300 hover:text-blue-600 font-medium transition-colors">
                  <Smartphone className="h-4 w-4" />
                  View Store
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
