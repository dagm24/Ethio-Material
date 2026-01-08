
import React, { useState } from 'react';
import { PurchaseRequest, Material, RequestStatus } from '../types';
import { MATERIALS } from '../constants';

interface UserDashboardProps {
  requests: PurchaseRequest[];
  savedMaterials: string[];
}

const UserDashboard: React.FC<UserDashboardProps> = ({ requests, savedMaterials }) => {
  const [activeTab, setActiveTab] = useState<'requests' | 'history' | 'saved'>('requests');

  const getMaterial = (id: string) => MATERIALS.find(m => m.id === id);

  const StatusBadge = ({ status }: { status: RequestStatus }) => {
    const colors: Record<RequestStatus, string> = {
      [RequestStatus.PENDING]: 'bg-gray-100 text-gray-600',
      [RequestStatus.QUOTED]: 'bg-blue-100 text-blue-600',
      [RequestStatus.CONFIRMED]: 'bg-habesha-yellow/20 text-habesha-dark',
      [RequestStatus.IN_TRANSIT]: 'bg-habesha-green/10 text-habesha-green',
      [RequestStatus.DELIVERED]: 'bg-habesha-green text-white',
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-black uppercase ${colors[status]}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-black mb-2 text-habesha-dark">Buyer Dashboard</h1>
        <p className="text-gray-500">Track your construction material procurement in one place.</p>
      </div>

      <div className="flex space-x-8 border-b border-gray-200 mb-8 overflow-x-auto pb-1">
        {[
          { id: 'requests', label: 'Active Requests', icon: 'clock' },
          { id: 'history', label: 'Order History', icon: 'history' },
          { id: 'saved', label: 'Saved Materials', icon: 'heart' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center space-x-2 py-4 px-2 border-b-2 transition-all whitespace-nowrap ${
              activeTab === tab.id 
                ? 'border-habesha-green text-habesha-green font-bold' 
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <i className={`fas fa-${tab.icon}`}></i>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {activeTab === 'requests' && (
          requests.length > 0 ? (
            requests.map(req => {
              const mat = getMaterial(req.materialId);
              return (
                <div key={req.id} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-6 items-center">
                  <div className="w-full md:w-32 h-32 bg-gray-100 rounded-2xl overflow-hidden shrink-0">
                    <img src={mat?.photo} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow space-y-2 text-center md:text-left">
                    <div className="flex flex-col md:flex-row md:items-center gap-2">
                      <h3 className="font-bold text-lg">{mat?.nameEn}</h3>
                      <StatusBadge status={req.status} />
                    </div>
                    <p className="text-sm text-gray-500">Requested: {new Date(req.timestamp).toLocaleDateString()}</p>
                    <p className="text-sm"><span className="font-bold">Qty:</span> {req.quantity} • <span className="font-bold">Addr:</span> {req.address}</p>
                    {req.quotedPrice && (
                      <div className="mt-2 p-3 bg-habesha-yellow/10 border border-habesha-yellow/20 rounded-xl inline-block">
                        <span className="text-habesha-red font-black">Quote Received: {req.quotedPrice}</span>
                      </div>
                    )}
                  </div>
                  <div className="shrink-0 flex gap-2">
                    <button className="p-3 rounded-xl bg-gray-100 text-gray-600 hover:bg-gray-200">
                      <i className="fas fa-comment"></i>
                    </button>
                    {req.status === RequestStatus.QUOTED && (
                      <button className="px-6 py-3 rounded-xl bg-habesha-dark text-white font-bold hover:shadow-lg transition-all">
                        Pay & Confirm
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <EmptyState message="No active requests yet." />
          )
        )}

        {activeTab === 'history' && (
          <EmptyState message="Your delivered orders will appear here." />
        )}

        {activeTab === 'saved' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {savedMaterials.length > 0 ? savedMaterials.map(id => {
              const m = getMaterial(id);
              return m && (
                <div key={id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                  <img src={m.photo} className="w-full h-32 object-cover rounded-xl mb-3" />
                  <h4 className="font-bold truncate">{m.nameEn}</h4>
                  <p className="text-habesha-green font-bold text-sm mt-1">{m.priceRange}</p>
                </div>
              );
            }) : <EmptyState message="No saved materials." />}
          </div>
        )}
      </div>
    </div>
  );
};

const EmptyState = ({ message }: { message: string }) => (
  <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
    <i className="fas fa-folder-open text-3xl text-gray-300 mb-3"></i>
    <p className="text-gray-500 font-medium">{message}</p>
  </div>
);

export default UserDashboard;
