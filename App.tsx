
import React, { useState } from 'react';
import { Material, PurchaseRequest, User, RequestStatus } from './types.js';
import { MATERIALS } from './constants.js';
import Navbar from './components/Navbar.js';
import MaterialStore from './components/MaterialStore.js';
import MaterialDetail from './components/MaterialDetail.js';
import UserDashboard from './components/UserDashboard.js';
import SupplierDashboard from './components/SupplierDashboard.js';
import LiteVizTool from './components/LiteVizTool.js';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'store' | 'detail' | 'user' | 'supplier' | 'viz'>('store');
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>({
    id: 'user_1',
    name: 'Abebe Bekele',
    role: 'buyer',
    phone: '+251911223344'
  });
  const [requests, setRequests] = useState<PurchaseRequest[]>([]);
  const [savedMaterials, setSavedMaterials] = useState<string[]>([]);

  const handleMaterialClick = (material: Material) => {
    setSelectedMaterial(material);
    setCurrentPage('detail');
  };

  const handleRequestQuote = (materialId: string, quantity: string, address: string, message: string) => {
    if (!currentUser) return;
    const newRequest: PurchaseRequest = {
      id: Math.random().toString(36).substr(2, 9),
      materialId,
      userId: currentUser.id,
      supplierId: 'supplier_1',
      quantity,
      address,
      message,
      status: RequestStatus.PENDING,
      timestamp: Date.now()
    };
    setRequests([newRequest, ...requests]);
    alert('Quote request sent successfully!');
  };

  const handleUpdateStatus = (requestId: string, newStatus: RequestStatus, price?: string, photo?: string) => {
    setRequests(prev => prev.map(req => 
      req.id === requestId 
        ? { ...req, status: newStatus, quotedPrice: price || req.quotedPrice, deliveryPhoto: photo || req.deliveryPhoto } 
        : req
    ));
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'store':
        return <MaterialStore onMaterialClick={handleMaterialClick} />;
      case 'detail':
        return selectedMaterial ? (
          <MaterialDetail 
            material={selectedMaterial} 
            onBack={() => setCurrentPage('store')} 
            onRequest={handleRequestQuote}
          />
        ) : <MaterialStore onMaterialClick={handleMaterialClick} />;
      case 'user':
        return <UserDashboard requests={requests} savedMaterials={savedMaterials} />;
      case 'supplier':
        return <SupplierDashboard requests={requests} onUpdate={handleUpdateStatus} />;
      case 'viz':
        return <LiteVizTool />;
      default:
        return <MaterialStore onMaterialClick={handleMaterialClick} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        userRole={currentUser?.role}
        toggleRole={() => setCurrentUser(prev => prev ? ({ ...prev, role: prev.role === 'buyer' ? 'supplier' : 'buyer' }) : null)}
      />
      <main className="flex-grow container mx-auto px-4 py-8">
        {renderPage()}
      </main>
      <footer className="bg-habesha-dark text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center items-center space-x-2 mb-6">
            <div className="w-8 h-8 bg-habesha-yellow rounded-lg flex items-center justify-center">
              <i className="fas fa-cube text-habesha-dark"></i>
            </div>
            <span className="text-xl font-bold tracking-tighter">Ethio Material</span>
          </div>
          <p className="text-slate-500 text-sm mb-6 max-w-md mx-auto">Providing professional-grade construction assets and procurement tools for the Ethiopian market.</p>
          <div className="flex justify-center space-x-6 text-xs font-bold uppercase tracking-widest text-slate-400">
            <span className="flex items-center"><i className="fas fa-check-circle text-habesha-green mr-2"></i> Quality</span>
            <span className="flex items-center"><i className="fas fa-shield-alt text-habesha-yellow mr-2"></i> Trust</span>
            <span className="flex items-center"><i className="fas fa-map-marker-alt text-habesha-red mr-2"></i> Local</span>
          </div>
          <p className="mt-8 text-[10px] text-slate-600 uppercase tracking-widest">© 2024 Ethio Material. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
