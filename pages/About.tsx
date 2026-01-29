
import React from 'react';
import { RESTAURANT_INFO } from '../constants';

const About: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-1000">
      {/* About Hero */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1550966842-2849a2202768?auto=format&fit=crop&q=80&w=2000" 
          className="absolute inset-0 w-full h-full object-cover brightness-[0.4]"
          alt="Interior of Aura"
        />
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="text-6xl md:text-8xl text-white font-bold serif mb-6 tracking-tight">The Vision</h1>
          <div className="w-16 h-1 bg-[#C5A059] mx-auto mb-8"></div>
          <p className="text-gray-300 tracking-[0.4em] text-xs uppercase">Since 2012 | Excellence in every detail</p>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="py-32 max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <div className="sticky top-32">
            <span className="text-[#C5A059] text-[10px] font-bold tracking-[0.5em] uppercase mb-8 block">Our Narrative</span>
            <h2 className="text-5xl md:text-7xl serif text-[#0C1B33] leading-tight mb-12">Redefining the art of hostmanship.</h2>
            <div className="aspect-[4/3] overflow-hidden shadow-2xl">
               <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" alt="Detail" />
            </div>
          </div>
          
          <div className="pt-20 lg:pt-48 space-y-12">
            <p className="text-2xl text-[#0C1B33] font-light leading-relaxed italic border-l-4 border-[#C5A059] pl-10">
              "Fine dining is an intimate conversation between the land, the chef, and the guest."
            </p>
            <p className="text-gray-600 text-lg leading-loose font-light">
              Founded in the heart of the culinary district, Aura was established with a singular goal: to strip away the pretension of fine dining while preserving its uncompromising excellence. 
            </p>
            <p className="text-gray-600 text-lg leading-loose font-light">
              Chef Alexander Thorne spends months traveling each year to find the specific micro-producers that make our menu possible. From the salt harvested in remote coastal villages to the heirloom grains from family-owned farms, our pantry is a map of hidden treasures.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-12">
              <div className="space-y-4">
                <h4 className="text-xl font-bold serif text-[#0C1B33]">Global Soul</h4>
                <p className="text-sm text-gray-500 leading-relaxed">Inspired by the world's most vibrant culinary hubs.</p>
              </div>
              <div className="space-y-4">
                <h4 className="text-xl font-bold serif text-[#0C1B33]">Local Heart</h4>
                <p className="text-sm text-gray-500 leading-relaxed">Sourcing 90% of our ingredients within a 50-mile radius.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Practical Info Section */}
      <section className="bg-white py-32 border-t border-gray-50">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-20">
          {/* Hours Table */}
          <div className="lg:col-span-1 bg-[#0C1B33] text-white p-16 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
               <span className="text-9xl serif italic">A</span>
            </div>
            <h3 className="text-3xl font-bold serif mb-10 relative z-10">Visit Us</h3>
            <table className="w-full relative z-10">
              <tbody>
                {RESTAURANT_INFO.hours.map((h, i) => (
                  <tr key={i} className="border-b border-white/5">
                    <td className="py-6 text-[10px] font-bold tracking-[0.3em] uppercase">{h.day}</td>
                    <td className="py-6 text-right text-gray-400 text-xs tracking-widest">{h.hours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-16 text-center relative z-10">
              <button className="w-full bg-[#C5A059] text-[#0C1B33] px-10 py-4 text-xs font-bold tracking-[0.3em] hover:brightness-110 transition-all uppercase shadow-xl">
                Secure a Table
              </button>
            </div>
          </div>

          {/* Contact & Map */}
          <div className="lg:col-span-2 flex flex-col justify-center">
            <h3 className="text-4xl font-bold serif mb-12 text-[#0C1B33]">In the heart of the city.</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
              <div className="space-y-4">
                <h5 className="text-[10px] font-bold tracking-[0.4em] text-[#C5A059] uppercase">Our Address</h5>
                <p className="text-lg text-gray-600 font-light leading-relaxed">{RESTAURANT_INFO.address}</p>
              </div>
              <div className="space-y-4">
                <h5 className="text-[10px] font-bold tracking-[0.4em] text-[#C5A059] uppercase">Inquiries</h5>
                <p className="text-lg text-gray-600 font-light leading-relaxed">{RESTAURANT_INFO.phone}<br/>{RESTAURANT_INFO.email}</p>
              </div>
            </div>
            
            <div className="aspect-[21/9] bg-gray-50 relative group overflow-hidden border border-gray-100 shadow-inner">
               <img 
                 src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200" 
                 className="w-full h-full object-cover opacity-40 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000" 
                 alt="Our modern facade"
               />
               <div className="absolute inset-0 flex items-center justify-center bg-black/5 group-hover:bg-transparent transition-colors">
                 <button className="text-[10px] font-bold tracking-[0.5em] bg-white px-10 py-4 shadow-2xl uppercase hover:bg-[#C5A059] hover:text-white transition-all">Get Directions</button>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
