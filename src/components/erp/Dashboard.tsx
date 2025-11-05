import React from 'react';
import KPICard from './KPICard';

const Dashboard: React.FC = () => {
  const kpis = [
    { title: 'Total Revenue', value: '$124,500', change: '12.5%', isPositive: true, icon: '💵' },
    { title: 'Total Expenses', value: '$78,200', change: '3.2%', isPositive: false, icon: '💸' },
    { title: 'Net Profit', value: '$46,300', change: '18.7%', isPositive: true, icon: '📈' },
    { title: 'Pending Orders', value: '34', change: '5.4%', isPositive: true, icon: '📋' },
    { title: 'Low Stock Items', value: '8', change: '2', isPositive: false, icon: '⚠️' },
    { title: 'Overdue Invoices', value: '12', change: '4', isPositive: false, icon: '🔴' },
    { title: 'Active Customers', value: '456', change: '8.3%', isPositive: true, icon: '👥' },
    { title: 'Inventory Value', value: '$234K', change: '6.1%', isPositive: true, icon: '📦' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening with your business today.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {kpis.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {['New order #1234 received', 'Invoice #5678 paid', 'Low stock alert: Desk Lamp', 'New customer registered'].map((activity, i) => (
              <div key={i} className="flex items-center p-3 bg-gray-50 rounded">
                <span className="text-blue-600 mr-3">•</span>
                <span className="text-gray-700">{activity}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            {['New Invoice', 'Add Product', 'Create PO', 'Add Customer'].map((action, i) => (
              <button key={i} className="p-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold">
                {action}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
