import React from 'react';
import { Input } from '../../ui/Input';
import { Button } from '../../ui/Button';
import { getCardType } from '../../../utils/card';
import { usePaymentForm } from '../../../hooks/usePaymentForm';

interface CardInputProps {
  form: ReturnType<typeof usePaymentForm>;
}

export const CardInput: React.FC<CardInputProps> = ({ form }) => {
  const { 
    formData, 
    errors, 
    touched, 
    handleChange, 
    handleBlur, 
    isFormValid, 
    submitPayment,
    status 
  } = form;

  const isProcessing = status === 'Processing';

  return (
    <form onSubmit={submitPayment} className="space-y-6 max-w-md w-full bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <div className="space-y-4">
        <Input
          id="cardholderName"
          label="Cardholder Name"
          placeholder="e.g. John Doe"
          value={formData.cardholderName}
          onChange={(e) => handleChange('cardholderName', e.target.value)}
          onBlur={() => handleBlur('cardholderName')}
          error={touched.cardholderName ? errors.cardholderName : undefined}
          disabled={isProcessing}
        />

        <div className="relative">
          <Input
            id="cardNumber"
            label="Card Number"
            placeholder="0000 0000 0000 0000"
            value={formData.cardNumber}
            onChange={(e) => handleChange('cardNumber', e.target.value)}
            onBlur={() => handleBlur('cardNumber')}
            error={touched.cardNumber ? errors.cardNumber : undefined}
            disabled={isProcessing}
            maxLength={19} // 16 digits + 3 spaces, or 15 + 2 for amex
          />
          {formData.cardNumber && (
            <div className="absolute right-3 top-8 pointer-events-none">
              <span className="text-xs font-semibold text-gray-500 uppercase">
                {getCardType(formData.cardNumber.replace(/\D/g, ''))}
              </span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input
            id="expiryDate"
            label="Expiry Date"
            placeholder="MM/YY"
            value={formData.expiryDate}
            onChange={(e) => handleChange('expiryDate', e.target.value)}
            onBlur={() => handleBlur('expiryDate')}
            error={touched.expiryDate ? errors.expiryDate : undefined}
            disabled={isProcessing}
            maxLength={5}
          />
          <Input
            id="cvv"
            label="CVV"
            placeholder="123"
            type="password"
            value={formData.cvv}
            onChange={(e) => handleChange('cvv', e.target.value)}
            onBlur={() => handleBlur('cvv')}
            error={touched.cvv ? errors.cvv : undefined}
            disabled={isProcessing}
            maxLength={4}
          />
        </div>

        <div className="flex gap-4 items-start">
          <div className="flex flex-col space-y-1">
            <label htmlFor="currency" className="text-sm font-medium text-gray-700">Currency</label>
            <select
              id="currency"
              value={formData.currency}
              onChange={(e) => handleChange('currency', e.target.value)}
              disabled={isProcessing}
              className="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-zinc-700"
            >
              <option value="USD">USD</option>
              <option value="INR">INR</option>
            </select>
          </div>
          <div className="flex-1">
            <Input
              id="amount"
              label="Amount"
              placeholder="0.00"
              value={formData.amount}
              onChange={(e) => handleChange('amount', e.target.value)}
              onBlur={() => handleBlur('amount')}
              error={touched.amount ? errors.amount : undefined}
              disabled={isProcessing}
            />
          </div>
        </div>
      </div>

      <Button 
        type="submit" 
        className="w-full py-3 mt-4 text-base"
        disabled={!isFormValid}
        isLoading={isProcessing}
      >
        Pay {formData.currency === 'USD' ? '$' : '₹'}{formData.amount || '0.00'}
      </Button>
    </form>
  );
};
