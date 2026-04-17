import React from 'react';
import { Truck, ShieldCheck, Heart, RotateCcw, Clock } from 'lucide-react';

export default function TrustSection() {
  const features = [
    {
      icon: <Truck className="h-6 w-6" />,
      title: "Fast Delivery",
      desc: "Within 24 hours in Faridpur Sadar.",
      color: "text-blue-600 bg-blue-50 dark:bg-blue-900/30"
    },
    {
      icon: <ShieldCheck className="h-6 w-6" />,
      title: "50+ Point Check",
      desc: "Every used phone is rigorously tested.",
      color: "text-green-600 bg-green-50 dark:bg-green-900/30"
    },
    {
      icon: <RotateCcw className="h-6 w-6" />,
      title: "Easy Replacement",
      desc: "7-day replacement guarantee on all units.",
      color: "text-purple-600 bg-purple-50 dark:bg-purple-900/30"
    },
    {
      icon: <Heart className="h-6 w-6" />,
      title: "Trusted Service",
      desc: "5000+ happy customers in the region.",
      color: "text-red-600 bg-red-50 dark:bg-red-900/30"
    }
  ];

  return (
    <section className="py-16 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <div key={i} className="flex items-start gap-4 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 hover:shadow-xl hover:shadow-gray-200/40 dark:hover:shadow-none transition-all duration-300 animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
              <div className={`p-3 rounded-xl shrink-0 ${f.color}`}>
                {f.icon}
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-1">{f.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
