import React, { useState } from 'react';

const Sales: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'invoices' | 'quotes'>('invoices');

  const invoices = [
    { id: 'INV-001', customer: 'Acme Corp', amount: 5420, status: 'Paid', date: '2024-11-01', dueDate: '2024-11-15' },
    { id: 'INV-002', customer: 'Tech Solutions', amount: 3200, status: 'Pending', date: '2024-11-03', dueDate: '2024-11-17' },
    { id: 'INV-003', customer: 'Global Industries', amount: 8750, status: 'Overdue', date: '2024-10-20', dueDate: '2024-11-03' },
    { id: 'INV-004', customer: 'StartUp Inc', amount: 2100, status: 'Paid', date: '2024-11-05', dueDate: '2024-11-19' },
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Paid': return 'bg-green-100 text-green-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      case 'Overdue': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div>
      <div className="mb-6 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Sales & Invoicing</h1>
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-semibold">
          + Create Invoice
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md mb-6">
        <div className="border-b border-gray-200">
          <nav className="flex">
            <button
              onClick={() => setActiveTab('invoices')}
              className={`px-6 py-4 font-semibold ${activeTab === 'invoices' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600 hover:text-gray-900'}`}
            >
              Invoices
            </button>
            <button
              onClick={() => setActiveTab('quotes')}
              className={`px-6 py-4 font-semibold ${activeTab === 'quotes' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600 hover:text-gray-900'}`}
            >
              Quotes
            </button>
          </nav>
        </div>

        <div className="p-6">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Invoice ID</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Due Date</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {invoices.map(invoice => (
                <tr key={invoice.id} className="hover:bg-gray-50">
                  <td className="px-4 py-4 font-medium text-gray-900">{invoice.id}</td>
                  <td className="px-4 py-4 text-gray-600">{invoice.customer}</td>
                  <td className="px-4 py-4 font-semibold text-gray-900">${invoice.amount.toLocaleString()}</td>
                  <td className="px-4 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(invoice.status)}`}>
                      {invoice.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-gray-600">{invoice.dueDate}</td>
                  <td className="px-4 py-4">
                    <button className="text-blue-600 hover:text-blue-800 mr-3">View</button>
                    <button className="text-green-600 hover:text-green-800">Send</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Sales;
