import React, { useState } from 'react';
import { useAppContext } from '@/contexts/AppContext';
import { useIsMobile } from '@/hooks/use-mobile';
import Sidebar from './erp/Sidebar';
import Dashboard from './erp/Dashboard';
import Inventory from './erp/Inventory';
import Sales from './erp/Sales';
import Purchases from './erp/Purchases';
import Finance from './erp/Finance';
import CRM from './erp/CRM';
import Reports from './erp/Reports';
import Settings from './erp/Settings';

const AppLayout: React.FC = () => {
  const { sidebarOpen, toggleSidebar } = useAppContext();
  const isMobile = useIsMobile();
  const [activeModule, setActiveModule] = useState('dashboard');

  const renderModule = () => {
    switch(activeModule) {
      case 'dashboard': return <Dashboard />;
      case 'inventory': return <Inventory />;
      case 'sales': return <Sales />;
      case 'purchases': return <Purchases />;
      case 'finance': return <Finance />;
      case 'crm': return <CRM />;
      case 'reports': return <Reports />;
      case 'settings': return <Settings />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar activeModule={activeModule} setActiveModule={setActiveModule} />
      
      <div className="flex-1 overflow-auto">
        <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
          <div className="px-6 py-4 flex items-center justify-between">
            <div className="flex items-center">
              <h2 className="text-2xl font-bold text-gray-900">ERP Management System</h2>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                <span className="text-xl">🔔</span>
              </button>
              <div className="flex items-center gap-3">
                <img 
                  src="https://d64gsuwffb70l.cloudfront.net/690b400aae5f07f420e57406_1762345028956_16c6626e.webp" 
                  alt="User" 
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <p className="text-sm font-semibold text-gray-900">Sarah Johnson</p>
                  <p className="text-xs text-gray-600">Administrator</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="p-6">
          {renderModule()}
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
