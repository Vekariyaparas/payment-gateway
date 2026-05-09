import React, { useState, useEffect } from 'react';
import { Loader2, ShieldCheck } from 'lucide-react';

export const ProcessingScreen: React.FC = () => {
  const [step, setStep] = useState(0);

  const steps = [
    "Establishing secure SSL connection...",
    "Verifying card credentials with 3D Secure...",
    "Routing payment details to issuer bank...",
    "Authorizing transaction & securing funds..."
  ];

  useEffect(() => {
    // Progressively check off simulated payment processing steps
    const interval = setInterval(() => {
      setStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 450);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center py-12 animate-fade-in">
      <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-6" />
      <h2 className="text-xl font-bold text-gray-900 mb-2">Processing Payment</h2>
      <p className="text-gray-500 text-sm mb-8">Please do not refresh or close this window.</p>
      
      {/* Simulation Steps */}
      <div className="w-full space-y-3.5 max-w-xs text-left bg-gray-50/50 p-4 rounded-lg border border-gray-50">
        {steps.map((text, idx) => (
          <div key={idx} className="flex items-center space-x-3">
            <div className={`w-2 h-2 rounded-full transition-colors duration-300 ${
              idx < step ? 'bg-green-500' :
              idx === step ? 'bg-blue-600 animate-ping' :
              'bg-gray-200'
            }`} />
            <span className={`text-xs transition-all duration-300 ${
              idx < step ? 'text-gray-400 line-through' :
              idx === step ? 'text-gray-800 font-medium' :
              'text-gray-400'
            }`}>
              {text}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center space-x-1.5 text-[10px] text-gray-400 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100 uppercase font-semibold tracking-wider">
        <ShieldCheck className="w-3.5 h-3.5 text-green-500" />
        <span>PCI-DSS Secured 256-Bit SSL Connection</span>
      </div>
    </div>
  );
};
