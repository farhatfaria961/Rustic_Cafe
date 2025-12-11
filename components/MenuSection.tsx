import React, { useState, useMemo } from 'react';
import { MENU_ITEMS } from '../constants';
import { Category } from '../types';

const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all');

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return MENU_ITEMS;
    return MENU_ITEMS.filter(item => item.category === activeCategory);
  }, [activeCategory]);

  const categories: (Category | 'all')[] = ['all', 'starters', 'mains', 'desserts', 'drinks'];

  return (
    <section id="menu" className="py-20 px-4 md:px-8 bg-dark-900 relative overflow-hidden min-h-screen">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-600/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-gold-500 font-medium tracking-widest uppercase mb-2">Our Offerings</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-white font-bold">The Menu</h3>
          <div className="w-24 h-1 bg-gold-500 mx-auto mt-6"></div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-gold-500 text-dark-900 shadow-[0_0_15px_rgba(245,158,11,0.5)]'
                  : 'bg-dark-800 text-gray-400 hover:text-white hover:bg-dark-700 border border-dark-700'
              } capitalize`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div key={item.id} className="group bg-dark-800 rounded-xl overflow-hidden border border-dark-700 hover:border-gold-500/50 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                  {item.tags?.map(tag => (
                    <span key={tag} className="bg-dark-950/80 backdrop-blur text-gold-500 text-xs px-2 py-1 rounded font-bold uppercase tracking-wider">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
       
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-xl font-serif font-bold text-white group-hover:text-gold-400 transition-colors">
                    {item.name}
                  </h4>
                  <span className="text-gold-500 font-bold text-lg">${item.price}</span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-4 min-h-[40px]">
                  {item.description}
                </p>
                <button className="w-full py-3 border border-dark-600 rounded-lg text-sm text-gray-300 uppercase tracking-widest hover:bg-gold-500 hover:text-dark-950 hover:border-transparent transition-all duration-300">
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;