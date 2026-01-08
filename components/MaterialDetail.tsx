
import React, { useState } from 'react';
import { Material } from '../types';

interface MaterialDetailProps {
  material: Material;
  onBack: () => void;
  onRequest: (id: string, qty: string, addr: string, msg: string) => void;
}

const MaterialDetail: React.FC<MaterialDetailProps> = ({ material, onBack, onRequest }) => {
  const [showQuoteForm, setShowQuoteForm] = useState(false);
  const [formData, setFormData] = useState({ quantity: '', address: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onRequest(material.id, formData.quantity, formData.address, formData.message);
    setShowQuoteForm(false);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fadeIn">
      <button onClick={onBack} className="flex items-center space-x-2 text-habesha-green font-bold hover:underline mb-4">
        <i className="fas fa-arrow-left"></i>
        <span>Back to Market</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Photo Section */}
        <div className="space-y-4">
          <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl group relative cursor-zoom-in border border-slate-200">
            <img 
              src={material.photo} 
              alt={material.nameEn} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-125"
            />
            <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
              <i className="fas fa-search-plus text-white text-4xl"></i>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {/* Show current material as the first thumbnail */}
            <div className="aspect-square rounded-xl overflow-hidden border-2 border-habesha-yellow cursor-pointer shadow-sm">
              <img src={material.photo} className="w-full h-full object-cover" />
            </div>
            {/* Other angles (using variation of main URL or placeholders if no others provided) */}
            <div className="aspect-square rounded-xl overflow-hidden border-2 border-transparent hover:border-habesha-yellow cursor-pointer bg-slate-50 flex items-center justify-center">
              <i className="fas fa-image text-slate-200"></i>
            </div>
            <div className="aspect-square rounded-xl overflow-hidden border-2 border-transparent hover:border-habesha-yellow cursor-pointer bg-slate-50 flex items-center justify-center">
              <i className="fas fa-image text-slate-200"></i>
            </div>
            <div className="aspect-square rounded-xl overflow-hidden border-2 border-transparent hover:border-habesha-yellow cursor-pointer bg-slate-50 flex items-center justify-center">
              <i className="fas fa-image text-slate-200"></i>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="bg-habesha-green/10 text-habesha-green px-3 py-1 rounded-full text-[10px] font-black tracking-wider uppercase">
                {material.category}
              </span>
              {material.verified && (
                <span className="bg-amber-50 text-amber-600 border border-amber-100 px-3 py-1 rounded-full text-[10px] font-black">
                  <i className="fas fa-check-circle mr-1"></i> VERIFIED SOURCE
                </span>
              )}
            </div>
            <h1 className="text-4xl font-extrabold text-slate-900 leading-tight">{material.nameEn}</h1>
            <p className="text-2xl font-bold text-slate-400 font-amharic">{material.nameAm}</p>
          </div>

          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-habesha-dark text-2xl font-black">{material.priceRange}</p>
                <p className="text-slate-500 text-xs mt-1 font-medium italic">Estimated current market range in {material.region}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Availability</p>
                <p className="text-habesha-green font-bold">In Stock</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button 
              onClick={() => setShowQuoteForm(true)}
              className="w-full py-4 bg-habesha-dark text-white rounded-2xl font-black text-lg hover:bg-black transition-all shadow-xl active:scale-95"
            >
              REQUEST QUOTE
            </button>
            <a 
              href={`https://wa.me/251911223344?text=Hi, I am interested in ${material.nameEn} from Ethio Material`}
              target="_blank"
              className="w-full py-4 bg-[#25D366] text-white rounded-2xl font-black text-lg hover:bg-[#1ebd59] transition-all shadow-xl flex items-center justify-center space-x-2 active:scale-95"
            >
              <i className="fab fa-whatsapp text-2xl"></i>
              <span>CONTACT SUPPLIER</span>
            </a>
          </div>

          <div className="space-y-4 pt-6 border-t border-slate-100">
            <h3 className="font-extrabold text-slate-900 text-lg uppercase tracking-tight">Material Overview</h3>
            <div className="space-y-4 text-slate-600 leading-relaxed font-medium">
              <p>{material.descriptionEn}</p>
              <p className="text-slate-400 border-l-4 border-slate-200 pl-4 italic">{material.descriptionAm}</p>
            </div>
          </div>

          <div className="pt-6">
            <h3 className="font-extrabold text-slate-900 text-lg mb-4 uppercase tracking-tight">Technical Data</h3>
            <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
              <table className="w-full text-left text-sm">
                <tbody>
                  {Object.entries(material.specs).map(([key, val]) => (
                    <tr key={key} className="border-b border-slate-50 last:border-none hover:bg-slate-50/50 transition-colors">
                      <td className="p-4 font-bold text-slate-400 capitalize bg-slate-50/30 w-1/3">{key.replace(/([A-Z])/g, ' $1')}</td>
                      <td className="p-4 font-extrabold text-slate-900">{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="pt-6">
            <h3 className="font-extrabold text-slate-900 text-lg mb-4 uppercase tracking-tight">Digital Assets</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button className="flex items-center justify-center space-x-2 bg-slate-100 hover:bg-slate-200 px-4 py-3 rounded-xl transition-all font-bold text-xs group">
                <i className="fas fa-cube text-habesha-dark group-hover:rotate-12 transition-transform"></i>
                <span>Revit Model</span>
              </button>
              <button className="flex items-center justify-center space-x-2 bg-slate-100 hover:bg-slate-200 px-4 py-3 rounded-xl transition-all font-bold text-xs group">
                <i className="fas fa-vector-square text-habesha-green group-hover:scale-110 transition-transform"></i>
                <span>SketchUp</span>
              </button>
              <button className="flex items-center justify-center space-x-2 bg-slate-100 hover:bg-slate-200 px-4 py-3 rounded-xl transition-all font-bold text-xs group">
                <i className="fas fa-image text-habesha-yellow group-hover:-rotate-12 transition-transform"></i>
                <span>Texture Map</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Quote Request Modal */}
      {showQuoteForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-md" onClick={() => setShowQuoteForm(false)}></div>
          <div className="relative bg-white w-full max-w-md rounded-[2.5rem] p-10 shadow-2xl animate-popIn">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-black text-slate-900">Request Quote</h2>
              <button onClick={() => setShowQuoteForm(false)} className="text-slate-400 hover:text-habesha-red">
                <i className="fas fa-times text-xl"></i>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-1">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Order Quantity</label>
                <input 
                  required
                  placeholder="e.g., 200 sqm"
                  type="text" 
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-habesha-dark focus:bg-white outline-none transition-all font-bold"
                  value={formData.quantity}
                  onChange={e => setFormData({...formData, quantity: e.target.value})}
                />
              </div>
              <div className="space-y-1">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Delivery Site Address</label>
                <input 
                  required
                  placeholder="Street, City, Region"
                  type="text" 
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-habesha-dark focus:bg-white outline-none transition-all font-bold"
                  value={formData.address}
                  onChange={e => setFormData({...formData, address: e.target.value})}
                />
              </div>
              <div className="space-y-1">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Special Requirements</label>
                <textarea 
                  placeholder="Mention custom cutting or specific delivery times..."
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-habesha-dark focus:bg-white outline-none transition-all font-bold min-h-[120px]"
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>
              <div className="pt-4 flex flex-col space-y-3">
                <button 
                  type="submit" 
                  className="w-full py-5 bg-habesha-dark text-white font-black rounded-2xl shadow-xl shadow-slate-200 hover:bg-black transition-all active:scale-95"
                >
                  SEND OFFICIAL REQUEST
                </button>
                <p className="text-[10px] text-center text-slate-400 font-bold uppercase tracking-widest">Supplier will respond within 24 hours</p>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MaterialDetail;
