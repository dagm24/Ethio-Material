
import React, { useState } from 'react';
import { PurchaseRequest, RequestStatus } from '../types';
import { MATERIALS } from '../constants';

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
    <div className="max-w-5xl mx-auto">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-black text-habesha-dark">Supplier Portal</h1>
          <p className="text-gray-500">Manage your incoming quotes and active deliveries.</p>
        </div>
        <div className="bg-habesha-green text-white px-6 py-3 rounded-2xl flex items-center space-x-4">
          <div className="text-center">
            <p className="text-[10px] uppercase font-black opacity-80">Pending Quotes</p>
            <p className="text-xl font-black">{requests.filter(r => r.status === RequestStatus.PENDING).length}</p>
          </div>
          <div className="h-8 w-px bg-white/20"></div>
          <div className="text-center">
            <p className="text-[10px] uppercase font-black opacity-80">Active Deliveries</p>
            <p className="text-xl font-black">{requests.filter(r => r.status === RequestStatus.IN_TRANSIT).length}</p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-xl font-black flex items-center space-x-2">
          <span className="w-2 h-2 bg-habesha-red rounded-full"></span>
          <span>Incoming Quote Requests</span>
        </h2>
        
        {requests.length > 0 ? (
          requests.map(req => {
            const mat = getMaterial(req.materialId);
            return (
              <div key={req.id} className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <img src={mat?.photo} className="w-12 h-12 rounded-lg object-cover" />
                    <div>
                      <h4 className="font-bold leading-none">{mat?.nameEn}</h4>
                      <p className="text-xs text-gray-500 mt-1">Ref: #{req.id}</p>
                    </div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-xl text-sm">
                    <p><span className="font-bold">Quantity:</span> {req.quantity}</p>
                    <p className="mt-1"><span className="font-bold">Delivery:</span> {req.address}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-sm text-gray-600 italic">"{req.message || 'No message provided'}"</p>
                  <div className="flex items-center space-x-2 text-xs font-bold text-gray-400">
                    <i className="fas fa-user"></i>
                    <span>Request from Abebe B.</span>
                  </div>
                </div>

                <div className="flex flex-col justify-center space-y-3">
                  {req.status === RequestStatus.PENDING ? (
                    <div className="space-y-2">
                      <input 
                        type="text" 
                        placeholder="Enter Total Price (ETB)" 
                        className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-habesha-yellow"
                        value={quoteInputs[req.id] || ''}
                        onChange={e => setQuoteInputs({ ...quoteInputs, [req.id]: e.target.value })}
                      />
                      <button 
                        onClick={() => handleQuoteSubmit(req.id)}
                        className="w-full py-3 bg-habesha-yellow text-habesha-dark font-black rounded-xl hover:shadow-md transition-all text-sm"
                      >
                        SUBMIT QUOTE
                      </button>
                    </div>
                  ) : req.status === RequestStatus.CONFIRMED ? (
                    <button 
                      onClick={() => onUpdate(req.id, RequestStatus.IN_TRANSIT)}
                      className="w-full py-4 bg-habesha-green text-white font-black rounded-xl hover:shadow-md transition-all text-sm"
                    >
                      MARK AS IN TRANSIT
                    </button>
                  ) : req.status === RequestStatus.IN_TRANSIT ? (
                    <button 
                      onClick={() => onUpdate(req.id, RequestStatus.DELIVERED, undefined, 'https://picsum.photos/400/300')}
                      className="w-full py-4 bg-habesha-dark text-white font-black rounded-xl hover:shadow-md transition-all text-sm"
                    >
                      UPLOAD DELIVERY PROOF
                    </button>
                  ) : (
                    <div className="text-center p-4 bg-habesha-green/10 rounded-xl">
                      <span className="text-habesha-green font-black uppercase text-sm">Completed</span>
                    </div>
                  )}
                  
                  <button className="text-xs text-[#25D366] font-bold hover:underline flex items-center justify-center space-x-1">
                    <i className="fab fa-whatsapp"></i>
                    <span>Contact via WhatsApp</span>
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-gray-100">
            <i className="fas fa-inbox text-4xl text-gray-200 mb-4"></i>
            <p className="text-gray-400">No active requests found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SupplierDashboard;
