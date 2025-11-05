import React, { useState } from 'react';

const Purchases: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState('All');

  const purchaseOrders = [
    { id: 'PO-001', supplier: 'Tech Supplies Co', amount: 12500, status: 'Approved', date: '2024-11-01' },
    { id: 'PO-002', supplier: 'Office Depot', amount: 3400, status: 'Pending', date: '2024-11-03' },
    { id: 'PO-003', supplier: 'Electronics Hub', amount: 8900, status: 'Received', date: '2024-10-28' },
    { id: 'PO-004', supplier: 'Furniture World', amount: 15600, status: 'Draft', date: '2024-11-05' },
    { id: 'PO-005', supplier: 'Tech Supplies Co', amount: 6700, status: 'Approved', date: '2024-11-02' },
  ];

  const statuses = ['All', 'Draft', 'Pending', 'Approved', 'Received'];

  const filteredOrders = statusFilter === 'All' 
    ? purchaseOrders 
    : purchaseOrders.filter(po => po.status === statusFilter);

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Draft': return 'bg-gray-100 text-gray-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      case 'Approved': return 'bg-blue-100 text-blue-800';
      case 'Received': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div>
      <div className="mb-6 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Purchase Orders</h1>
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-semibold">
          + Create PO
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex gap-2">
          {statuses.map(status => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                statusFilter === status 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">PO Number</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Supplier</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredOrders.map(po => (
              <tr key={po.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">{po.id}</td>
                <td className="px-6 py-4 text-gray-600">{po.supplier}</td>
                <td className="px-6 py-4 font-semibold text-gray-900">${po.amount.toLocaleString()}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(po.status)}`}>
                    {po.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-600">{po.date}</td>
                <td className="px-6 py-4">
                  <button className="text-blue-600 hover:text-blue-800 mr-3">View</button>
                  <button className="text-green-600 hover:text-green-800">Approve</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Purchases;
