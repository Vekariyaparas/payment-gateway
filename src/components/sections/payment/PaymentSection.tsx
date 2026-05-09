'use client';

import React from 'react';
import { CardInput } from './CardInput';
import { CardPreview } from './CardPreview';
import { StatusScreen } from './StatusScreen';
import { ProcessingScreen } from './ProcessingScreen';
import { TransactionHistory } from './TransactionHistory';
import { usePaymentStore } from '../../../store/usePaymentStore';
import { usePaymentForm } from '../../../hooks/usePaymentForm';

export const PaymentSection: React.FC = () => {
  const { status } = usePaymentStore();
  const form = usePaymentForm();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-4xl flex flex-col items-center">
        
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Secure Checkout</h1>
          <p className="text-gray-500">Complete your payment details below</p>
        </div>

        {/* Main Content Area */}
        <div className="w-full flex flex-col lg:flex-row gap-8 justify-center items-start">
          
          {/* Left/Top: Form, Processing, or Status Screen */}
          <div className="w-full lg:w-1/2 flex justify-center">
            {status === 'Idle' && <CardInput form={form} />}
            {status === 'Processing' && <ProcessingScreen />}
            {(status !== 'Idle' && status !== 'Processing') && <StatusScreen />}
          </div>

          {/* Right/Bottom: Card Preview */}
          <div className="w-full lg:w-1/2 flex justify-center lg:sticky lg:top-8 mt-8 lg:mt-0">
            <CardPreview 
              cardNumber={form.formData.cardNumber}
              cardholderName={form.formData.cardholderName}
              expiryDate={form.formData.expiryDate}
            />
          </div>

        </div>

        {/* History Section below */}
        <TransactionHistory />

      </div>
    </div>
  );
};
