import React from 'react';
import { PaymentSection } from '@/components/sections/payment/PaymentSection';

export const metadata = {
  title: 'Secure Payment Gateway',
  description: 'Mid-level frontend assignment for a payment gateway UI.',
};

export default function Home() {
  // Thin page component - logic and state live in PaymentSection
  return (
    <main>
      <PaymentSection />
    </main>
  );
}
