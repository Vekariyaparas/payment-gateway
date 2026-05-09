import React, { useState, useEffect } from 'react';
import { usePaymentStore } from '../../../store/usePaymentStore';

export const TransactionHistory: React.FC = () => {
  const { transactions } = usePaymentStore();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted || transactions.length === 0) return null;

  return (
    <div className="w-full max-w-md mt-12 mb-8">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 px-2">Transaction History</h3>
      <div className="space-y-3">
        {transactions.map((tx) => (
          <div 
            key={tx.id} 
            className="bg-white rounded-lg border border-gray-100 shadow-sm overflow-hidden transition-all"
          >
            <div 
              className="p-4 flex items-center justify-between cursor-pointer hover:bg-gray-50"
              onClick={() => setExpandedId(expandedId === tx.id ? null : tx.id)}
            >
              <div className="flex flex-col">
                <span className="font-medium text-gray-900">
                  {tx.currency === 'USD' ? '$' : '₹'}{tx.amount.toFixed(2)}
                </span>
                <span className="text-xs text-gray-500 mt-1">
                  {/* Since date-fns might not be installed, using native JS date formatting */}
                  {new Date(tx.timestamp).toLocaleString(undefined, { 
                    month: 'short', 
                    day: 'numeric', 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </span>
              </div>
              
              <div className="flex items-center gap-3">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                  tx.status === 'Success' ? 'bg-green-100 text-green-700' :
                  tx.status === 'Failed' ? 'bg-red-100 text-red-700' :
                  'bg-orange-100 text-orange-700'
                }`}>
                  {tx.status}
                </span>
                <svg className={`w-4 h-4 text-gray-400 transition-transform ${expandedId === tx.id ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
            
            {expandedId === tx.id && (
              <div className="px-4 pb-4 pt-2 border-t border-gray-50 bg-gray-50/50 text-sm">
                <div className="grid grid-cols-3 gap-2 text-gray-600 mb-2">
                  <span className="col-span-1 font-medium">Transaction ID:</span>
                  <span className="col-span-2 font-mono text-xs break-all">{tx.id}</span>
                </div>
                {tx.reason && (
                  <div className="grid grid-cols-3 gap-2 text-gray-600">
                    <span className="col-span-1 font-medium">Reason:</span>
                    <span className="col-span-2 text-red-600">{tx.reason}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
