export type PaymentStatus = 'Idle' | 'Processing' | 'Success' | 'Failed' | 'Timeout';
export type CardType = 'Visa' | 'Mastercard' | 'Amex' | 'Unknown';

export interface PaymentPayload {
  transactionId: string;
  cardholderName: string;
  cardNumber: string; // Stored without spaces
  expiryDate: string; // MM/YY
  cvv: string;
  amount: number;
  currency: 'INR' | 'USD';
}

export interface Transaction {
  id: string;
  amount: number;
  currency: 'INR' | 'USD';
  status: PaymentStatus;
  timestamp: string; // ISO string
  reason?: string; // For failures
}
