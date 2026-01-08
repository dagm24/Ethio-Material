
import React, { useState, useMemo } from 'react';
import { Material, PurchaseRequest, User, RequestStatus } from './types';
import { MATERIALS } from './constants';
import Navbar from './components/Navbar';
import MaterialStore from './components/MaterialStore';
import MaterialDetail from './components/MaterialDetail';
import UserDashboard from './components/UserDashboard';
import SupplierDashboard from './components/SupplierDashboard';
import LiteVizTool from './components/LiteVizTool';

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
      supplierId: 'supplier_1', // Mock supplier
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

  const toggleSaveMaterial = (id: string) => {
    setSavedMaterials(prev => prev.includes(id) ? prev.filter(mid => mid !== id) : [...prev, id]);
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
    <div className="min-h-screen flex flex-col">
      <Navbar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        userRole={currentUser?.role}
        toggleRole={() => setCurrentUser(prev => prev ? ({ ...prev, role: prev.role === 'buyer' ? 'supplier' : 'buyer' }) : null)}
      />
      <main className="flex-grow container mx-auto px-4 py-8">
        {renderPage()}
      </main>
      <footer className="bg-habesha-dark text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-2">© 2024 HabeshaBuild Construction Material Hub</p>
          <div className="flex justify-center space-x-4">
            <span className="text-habesha-green"><i className="fas fa-circle"></i> Quality</span>
            <span className="text-habesha-yellow"><i className="fas fa-circle"></i> Trust</span>
            <span className="text-habesha-red"><i className="fas fa-circle"></i> Ethiopia</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
