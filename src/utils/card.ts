import { CardType } from '../types/payment';

// simple regex to identify card types from first few digits
export const getCardType = (cardNumber: string): CardType => {
  const cleanNumber = cardNumber.replace(/\D/g, '');
  if (/^4/.test(cleanNumber)) return 'Visa';
  if (/^5[1-5]/.test(cleanNumber)) return 'Mastercard';
  if (/^3[47]/.test(cleanNumber)) return 'Amex';
  return 'Unknown';
};

// formats card with spaces based on card type
export const formatCardNumber = (value: string): string => {
  const cleanNumber = value.replace(/\D/g, '');
  const cardType = getCardType(cleanNumber);
  
  if (cardType === 'Amex') {
    // Amex format: 4 6 5 (e.g., 3412 345678 12345)
    const match = cleanNumber.match(/^(\d{0,4})(\d{0,6})(\d{0,5})$/);
    if (match) {
      return [match[1], match[2], match[3]].filter(Boolean).join(' ');
    }
  } else {
    // Default format: groups of 4 (e.g., 4242 4242 4242 4242)
    const match = cleanNumber.match(/.{1,4}/g);
    if (match) {
      return match.join(' ');
    }
  }
  
  return cleanNumber;
};

// formats expiry date to MM/YY
export const formatExpiryDate = (value: string): string => {
  const cleanValue = value.replace(/\D/g, '');
  if (cleanValue.length >= 3) {
    return `${cleanValue.slice(0, 2)}/${cleanValue.slice(2, 4)}`;
  }
  return cleanValue;
};
