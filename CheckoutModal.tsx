import React, { useState } from 'react';
import { X, CheckCircle, CreditCard, Calendar, Lock } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  total: number;
  onSuccess: () => void;
}

const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose, total, onSuccess }) => {
  const [step, setStep] = useState<'form' | 'processing' | 'success'>('form');
  
  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('processing');
    setTimeout(() => {
      setStep('success');
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overflow-x-hidden p-4 bg-gray-900/50 backdrop-blur-sm">
      <div className="relative w-full max-w-lg bg-white rounded-xl shadow-2xl">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
            <h3 className="text-xl font-bold text-gray-900">Secure Checkout</h3>
            {step !== 'success' && (
                <button onClick={onClose} className="text-gray-400 hover:text-gray-500">
                    <X size={24} />
                </button>
            )}
        </div>

        {step === 'form' && (
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div className="space-y-4">
                    <h4 className="text-sm font-medium text-gray-900 uppercase tracking-wider">Contact Info</h4>
                    <div className="grid grid-cols-2 gap-4">
                        <input required type="text" placeholder="First Name" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-pink-500 outline-none" />
                        <input required type="text" placeholder="Last Name" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-pink-500 outline-none" />
                    </div>
                    <input required type="email" placeholder="Email Address" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-pink-500 outline-none" />
                    <input required type="text" placeholder="Delivery Address" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-pink-500 outline-none" />
                </div>

                <div className="space-y-4 pt-4">
                    <h4 className="text-sm font-medium text-gray-900 uppercase tracking-wider flex items-center gap-2">
                        <Lock size={14}/> Payment Details
                    </h4>
                    <div className="relative">
                        <CreditCard className="absolute left-3 top-3.5 text-gray-400" size={20} />
                        <input required type="text" placeholder="Card Number" className="w-full p-3 pl-10 border border-gray-200 rounded-lg focus:ring-2 focus:ring-pink-500 outline-none" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="relative">
                            <Calendar className="absolute left-3 top-3.5 text-gray-400" size={20} />
                            <input required type="text" placeholder="MM/YY" className="w-full p-3 pl-10 border border-gray-200 rounded-lg focus:ring-2 focus:ring-pink-500 outline-none" />
                        </div>
                        <input required type="text" placeholder="CVC" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-pink-500 outline-none" />
                    </div>
                </div>

                <div className="pt-6">
                    <button type="submit" className="w-full bg-gray-900 text-white py-4 rounded-lg font-bold hover:bg-black transition-colors flex justify-between px-6">
                        <span>Pay Securely</span>
                        <span>${total.toFixed(2)}</span>
                    </button>
                </div>
            </form>
        )}

        {step === 'processing' && (
            <div className="p-12 flex flex-col items-center justify-center text-center">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-pink-600 mb-4"></div>
                <h3 className="text-lg font-bold text-gray-900">Processing Payment...</h3>
                <p className="text-gray-500 mt-2">Please do not close this window.</p>
            </div>
        )}

        {step === 'success' && (
            <div className="p-12 flex flex-col items-center justify-center text-center animate-fadeIn">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle className="text-green-600" size={40} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Order Confirmed!</h3>
                <p className="text-gray-500 mt-2 mb-8">Thank you for your order. We'll start baking shortly! Check your email for the receipt.</p>
                <button onClick={onSuccess} className="w-full bg-pink-600 text-white py-3 rounded-lg font-bold hover:bg-pink-700 transition-colors">
                    Continue Shopping
                </button>
            </div>
        )}
      </div>
    </div>
  );
};

export default CheckoutModal;
