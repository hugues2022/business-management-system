import React from 'react';

const Reports: React.FC = () => {
  const reportCategories = [
    {
      title: 'Financial Reports',
      reports: ['Profit & Loss Statement', 'Balance Sheet', 'Cash Flow Statement', 'Tax Summary']
    },
    {
      title: 'Sales Reports',
      reports: ['Sales by Product', 'Sales by Customer', 'Sales Trends', 'Invoice Aging']
    },
    {
      title: 'Inventory Reports',
      reports: ['Stock Levels', 'Low Stock Alert', 'Inventory Valuation', 'Product Movement']
    },
    {
      title: 'Purchase Reports',
      reports: ['Purchase Orders', 'Supplier Analysis', 'Expense Breakdown', 'Cost Analysis']
    }
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Reports & Analytics</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {reportCategories.map((category, idx) => (
          <div key={idx} className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">{category.title}</h2>
            <div className="space-y-2">
              {category.reports.map((report, ridx) => (
                <button
                  key={ridx}
                  className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-blue-50 rounded-lg transition flex justify-between items-center group"
                >
                  <span className="text-gray-700 group-hover:text-blue-600 font-medium">{report}</span>
                  <span className="text-blue-600 opacity-0 group-hover:opacity-100 transition">→</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg shadow-lg p-8 text-white">
        <h2 className="text-2xl font-bold mb-2">Custom Report Builder</h2>
        <p className="mb-4 opacity-90">Create custom reports tailored to your business needs</p>
        <button className="bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-blue-50 transition">
          Build Custom Report
        </button>
      </div>
    </div>
  );
};

export default Reports;
