
import React, { useState } from 'react';
import { PurchaseRequest, Material, RequestStatus } from '../types.js';
import { MATERIALS } from '../constants.js';

interface UserDashboardProps {
  requests: PurchaseRequest[];
  savedMaterials: string[];
}

const UserDashboard: React.FC<UserDashboardProps> = ({ requests, savedMaterials }) => {
  const [activeTab, setActiveTab] = useState<'requests' | 'history' | 'saved'>('requests');
  const getMaterial = (id: string) => MATERIALS.find(m => m.id === id);

  return (
    <div className="max-w-5xl mx-auto animate-fadeIn">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-habesha-dark tracking-tight">Personal Dashboard</h1>
        <p className="text-slate-500 mt-2 font-medium">Track your architectural procurement and saved assets.</p>
      </div>

      <div className="flex space-x-8 border-b border-slate-200 mb-10">
        {['requests', 'history', 'saved'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`pb-4 px-2 text-sm font-bold capitalize transition-all border-b-2 ${
              activeTab === tab ? 'border-habesha-green text-habesha-green' : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {activeTab === 'requests' && requests.map(req => {
          const mat = getMaterial(req.materialId);
          return (
            <div key={req.id} className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 flex items-center gap-6">
              <img src={mat?.photo} className="w-24 h-24 rounded-2xl object-cover" />
              <div className="flex-grow">
                <h3 className="font-extrabold text-lg text-slate-900">{mat?.nameEn}</h3>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">{req.status}</p>
                <div className="flex items-center space-x-4 mt-3 text-xs text-slate-500 font-bold">
                  <span>Qty: {req.quantity}</span>
                  <span>ID: #{req.id}</span>
                </div>
              </div>
              <button className="bg-slate-900 text-white px-6 py-3 rounded-xl text-xs font-black uppercase hover:bg-black transition-all">Details</button>
            </div>
          );
        })}
        {activeTab === 'requests' && requests.length === 0 && (
          <div className="text-center py-20 bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200">
            <p className="text-slate-400 font-bold">No active quote requests.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
