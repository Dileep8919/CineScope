import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { categories } from '../data/newsData';

const CategoryFilter = () => {
  const { selectedCategory, setSelectedCategory } = useLanguage();

  return (
    <section className="py-8 bg-cinema-dark/30 sticky top-20 z-40 backdrop-blur-sm border-b border-cinema-gold/10">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-white">Filter by Category</h2>
        </div>
        
        {/* Desktop - Horizontal scroll */}
        <div className="hidden md:flex overflow-x-auto space-x-3 pb-2 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium whitespace-nowrap transition-all ${
                selectedCategory === category.id
                  ? 'bg-cinema-gold text-cinema-dark shadow-lg shadow-cinema-gold/30'
                  : 'bg-cinema-darker text-gray-300 hover:bg-cinema-gold/20 border border-cinema-gold/20'
              }`}
            >
              <span className="text-lg">{category.icon}</span>
              <span>{category.name}</span>
            </button>
          ))}
        </div>

        {/* Mobile - Grid */}
        <div className="md:hidden grid grid-cols-2 gap-3">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex flex-col items-center justify-center p-4 rounded-xl font-medium transition-all ${
                selectedCategory === category.id
                  ? 'bg-cinema-gold text-cinema-dark shadow-lg'
                  : 'bg-cinema-darker text-gray-300 border border-cinema-gold/20'
              }`}
            >
              <span className="text-2xl mb-1">{category.icon}</span>
              <span className="text-sm text-center">{category.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryFilter;

