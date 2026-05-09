import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { PaymentStatus, Transaction } from '../types/payment';

interface PaymentState {
  // Global payment flow state
  status: PaymentStatus;
  setStatus: (status: PaymentStatus) => void;
  
  // Retry mechanism
  attemptCount: number;
  incrementAttempt: () => void;
  resetAttempts: () => void;
  
  // Current transaction tracking
  currentTransactionId: string | null;
  setCurrentTransactionId: (id: string | null) => void;
  
  // Failure reason
  errorReason: string | null;
  setErrorReason: (reason: string | null) => void;

  // History
  transactions: Transaction[];
  addTransaction: (transaction: Transaction) => void;
}

export const usePaymentStore = create<PaymentState>()(
  persist(
    (set) => ({
      status: 'Idle',
      setStatus: (status) => set({ status }),
      
      attemptCount: 0,
      incrementAttempt: () => set((state) => ({ attemptCount: state.attemptCount + 1 })),
      resetAttempts: () => set({ attemptCount: 0 }),
      
      currentTransactionId: null,
      setCurrentTransactionId: (id) => set({ currentTransactionId: id }),
      
      errorReason: null,
      setErrorReason: (reason) => set({ errorReason: reason }),
      
      transactions: [],
      addTransaction: (transaction) => set((state) => {
        // avoid duplicates if retrying same transaction
        const exists = state.transactions.some(t => t.id === transaction.id);
        if (exists) {
          return {
            transactions: state.transactions.map(t => 
              t.id === transaction.id ? transaction : t
            )
          };
        }
        return { transactions: [transaction, ...state.transactions] };
      }),
    }),
    {
      name: 'payment-storage',
      // only persist transactions history
      partialize: (state) => ({ transactions: state.transactions }),
    }
  )
);
