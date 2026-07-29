import React, { useState } from 'react';
import { Product, LicenseOption, Order } from '../types';
import { X, ShieldCheck, CreditCard, Lock, ArrowRight, CheckCircle2, Ticket } from 'lucide-react';

interface PaymentModalProps {
  product: Product;
  license: LicenseOption;
  onClose: () => void;
  onSuccessOrder: (order: Order) => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  product,
  license,
  onClose,
  onSuccessOrder,
}) => {
  const [buyerName, setBuyerName] = useState('David Kim');
  const [buyerEmail, setBuyerEmail] = useState('david.kim@example.com');
  const [paymentMethod, setPaymentMethod] = useState<'Razorpay UPI' | 'Credit Card' | 'NetBanking'>('Razorpay UPI');
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const applyCoupon = () => {
    if (couponCode.toUpperCase() === 'DEV10') {
      setDiscount(0.10);
      setCouponMessage('DEV10 Applied! 10% Discount unlocked.');
    } else if (couponCode.toUpperCase() === 'LAUNCH20') {
      setDiscount(0.20);
      setCouponMessage('LAUNCH20 Applied! 20% Discount unlocked.');
    } else {
      setCouponMessage('Invalid coupon code. Try DEV10');
      setDiscount(0);
    }
  };

  const finalAmount = Math.max(0, Math.round(license.price * (1 - discount) * 100) / 100);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setError(null);

    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          licenseType: license.type,
          buyerName,
          buyerEmail,
          paymentMethod,
        }),
      });

      const data = await res.json();
      if (res.ok && data.order) {
        onSuccessOrder(data.order);
      } else {
        setError(data.error || 'Checkout failed. Please try again.');
      }
    } catch (err: any) {
      setError('Network connection issue during payment processing.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-lg bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden my-auto">
        
        {/* Header */}
        <div className="bg-white border-b border-gray-200 p-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-[#1dbf73] border border-emerald-200 flex items-center justify-center">
              <Lock className="w-4 h-4 text-[#1dbf73]" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-gray-900">Razorpay Secure Checkout</h3>
              <p className="text-[11px] text-gray-500">Direct Buy-Now Instant License Delivery</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleCheckout} className="p-5 space-y-5">
          
          {/* Item Overview */}
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-2">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="font-bold text-xs text-gray-900 line-clamp-1">{product.title}</h4>
                <p className="text-[11px] text-gray-500 mt-0.5">License: <span className="text-[#1dbf73] font-bold">{license.type}</span></p>
              </div>
              <span className="font-extrabold text-sm text-gray-900">₹{license.price}</span>
            </div>

            {discount > 0 && (
              <div className="flex justify-between text-xs text-[#1dbf73] font-bold">
                <span>Discount ({discount * 100}%)</span>
                <span>-₹{(license.price * discount).toFixed(2)}</span>
              </div>
            )}

            <div className="pt-2 border-t border-gray-200 flex justify-between items-center">
              <span className="font-bold text-xs text-gray-700">Total Due</span>
              <span className="font-extrabold text-lg text-gray-900">₹{finalAmount}</span>
            </div>
          </div>

          {/* Buyer Information Input */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">License Delivery Details</h4>
            
            <div className="space-y-2">
              <div>
                <label className="block text-[11px] font-medium text-gray-700 mb-1">Full Name / Developer Handle</label>
                <input
                  type="text"
                  required
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 text-xs text-gray-900 focus:outline-none focus:border-[#1dbf73]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-gray-700 mb-1">Delivery Email (License sent here)</label>
                <input
                  type="email"
                  required
                  value={buyerEmail}
                  onChange={(e) => setBuyerEmail(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 text-xs text-gray-900 focus:outline-none focus:border-[#1dbf73]"
                />
              </div>
            </div>
          </div>

          {/* Coupon Code Input */}
          <div className="space-y-1.5">
            <label className="block text-[11px] font-medium text-gray-700">Coupon Code</label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Ticket className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="e.g. DEV10"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-xs text-gray-900 focus:outline-none focus:border-[#1dbf73] uppercase"
                />
              </div>
              <button
                type="button"
                onClick={applyCoupon}
                className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold px-3 py-2 rounded-lg transition-all border border-gray-200"
              >
                Apply
              </button>
            </div>
            {couponMessage && (
              <p className={`text-[11px] font-bold ${discount > 0 ? 'text-[#1dbf73]' : 'text-amber-600'}`}>
                {couponMessage}
              </p>
            )}
          </div>

          {/* Payment Method Selector */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">Payment Gateway</h4>
            
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'Razorpay UPI', label: 'UPI / GPay' },
                { id: 'Credit Card', label: 'Card' },
                { id: 'NetBanking', label: 'NetBanking' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setPaymentMethod(m.id as any)}
                  className={`py-2 px-2 rounded-lg text-xs font-bold border transition-all ${
                    paymentMethod === m.id
                      ? 'bg-emerald-50 border-[#1dbf73] text-[#1dbf73] ring-1 ring-[#1dbf73]'
                      : 'bg-gray-50 border-gray-200 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-rose-700 text-xs font-medium">
              {error}
            </div>
          )}

          {/* Security note */}
          <div className="flex items-center gap-2 text-[11px] text-gray-600 bg-gray-50 p-2.5 rounded-lg border border-gray-200">
            <ShieldCheck className="w-4 h-4 text-[#1dbf73] shrink-0" />
            <span>256-Bit SSL Encrypted. Single-buyer signed URL generated instantly upon authorization.</span>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isProcessing}
            className="w-full bg-[#1dbf73] hover:bg-[#19a463] text-white font-bold py-3.5 rounded-xl text-sm shadow-xs transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isProcessing ? (
              <span>Authorizing Razorpay Payment...</span>
            ) : (
              <>
                <span>Pay ₹{finalAmount} & Get Instant Download</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

        </form>

      </div>
    </div>
  );
};
