
import React, { useState } from 'react';
import { PurchaseRequest, RequestStatus } from '../types.js';
import { MATERIALS } from '../constants.js';

interface SupplierDashboardProps {
  requests: PurchaseRequest[];
  onUpdate: (id: string, status: RequestStatus, price?: string, photo?: string) => void;
}

const SupplierDashboard: React.FC<SupplierDashboardProps> = ({ requests, onUpdate }) => {
  const [quoteInputs, setQuoteInputs] = useState<Record<string, string>>({});

  const handleQuoteSubmit = (id: string) => {
    const price = quoteInputs[id];
    if (!price) return;
    onUpdate(id, RequestStatus.QUOTED, price);
    setQuoteInputs(prev => ({ ...prev, [id]: '' }));
  };

  const getMaterial = (id: string) => MATERIALS.find(m => m.id === id);

  return (
    <div className="max-w-5xl mx-auto animate-fadeIn">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-4xl font-extrabold text-habesha-dark tracking-tight">Supplier Hub</h1>
          <p className="text-slate-500 mt-2 font-medium">Manage B2B quote requests from architectural firms.</p>
        </div>
      </div>

      <div className="space-y-6">
        {requests.length > 0 ? requests.map(req => {
          const mat = getMaterial(req.materialId);
          return (
            <div key={req.id} className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
              <div className="flex items-center space-x-4">
                <img src={mat?.photo} className="w-16 h-16 rounded-2xl object-cover shadow-md" />
                <div>
                  <h4 className="font-extrabold text-slate-900">{mat?.nameEn}</h4>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Ref: {req.id}</p>
                </div>
              </div>
              <div className="text-sm font-medium text-slate-600">
                <p><span className="font-black text-slate-900">Qty:</span> {req.quantity}</p>
                <p className="truncate mt-1"><span className="font-black text-slate-900">Address:</span> {req.address}</p>
              </div>
              <div className="flex flex-col gap-2">
                {req.status === RequestStatus.PENDING ? (
                  <>
                    <input 
                      type="text" 
                      placeholder="Total ETB Price..." 
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-habesha-yellow font-bold text-sm"
                      value={quoteInputs[req.id] || ''}
                      onChange={e => setQuoteInputs({ ...quoteInputs, [req.id]: e.target.value })}
                    />
                    <button onClick={() => handleQuoteSubmit(req.id)} className="w-full py-3 bg-habesha-yellow text-habesha-dark font-black rounded-xl text-xs uppercase shadow-lg shadow-habesha-yellow/20">Send Quote</button>
                  </>
                ) : (
                  <div className="text-center p-3 bg-slate-50 rounded-xl">
                    <span className="text-[10px] font-black uppercase text-habesha-green tracking-widest">{req.status}</span>
                  </div>
                )}
              </div>
            </div>
          );
        }) : (
          <div className="text-center py-32 bg-white rounded-[3rem] border border-slate-100">
            <i className="fas fa-inbox text-4xl text-slate-100 mb-6"></i>
            <p className="text-slate-400 font-bold">No incoming requests at the moment.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SupplierDashboard;
