
import React, { useState, useMemo } from 'react';
import { MENU_ITEMS } from '../constants';
import { Category, MenuItem } from '../types';

const Menu: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState(100);

  const categories = ['All', ...Object.values(Category)];

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter(item => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPrice = item.price <= priceRange;
      return matchesCategory && matchesSearch && matchesPrice;
    });
  }, [selectedCategory, searchQuery, priceRange]);

  return (
    <div className="min-h-screen pb-32 animate-in fade-in duration-700">
      {/* Menu Header */}
      <div className="relative bg-[#0C1B33] text-white py-32 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover" alt="Ambience" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-bold serif mb-6 tracking-tight">The Gallery</h1>
          <div className="w-24 h-1 bg-[#C5A059] mx-auto mb-8"></div>
          <p className="text-gray-300 tracking-[0.3em] text-[10px] md:text-xs uppercase">Curated Seasonal Menu | Updated Weekly</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-20">
        {/* Filters */}
        <div className="flex flex-col gap-12 mb-24">
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat as any)}
                className={`px-8 py-3 text-[10px] font-bold tracking-[0.3em] transition-all border-b-2 uppercase ${
                  selectedCategory === cat 
                  ? 'border-[#C5A059] text-[#0C1B33]' 
                  : 'border-transparent text-gray-400 hover:text-gray-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end max-w-4xl mx-auto w-full">
            <div className="flex-1">
              <label className="block text-[9px] font-bold tracking-[0.25em] text-gray-400 mb-4 uppercase">Find a specific taste</label>
              <input 
                type="text" 
                placeholder="TRUFFLE, SCALLOP, WAGYU..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent border-b border-gray-200 px-0 py-4 text-sm focus:outline-none focus:border-[#C5A059] transition-colors uppercase tracking-widest placeholder:text-gray-300"
              />
            </div>
            
            <div className="w-full">
              <div className="flex justify-between items-center mb-4">
                <label className="text-[9px] font-bold tracking-[0.25em] text-gray-400 uppercase">Price Threshold</label>
                <span className="text-xs font-bold text-[#C5A059] tracking-widest">UP TO ${priceRange}</span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="100" 
                step="2"
                value={priceRange}
                onChange={(e) => setPriceRange(parseInt(e.target.value))}
                className="w-full h-[2px] bg-gray-100 rounded-lg appearance-none cursor-pointer accent-[#C5A059]"
              />
            </div>
          </div>
        </div>

        {/* Results */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-20 gap-x-12">
            {filteredItems.map((item) => (
              <div key={item.id} className="flex flex-col group animate-in zoom-in-95 duration-500">
                <div className="relative overflow-hidden aspect-[1/1] mb-8 shadow-sm">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 brightness-95 group-hover:brightness-100"
                  />
                  <div className="absolute inset-0 border-[1px] border-black/5 pointer-events-none"></div>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <h4 className="text-2xl font-bold serif group-hover:text-[#C5A059] transition-colors duration-300 leading-tight">{item.name}</h4>
                    <span className="text-lg font-light text-[#C5A059] italic ml-4">${item.price}</span>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed font-light">{item.description}</p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {item.tags.map(tag => (
                      <span key={tag} className="text-[8px] font-bold tracking-[0.2em] text-gray-400 border border-gray-100 px-3 py-1 uppercase rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-32 text-center border-2 border-dashed border-gray-100">
            <h3 className="text-2xl font-bold serif text-gray-400 mb-6">No matches for your refined taste.</h3>
            <button 
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); setPriceRange(100); }}
              className="text-[#C5A059] text-xs font-bold tracking-widest uppercase hover:underline"
            >
              Reset Selection
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;
