import React, { useState } from 'react';

interface SidebarProps {
  activeModule: string;
  setActiveModule: (module: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeModule, setActiveModule }) => {
  const [collapsed, setCollapsed] = useState(false);

  const modules = [
    { id: 'dashboard', name: 'Dashboard', icon: '📊' },
    { id: 'inventory', name: 'Inventory', icon: '📦' },
    { id: 'sales', name: 'Sales', icon: '💰' },
    { id: 'purchases', name: 'Purchases', icon: '🛒' },
    { id: 'finance', name: 'Finance', icon: '💳' },
    { id: 'crm', name: 'CRM', icon: '👥' },
    { id: 'reports', name: 'Reports', icon: '📈' },
    { id: 'settings', name: 'Settings', icon: '⚙️' },
  ];

  return (
    <div className={`bg-slate-800 text-white transition-all duration-300 ${collapsed ? 'w-16' : 'w-64'} min-h-screen`}>
      <div className="p-4 flex items-center justify-between border-b border-slate-700">
        {!collapsed && <h1 className="text-xl font-bold">ERP System</h1>}
        <button onClick={() => setCollapsed(!collapsed)} className="p-2 hover:bg-slate-700 rounded">
          {collapsed ? '→' : '←'}
        </button>
      </div>
      <nav className="p-2">
        {modules.map(module => (
          <button
            key={module.id}
            onClick={() => setActiveModule(module.id)}
            className={`w-full text-left p-3 rounded mb-1 transition ${
              activeModule === module.id ? 'bg-blue-600' : 'hover:bg-slate-700'
            }`}
          >
            <span className="mr-3">{module.icon}</span>
            {!collapsed && <span>{module.name}</span>}
          </button>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
