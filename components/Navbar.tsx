
import React from 'react';
import { APP_NAME } from '../constants';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: any) => void;
  userRole: string | undefined;
  toggleRole: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, setCurrentPage, userRole, toggleRole }) => {
  return (
    <nav className="glass border-b border-slate-200 sticky top-0 z-[60]">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => setCurrentPage('store')}>
          <div className="w-10 h-10 bg-habesha-dark rounded-xl flex items-center justify-center transition-transform group-hover:rotate-6 shadow-lg shadow-slate-200">
            <i className="fas fa-cube text-habesha-yellow"></i>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-extrabold tracking-tight text-habesha-dark leading-none">
              Ethio<span className="text-habesha-green">Material</span>
            </span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Premium Construction</span>
          </div>
        </div>

        <div className="hidden lg:flex items-center bg-slate-100/50 p-1 rounded-2xl border border-slate-200">
          <button 
            onClick={() => setCurrentPage('store')}
            className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${currentPage === 'store' ? 'bg-white text-habesha-dark shadow-sm' : 'text-slate-500 hover:text-habesha-dark'}`}
          >
            Marketplace
          </button>
          <button 
            onClick={() => setCurrentPage('viz')}
            className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${currentPage === 'viz' ? 'bg-white text-habesha-dark shadow-sm' : 'text-slate-500 hover:text-habesha-dark'}`}
          >
            LiteViz
          </button>
          <button 
            onClick={() => setCurrentPage(userRole === 'buyer' ? 'user' : 'supplier')}
            className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${(currentPage === 'user' || currentPage === 'supplier') ? 'bg-white text-habesha-dark shadow-sm' : 'text-slate-500 hover:text-habesha-dark'}`}
          >
            Dashboard
          </button>
        </div>

        <div className="flex items-center space-x-6">
          <button 
            onClick={toggleRole}
            className="hidden sm:block text-[11px] bg-slate-900 text-white px-4 py-2 rounded-xl border border-slate-800 font-bold hover:bg-habesha-dark transition-all shadow-md active:scale-95"
          >
            {userRole === 'buyer' ? 'BECOME SUPPLIER' : 'SWITCH TO BUYER'}
          </button>
          <div className="relative group cursor-pointer">
            <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-600 border-2 border-white shadow-sm overflow-hidden ring-2 ring-slate-100">
              {userRole === 'buyer' ? <i className="fas fa-user-tie"></i> : <i className="fas fa-building"></i>}
            </div>
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
