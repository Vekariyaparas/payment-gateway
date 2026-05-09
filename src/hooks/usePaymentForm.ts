import { useState, useEffect, useCallback, useRef } from 'react';
import { usePaymentStore } from '../store/usePaymentStore';
import { validateCardNumber, validateExpiry, validateCvv } from '../utils/validation';
import { formatCardNumber, formatExpiryDate } from '../utils/card';

interface PaymentFormData {
  cardholderName: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  amount: string;
  currency: 'INR' | 'USD';
}

type FormErrors = Partial<Record<keyof PaymentFormData, string>>;

export const usePaymentForm = () => {
  const { 
    setStatus, 
    status,
    incrementAttempt, 
    attemptCount, 
    currentTransactionId,
    setCurrentTransactionId,
    setErrorReason,
    addTransaction
  } = usePaymentStore();

  const [formData, setFormData] = useState<PaymentFormData>({
    cardholderName: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    amount: '',
    currency: 'USD'
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  
  // Abort controller ref for handling timeouts
  const abortControllerRef = useRef<AbortController | null>(null);

  // Initialize transaction ID on mount
  useEffect(() => {
    if (!currentTransactionId) {
      setCurrentTransactionId(crypto.randomUUID());
    }
  }, [currentTransactionId, setCurrentTransactionId]);

  const validateField = useCallback((name: string, value: string) => {
    let error: string | undefined;
    switch (name) {
      case 'cardholderName':
        if (!value.trim()) error = 'Name is required';
        break;
      case 'cardNumber':
        error = validateCardNumber(value);
        break;
      case 'expiryDate':
        error = validateExpiry(value);
        break;
      case 'cvv':
        error = validateCvv(value, formData.cardNumber);
        break;
      case 'amount':
        if (!value) error = 'Amount is required';
        else if (isNaN(Number(value)) || Number(value) <= 0) error = 'Invalid amount';
        break;
    }
    return error;
  }, [formData.cardNumber]);

  const handleChange = (name: keyof PaymentFormData, value: string) => {
    let formattedValue = value;
    
    // Apply formatting as user types
    if (name === 'cardNumber') {
      formattedValue = formatCardNumber(value);
    } else if (name === 'expiryDate') {
      formattedValue = formatExpiryDate(value);
    } else if (name === 'cvv') {
      formattedValue = value.replace(/\D/g, '').slice(0, 4);
    } else if (name === 'amount') {
      formattedValue = value.replace(/[^0-9.]/g, '');
    }

    setFormData(prev => ({ ...prev, [name]: formattedValue }));

    // Real-time validation if field was touched
    if (touched[name]) {
      const error = validateField(name, formattedValue);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (name: keyof PaymentFormData) => {
    setTouched(prev => ({ ...prev, [name]: true }));
    const error = validateField(name, formData[name]);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const isFormValid = () => {
    const newErrors: FormErrors = {};
    let isValid = true;
    
    (Object.keys(formData) as Array<keyof PaymentFormData>).forEach(key => {
      const error = validateField(key, formData[key]);
      if (error) {
        newErrors[key] = error;
        isValid = false;
      }
    });

    // We don't setErrors here because we only want errors to appear on type/blur,
    // but we use this to disable the submit button.
    return isValid;
  };

  const submitPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid() || !currentTransactionId) return;

    setStatus('Processing');
    setErrorReason(null);
    incrementAttempt();

    abortControllerRef.current = new AbortController();
    
    // Set up local timeout for 6 seconds as requested
    const timeoutId = setTimeout(() => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    }, 6000);

    try {
      const response = await fetch('/api/pay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transactionId: currentTransactionId,
          amount: Number(formData.amount),
          currency: formData.currency,
          // usually we'd pass card details here securely, but keeping payload minimal for mock
        }),
        signal: abortControllerRef.current.signal
      });

      clearTimeout(timeoutId);

      const data = await response.json();

      if (response.ok) {
        setStatus('Success');
        addTransaction({
          id: currentTransactionId,
          amount: Number(formData.amount),
          currency: formData.currency,
          status: 'Success',
          timestamp: new Date().toISOString()
        });
        // cleanup for next potential transaction
        setCurrentTransactionId(crypto.randomUUID()); 
      } else {
        setStatus('Failed');
        setErrorReason(data.reason || 'Payment failed');
        addTransaction({
          id: currentTransactionId,
          amount: Number(formData.amount),
          currency: formData.currency,
          status: 'Failed',
          timestamp: new Date().toISOString(),
          reason: data.reason || 'Payment failed'
        });
      }
    } catch (error: any) {
      clearTimeout(timeoutId);
      if (error.name === 'AbortError') {
        setStatus('Timeout');
        setErrorReason('Request timed out. Please try again.');
        addTransaction({
          id: currentTransactionId,
          amount: Number(formData.amount),
          currency: formData.currency,
          status: 'Timeout',
          timestamp: new Date().toISOString(),
          reason: 'Timeout'
        });
      } else {
        setStatus('Failed');
        setErrorReason('Network error occurred. Please check your connection.');
        addTransaction({
          id: currentTransactionId,
          amount: Number(formData.amount),
          currency: formData.currency,
          status: 'Failed',
          timestamp: new Date().toISOString(),
          reason: 'Network error'
        });
      }
    }
  };

  const handleRetry = () => {
    setStatus('Idle');
    // We keep the same transactionId and formData
  };

  return {
    formData,
    errors,
    touched,
    handleChange,
    handleBlur,
    isFormValid: isFormValid(),
    submitPayment,
    status,
    attemptCount,
    handleRetry
  };
};
