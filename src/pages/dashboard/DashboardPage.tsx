import React from 'react';
import { FaWallet, FaCreditCard, FaArrowUp, FaArrowDown, FaChartLine } from 'react-icons/fa';

const DashboardPage: React.FC = () => {
  // Mock data - will be replaced with API calls
  const accounts = [
    { id: '1', type: 'Checking', accountNumber: '****4521', balance: 15234.50, currency: 'USD' },
    { id: '2', type: 'Savings', accountNumber: '****7832', balance: 45678.90, currency: 'USD' },
    { id: '3', type: 'Credit Card', accountNumber: '****1234', balance: -2345.60, currency: 'USD', limit: 10000 },
  ];

  const recentTransactions = [
    { id: '1', description: 'Grocery Store', amount: -125.50, date: '2024-11-24', type: 'debit' },
    { id: '2', description: 'Salary Deposit', amount: 5000.00, date: '2024-11-22', type: 'credit' },
    { id: '3', description: 'Electric Bill', amount: -85.30, date: '2024-11-21', type: 'debit' },
    { id: '4', description: 'Restaurant', amount: -67.89, date: '2024-11-20', type: 'debit' },
    { id: '5', description: 'ATM Withdrawal', amount: -200.00, date: '2024-11-19', type: 'debit' },
  ];

  const totalBalance = accounts
    .filter(a => a.type !== 'Credit Card')
    .reduce((sum, account) => sum + account.balance, 0);

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-lg p-6 text-white">
        <h1 className="text-3xl font-bold mb-2">Welcome Back!</h1>
        <p className="text-primary-100">Here's your financial overview</p>
      </div>

      {/* Total Balance */}
      <div className="card bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 mb-1">Total Balance</p>
            <h2 className="text-4xl font-bold text-gray-900">
              ${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </h2>
          </div>
          <div className="bg-green-100 p-4 rounded-full">
            <FaChartLine className="text-3xl text-green-600" />
          </div>
        </div>
      </div>

      {/* Accounts Grid */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Accounts</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {accounts.map((account) => (
            <div key={account.id} className="card hover:shadow-lg transition-shadow cursor-pointer">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-600">{account.type}</p>
                  <p className="text-xs text-gray-500">{account.accountNumber}</p>
                </div>
                {account.type === 'Credit Card' ? (
                  <FaCreditCard className="text-2xl text-primary-600" />
                ) : (
                  <FaWallet className="text-2xl text-primary-600" />
                )}
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-900">
                  ${Math.abs(account.balance).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </p>
                {account.type === 'Credit Card' && account.limit && (
                  <div className="mt-2">
                    <div className="flex justify-between text-xs text-gray-600 mb-1">
                      <span>Credit Used</span>
                      <span>{((Math.abs(account.balance) / account.limit) * 100).toFixed(1)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-primary-600 h-2 rounded-full"
                        style={{ width: `${(Math.abs(account.balance) / account.limit) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Transactions */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-900">Recent Transactions</h2>
          <button className="text-primary-600 hover:text-primary-700 font-medium">
            View All
          </button>
        </div>
        <div className="card">
          <div className="space-y-4">
            {recentTransactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between py-3 border-b last:border-b-0">
                <div className="flex items-center space-x-4">
                  <div className={`p-2 rounded-full ${transaction.type === 'credit' ? 'bg-green-100' : 'bg-red-100'}`}>
                    {transaction.type === 'credit' ? (
                      <FaArrowDown className="text-green-600" />
                    ) : (
                      <FaArrowUp className="text-red-600" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{transaction.description}</p>
                    <p className="text-sm text-gray-500">{transaction.date}</p>
                  </div>
                </div>
                <p className={`text-lg font-semibold ${transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'}`}>
                  {transaction.type === 'credit' ? '+' : '-'}${Math.abs(transaction.amount).toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="card text-center hover:shadow-lg transition-shadow">
            <FaExchangeAlt className="text-3xl text-primary-600 mx-auto mb-2" />
            <p className="font-medium">Transfer Money</p>
          </button>
          <button className="card text-center hover:shadow-lg transition-shadow">
            <FaCreditCard className="text-3xl text-primary-600 mx-auto mb-2" />
            <p className="font-medium">Pay Bills</p>
          </button>
          <button className="card text-center hover:shadow-lg transition-shadow">
            <FaWallet className="text-3xl text-primary-600 mx-auto mb-2" />
            <p className="font-medium">Add Money</p>
          </button>
          <button className="card text-center hover:shadow-lg transition-shadow">
            <FaArrowDown className="text-3xl text-primary-600 mx-auto mb-2" />
            <p className="font-medium">Download Statement</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
