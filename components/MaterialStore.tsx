
import React, { useState, useMemo } from 'react';
import { MATERIALS, CATEGORIES, REGIONS } from '../constants';
import { Material } from '../types';

interface MaterialStoreProps {
  onMaterialClick: (m: Material) => void;
}

const MaterialStore: React.FC<MaterialStoreProps> = ({ onMaterialClick }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');
  const [region, setRegion] = useState('All');

  const filteredMaterials = useMemo(() => {
    return MATERIALS.filter(m => {
      const matchesSearch = 
        m.nameEn.toLowerCase().includes(searchTerm.toLowerCase()) || 
        m.nameAm.includes(searchTerm);
      const matchesCategory = category === 'All' || m.category === category;
      const matchesRegion = region === 'All' || m.region === region;
      return matchesSearch && matchesCategory && matchesRegion;
    });
  }, [searchTerm, category, region]);

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative bg-habesha-dark text-white rounded-[2.5rem] p-10 lg:p-16 overflow-hidden shadow-2xl shadow-slate-300">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-habesha-green/20 to-transparent"></div>
        <div className="relative z-10 max-w-4xl space-y-6">
          <div className="inline-flex items-center space-x-2 bg-white/10 px-4 py-1.5 rounded-full border border-white/10 text-xs font-bold tracking-widest text-habesha-yellow uppercase">
            <span className="w-2 h-2 bg-habesha-yellow rounded-full animate-pulse"></span>
            <span>Ethio Material Pro Network</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.1]">
            Standardize Your <br/>
            <span className="text-habesha-green">Supply Chain.</span>
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl font-medium leading-relaxed">
            Access verified architectural materials from across Ethiopia's regions. Professional-grade specifications, digital assets, and direct procurement.
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 pt-4">
            <div className="flex-grow relative group">
              <i className="fas fa-search absolute left-5 top-1/2 transform -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-habesha-green"></i>
              <input 
                type="text" 
                placeholder="Find timber, stone, concrete..." 
                className="w-full pl-14 pr-6 py-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 focus:bg-white focus:text-habesha-dark focus:ring-0 focus:outline-none transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select 
              className="bg-white/5 border border-white/10 text-white px-6 py-4 rounded-2xl font-bold focus:bg-white focus:text-habesha-dark transition-all cursor-pointer outline-none"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <select 
              className="bg-white/5 border border-white/10 text-white px-6 py-4 rounded-2xl font-bold focus:bg-white focus:text-habesha-dark transition-all cursor-pointer outline-none"
              value={region}
              onChange={(e) => setRegion(e.target.value)}
            >
              {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
        </div>
        <div className="absolute right-10 bottom-10 opacity-20 hidden lg:block">
          <i className="fas fa-drafting-compass text-[240px] text-habesha-green rotate-12"></i>
        </div>
      </section>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredMaterials.map(m => (
          <div 
            key={m.id} 
            className="group bg-white rounded-[2rem] overflow-hidden border border-slate-200 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            onClick={() => onMaterialClick(m)}
          >
            <div className="relative h-64 overflow-hidden">
              <img 
                src={m.photo} 
                alt={m.nameEn} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <span className="text-white text-xs font-bold tracking-widest uppercase">Click for Technical Specs</span>
              </div>
              {m.verified && (
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur shadow-xl text-habesha-dark px-3 py-1.5 rounded-full text-[10px] font-black flex items-center space-x-1.5 ring-1 ring-slate-100">
                  <i className="fas fa-shield-alt text-habesha-green"></i>
                  <span>VERIFIED</span>
                </div>
              )}
              <div className="absolute top-4 right-4 bg-habesha-dark/80 backdrop-blur text-white px-3 py-1.5 rounded-full text-[10px] font-bold">
                {m.region}
              </div>
            </div>
            <div className="p-7 space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold text-habesha-green uppercase tracking-wider">{m.category}</span>
                </div>
                <h3 className="font-extrabold text-xl text-slate-900 leading-tight">{m.nameEn}</h3>
                <p className="text-slate-400 text-sm font-medium">{m.nameAm}</p>
              </div>
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex-grow">
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Market Range</p>
                  <span className="text-habesha-dark font-extrabold text-xs sm:text-sm">{m.priceRange}</span>
                </div>
                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-habesha-dark group-hover:text-white transition-colors flex-shrink-0 ml-2">
                  <i className="fas fa-chevron-right text-xs"></i>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredMaterials.length === 0 && (
        <div className="text-center py-32 bg-slate-100/50 rounded-[3rem] border-2 border-dashed border-slate-200">
          <div className="w-20 h-20 bg-white rounded-3xl shadow-xl flex items-center justify-center mx-auto mb-6 text-slate-300">
            <i className="fas fa-box-open text-3xl"></i>
          </div>
          <h3 className="text-xl font-bold text-slate-900">No results found</h3>
          <p className="text-slate-500 mt-2">Try adjusting your filters or search keywords.</p>
        </div>
      )}
    </div>
  );
};

export default MaterialStore;
