import React from 'react';

const Finance: React.FC = () => {
  const financialData = {
    revenue: 124500,
    expenses: 78200,
    profit: 46300,
    accountsReceivable: 34200,
    accountsPayable: 21800,
  };

  const recentTransactions = [
    { id: 'TXN-001', type: 'Income', description: 'Invoice Payment - Acme Corp', amount: 5420, date: '2024-11-05' },
    { id: 'TXN-002', type: 'Expense', description: 'Office Supplies', amount: -340, date: '2024-11-04' },
    { id: 'TXN-003', type: 'Income', description: 'Invoice Payment - StartUp Inc', amount: 2100, date: '2024-11-04' },
    { id: 'TXN-004', type: 'Expense', description: 'Utility Bills', amount: -890, date: '2024-11-03' },
    { id: 'TXN-005', type: 'Expense', description: 'Equipment Purchase', amount: -12500, date: '2024-11-02' },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Financial Management</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-lg p-6 text-white">
          <h3 className="text-sm font-medium opacity-90 mb-2">Total Revenue</h3>
          <p className="text-3xl font-bold">${financialData.revenue.toLocaleString()}</p>
        </div>
        <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-lg shadow-lg p-6 text-white">
          <h3 className="text-sm font-medium opacity-90 mb-2">Total Expenses</h3>
          <p className="text-3xl font-bold">${financialData.expenses.toLocaleString()}</p>
        </div>
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-lg p-6 text-white">
          <h3 className="text-sm font-medium opacity-90 mb-2">Net Profit</h3>
          <p className="text-3xl font-bold">${financialData.profit.toLocaleString()}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">Accounts Receivable</h2>
          <p className="text-4xl font-bold text-green-600 mb-2">${financialData.accountsReceivable.toLocaleString()}</p>
          <p className="text-gray-600">Outstanding customer payments</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">Accounts Payable</h2>
          <p className="text-4xl font-bold text-red-600 mb-2">${financialData.accountsPayable.toLocaleString()}</p>
          <p className="text-gray-600">Outstanding supplier payments</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold mb-4">Recent Transactions</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Transaction ID</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {recentTransactions.map(txn => (
                <tr key={txn.id} className="hover:bg-gray-50">
                  <td className="px-4 py-4 font-medium text-gray-900">{txn.id}</td>
                  <td className="px-4 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      txn.type === 'Income' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {txn.type}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-gray-600">{txn.description}</td>
                  <td className={`px-4 py-4 font-semibold ${txn.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ${Math.abs(txn.amount).toLocaleString()}
                  </td>
                  <td className="px-4 py-4 text-gray-600">{txn.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Finance;
