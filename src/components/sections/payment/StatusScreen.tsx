import React from 'react';
import { usePaymentStore } from '../../../store/usePaymentStore';
import { CheckCircle2, XCircle, Clock } from 'lucide-react';
import { Button } from '../../ui/Button';
import { usePaymentForm } from '../../../hooks/usePaymentForm';

export const StatusScreen: React.FC = () => {
  const { status, errorReason, attemptCount } = usePaymentStore();
  const { handleRetry } = usePaymentForm();

  if (status === 'Idle' || status === 'Processing') return null;

  const maxRetries = 3;
  const canRetry = attemptCount < maxRetries;

  return (
    <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
      {status === 'Success' && (
        <>
          <CheckCircle2 className="w-16 h-16 text-green-500 mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful</h2>
          <p className="text-gray-600 mb-6">Your transaction has been processed successfully.</p>
          <Button onClick={handleRetry} variant="secondary" className="w-full">
            Make Another Payment
          </Button>
        </>
      )}

      {status === 'Failed' && (
        <>
          <XCircle className="w-16 h-16 text-red-500 mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Failed</h2>
          <p className="text-gray-600 mb-2">{errorReason || 'Something went wrong.'}</p>
          
          {canRetry ? (
            <>
              <p className="text-sm text-gray-500 mb-6">Attempt {attemptCount} of {maxRetries}</p>
              <Button onClick={handleRetry} className="w-full">
                Try Again
              </Button>
            </>
          ) : (
            <p className="text-sm text-red-600 font-medium mt-4">
              Maximum retry attempts reached. Please start a new transaction later.
            </p>
          )}
        </>
      )}

      {status === 'Timeout' && (
        <>
          <Clock className="w-16 h-16 text-orange-500 mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Request Timed Out</h2>
          <p className="text-gray-600 mb-2">The gateway is taking too long to respond.</p>
          
          {canRetry ? (
            <>
              <p className="text-sm text-gray-500 mb-6">Attempt {attemptCount} of {maxRetries}</p>
              <Button onClick={handleRetry} className="w-full">
                Retry Payment
              </Button>
            </>
          ) : (
            <p className="text-sm text-red-600 font-medium mt-4">
              Maximum retry attempts reached. Please start a new transaction later.
            </p>
          )}
        </>
      )}
    </div>
  );
};
