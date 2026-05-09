import React from 'react';
import { getCardType } from '../../../utils/card';

interface CardPreviewProps {
  cardNumber: string;
  cardholderName: string;
  expiryDate: string;
}

export const CardPreview: React.FC<CardPreviewProps> = ({
  cardNumber,
  cardholderName,
  expiryDate,
}) => {
  const cardType = getCardType(cardNumber.replace(/\D/g, ''));
  
  // placeholder values
  const displayNum = cardNumber || '•••• •••• •••• ••••';
  const displayName = cardholderName || 'YOUR NAME';
  const displayExpiry = expiryDate || 'MM/YY';

  const getCardBg = () => {
    switch(cardType) {
      case 'Visa': return 'bg-gradient-to-r from-blue-700 to-blue-500';
      case 'Mastercard': return 'bg-gradient-to-r from-orange-600 to-red-500';
      case 'Amex': return 'bg-gradient-to-r from-blue-400 to-blue-300';
      default: return 'bg-gradient-to-r from-gray-700 to-gray-500';
    }
  };

  return (
    <div className={`w-full max-w-[360px] aspect-[1.586/1] rounded-xl p-6 text-white shadow-xl relative overflow-hidden transition-all duration-300 ${getCardBg()}`}>
      {/* simulated card chip */}
      <div className="w-12 h-9 bg-yellow-200/80 rounded-md absolute top-6 left-6" />
      
      {/* card type badge */}
      <div className="absolute top-6 right-6 font-bold italic text-lg tracking-wider opacity-90">
        {cardType !== 'Unknown' ? cardType : 'CARD'}
      </div>

      <div className="absolute bottom-6 left-6 right-6">
        <div className="font-mono text-xl tracking-widest mb-4 shadow-sm">
          {displayNum}
        </div>
        
        <div className="flex justify-between items-end">
          <div className="flex flex-col uppercase truncate pr-4">
            <span className="text-[10px] opacity-70 mb-1">Cardholder Name</span>
            <span className="font-medium tracking-wide truncate max-w-[180px]">
              {displayName}
            </span>
          </div>
          
          <div className="flex flex-col items-end uppercase">
            <span className="text-[10px] opacity-70 mb-1">Valid Thru</span>
            <span className="font-medium tracking-wider">
              {displayExpiry}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
