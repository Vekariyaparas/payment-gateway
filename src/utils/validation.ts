import { getCardType } from './card';

export const validateCardNumber = (cardNumber: string): string | undefined => {
  const cleanNumber = cardNumber.replace(/\D/g, '');
  if (!cleanNumber) return 'Card number is required';
  
  const type = getCardType(cleanNumber);
  if (type === 'Amex' && cleanNumber.length !== 15) {
    return 'Amex card must be 15 digits';
  }
  if (type !== 'Amex' && cleanNumber.length !== 16) {
    return 'Card number must be 16 digits';
  }
  return undefined; // valid
};

export const validateExpiry = (expiry: string): string | undefined => {
  if (!expiry) return 'Expiry date is required';
  if (!/^\d{2}\/\d{2}$/.test(expiry)) return 'Invalid format (MM/YY)';

  const [monthStr, yearStr] = expiry.split('/');
  const month = parseInt(monthStr, 10);
  const year = parseInt(`20${yearStr}`, 10);

  if (month < 1 || month > 12) return 'Invalid month';

  const now = new Date();
  const currentMonth = now.getMonth() + 1;
  const currentYear = now.getFullYear();

  if (year < currentYear || (year === currentYear && month < currentMonth)) {
    return 'Card has expired';
  }

  return undefined; // valid
};

export const validateCvv = (cvv: string, cardNumber: string): string | undefined => {
  if (!cvv) return 'CVV is required';
  const cleanCvv = cvv.replace(/\D/g, '');
  const type = getCardType(cardNumber.replace(/\D/g, ''));
  
  if (type === 'Amex' && cleanCvv.length !== 4) {
    return 'Amex CVV must be 4 digits';
  }
  if (type !== 'Amex' && cleanCvv.length !== 3) {
    return 'CVV must be 3 digits';
  }
  return undefined; // valid
};
