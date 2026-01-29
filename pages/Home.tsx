
import React from 'react';
import { Link } from 'react-router-dom';
import { MENU_ITEMS } from '../constants';

const Home: React.FC = () => {
  const featured = MENU_ITEMS.slice(0, 3);

  return (
    <div className="animate-in fade-in duration-1000">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 scale-105 animate-pulse duration-[8s]">
          <img 
            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover brightness-[0.45]"
            alt="Atmospheric bar scene"
          />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl">
          <span className="text-[#C5A059] text-xs font-bold tracking-[0.5em] uppercase mb-6 block animate-in slide-in-from-top duration-700">The Ultimate Gastronomic Journey</span>
          <h1 className="text-5xl md:text-8xl text-white font-bold mb-8 tracking-tighter leading-[0.9] serif">
            AESTHETIC <br/><span className="italic font-light text-[#FAF9F6]/90">CRAFTMANSHIP.</span>
          </h1>
          <p className="text-gray-300 text-base md:text-xl max-w-xl mx-auto mb-12 font-light tracking-wide leading-relaxed">
            Where every ingredient is a story and every plate is a masterpiece of modern technique.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              to="/menu" 
              className="w-full sm:w-auto bg-[#C5A059] hover:bg-white text-[#0C1B33] px-14 py-4 text-xs font-bold tracking-[0.25em] transition-all transform hover:-translate-y-1 uppercase shadow-xl"
            >
              Discover Menu
            </Link>
            <Link 
              to="/about" 
              className="w-full sm:w-auto border border-white/30 hover:border-white text-white px-14 py-4 text-xs font-bold tracking-[0.25em] transition-all uppercase backdrop-blur-sm"
            >
              Our Heritage
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Specials */}
      <section className="py-32 bg-white px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
            <div className="max-w-xl">
              <h2 className="text-xs font-bold tracking-[0.4em] text-[#C5A059] mb-4 uppercase">The Season's Best</h2>
              <h3 className="text-4xl md:text-6xl text-[#0C1B33] font-bold serif leading-tight">Curated Chef's Selection</h3>
            </div>
            <Link to="/menu" className="text-xs font-bold tracking-[0.2em] border-b-2 border-[#C5A059] pb-2 hover:text-[#C5A059] transition-all uppercase">
              View Full Menu
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {featured.map((item) => (
              <div key={item.id} className="group cursor-pointer">
                <div className="aspect-[4/5] overflow-hidden mb-8 relative shadow-2xl">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="bg-white/90 backdrop-blur px-3 py-1 text-[10px] font-bold tracking-widest text-[#0C1B33] uppercase">
                      {item.category}
                    </span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <h4 className="text-2xl font-bold serif text-[#0C1B33]">{item.name}</h4>
                    <span className="text-[#C5A059] font-bold">${item.price}</span>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="bg-[#0C1B33] py-32 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#C5A059]/5 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-10 order-2 lg:order-1">
            <h2 className="text-xs font-bold tracking-[0.5em] text-[#C5A059] uppercase">Philosophy</h2>
            <h3 className="text-5xl md:text-7xl serif italic leading-[1.1]">Where tradition <br/> meets the future.</h3>
            <p className="text-gray-400 text-lg leading-relaxed font-light max-w-lg">
              We operate at the intersection of classical French discipline and contemporary global inspiration. Each plate is a balanced ecosystem of texture, temperature, and taste.
            </p>
            <div className="pt-4">
               <Link to="/about" className="inline-flex items-center group">
                 <span className="text-sm font-bold tracking-[0.2em] uppercase border-b border-[#C5A059] pb-1 group-hover:pr-4 transition-all">Explore Our Roots</span>
                 <span className="text-[#C5A059] ml-2 transform group-hover:translate-x-2 transition-transform">→</span>
               </Link>
            </div>
          </div>
          <div className="relative order-1 lg:order-2">
            <div className="absolute -top-6 -left-6 w-24 h-24 border-t-2 border-l-2 border-[#C5A059]"></div>
            <img 
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1200" 
              className="shadow-2xl brightness-90 hover:brightness-100 transition-all duration-700"
              alt="Art of plating"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
