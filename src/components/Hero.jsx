import React from 'react';
import { ArrowRight, Smartphone, ShieldCheck, Zap, Star } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative bg-white dark:bg-gray-900 overflow-hidden border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="relative z-10 pb-8 bg-white dark:bg-gray-900 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32 pt-10 sm:pt-16 transition-colors duration-300">
          <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
            <div className="sm:text-center lg:text-left animate-slide-up">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-sm font-semibold mb-6 animate-pulse">
                <Star className="h-4 w-4" /> Faridpur's #1 Certified Used Phone Store
              </span>
              <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 dark:text-white sm:text-5xl md:text-6xl max-w-xl">
                <span className="block xl:inline">Premium devices.</span>{' '}
                <span className="block text-blue-600 xl:inline animate-fade-in delay-200">Pre-owned prices.</span>
              </h1>
              <p className="mt-3 text-base text-gray-500 dark:text-gray-400 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0 animate-fade-in delay-300">
                Discover the best collection of verified used iPhones and Androids in Faridpur. Every unit is tested across 50+ checkpoints for your peace of mind.
              </p>
              <div className="mt-8 sm:flex sm:justify-center lg:justify-start gap-4 animate-fade-in delay-300">
                <button 
                  onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                  className="btn-primary w-full sm:w-auto justify-center text-lg px-8 py-3 shadow-lg shadow-blue-500/30 font-bold group"
                >
                  Browse Collection 
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <div className="mt-3 sm:mt-0">
                  <div className="flex items-center justify-center gap-2 px-6 py-3 w-full sm:w-auto text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                    <ShieldCheck className="h-5 w-5 text-green-500" />
                    <span className="font-medium">100% Quality Check</span>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2 bg-blue-50 dark:bg-gray-800 overflow-hidden animate-fade-in">
        <img
          className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full opacity-90 dark:opacity-70 scale-105 hover:scale-110 transition-transform duration-1000"
          src="https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&q=80&w=1600"
          alt="Premium collection of used iPhones"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white dark:from-gray-900 to-transparent lg:w-32 transition-colors duration-300"></div>
      </div>
    </div>
  );
}
