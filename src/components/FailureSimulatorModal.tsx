import React, { useState } from 'react';
import { useRecovery } from '../context/RecoveryContext';
import { X, Play, Sparkles, ShieldAlert, Zap } from 'lucide-react';
import type { FailureReason, PaymentMethod } from '../types/recovery';

export const FailureSimulatorModal: React.FC = () => {
  const { isSimulatorOpen, setIsSimulatorOpen, triggerPaymentFailureSim } = useRecovery();

  const [customerName, setCustomerName] = useState('Ananya Iyer');
  const [customerEmail, setCustomerEmail] = useState('ananya.iyer@fintechsol.in');
  const [customerPhone, setCustomerPhone] = useState('+91 98980 12345');
  const [planName, setPlanName] = useState('Enterprise SaaS Annual');
  const [amount, setAmount] = useState<number>(149999);
  const [failureReason, setFailureReason] = useState<FailureReason>('INSUFFICIENT_FUNDS');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Credit Card');
  const [bankName, setBankName] = useState('HDFC Bank');

  if (!isSimulatorOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    triggerPaymentFailureSim({
      customerName,
      customerEmail,
      customerPhone,
      planName,
      amount: Number(amount),
      failureReason,
      paymentMethod,
      bankName
    });
    setIsSimulatorOpen(false);
  };

  const applyPreset = (preset: 'salary' | 'outage' | 'card_expired' | 'high_value') => {
    if (preset === 'salary') {
      setCustomerName('Kabir Malhotra');
      setCustomerEmail('kabir.m@nexus.in');
      setCustomerPhone('+91 97112 88990');
      setPlanName('Scale Plan Quarterly');
      setAmount(89999);
      setFailureReason('INSUFFICIENT_FUNDS');
      setPaymentMethod('UPI Mandate');
      setBankName('ICICI Bank');
    } else if (preset === 'outage') {
      setCustomerName('Siddharth Rao');
      setCustomerEmail('siddharth@dataworks.io');
      setCustomerPhone('+91 98450 77661');
      setPlanName('Merchant Scale Pro');
      setAmount(199999);
      setFailureReason('BANK_OUTAGE');
      setPaymentMethod('Net Banking');
      setBankName('SBI');
    } else if (preset === 'card_expired') {
      setCustomerName('Meera Kapoor');
      setCustomerEmail('meera@designhub.co');
      setCustomerPhone('+91 99001 22334');
      setPlanName('Pro Creator Monthly');
      setAmount(24999);
      setFailureReason('CARD_EXPIRED');
      setPaymentMethod('Debit Card');
      setBankName('Axis Bank');
    } else if (preset === 'high_value') {
      setCustomerName('Vikramaditya Singhania');
      setCustomerEmail('vikram@enterprise-sol.in');
      setCustomerPhone('+91 98200 99887');
      setPlanName('Razorpay POS Enterprise');
      setAmount(350000);
      setFailureReason('AUTHENTICATION_FAILED');
      setPaymentMethod('Credit Card');
      setBankName('HDFC Bank');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-xl glass-card rounded-2xl border border-blue-500/30 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-gradient-to-r from-slate-900 to-blue-950/40">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/30">
              <Zap className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Razorpay Payment Failure Simulator</h3>
              <p className="text-xs text-slate-400">Trigger mock webhook & evaluate AI recovery routing</p>
            </div>
          </div>

          <button
            onClick={() => setIsSimulatorOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Presets Section */}
        <div className="p-4 bg-slate-900/60 border-b border-slate-800 space-y-2">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-400" /> Quick Evaluator Presets:
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <button
              type="button"
              onClick={() => applyPreset('salary')}
              className="px-2.5 py-1.5 text-[11px] font-semibold rounded-lg bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 border border-blue-500/30 text-left transition-colors cursor-pointer"
            >
              💼 Salary Failure (₹90k)
            </button>
            <button
              type="button"
              onClick={() => applyPreset('outage')}
              className="px-2.5 py-1.5 text-[11px] font-semibold rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-left transition-colors cursor-pointer"
            >
              🏦 SBI Outage (₹2L)
            </button>
            <button
              type="button"
              onClick={() => applyPreset('card_expired')}
              className="px-2.5 py-1.5 text-[11px] font-semibold rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 border border-purple-500/30 text-left transition-colors cursor-pointer"
            >
              💳 Expired Card (₹25k)
            </button>
            <button
              type="button"
              onClick={() => applyPreset('high_value')}
              className="px-2.5 py-1.5 text-[11px] font-semibold rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-left transition-colors cursor-pointer"
            >
              👑 High LTV (₹3.5L)
            </button>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-300 font-medium mb-1">Customer Full Name</label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-slate-300 font-medium mb-1">Customer Email</label>
              <input
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-300 font-medium mb-1">Customer Phone (WhatsApp)</label>
              <input
                type="text"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-slate-300 font-medium mb-1">Subscription Plan Name</label>
              <input
                type="text"
                value={planName}
                onChange={(e) => setPlanName(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-slate-300 font-medium mb-1">Amount (₹ INR)</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                required
                min={1000}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 font-mono text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-slate-300 font-medium mb-1">Payment Method</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-blue-500"
              >
                <option value="Credit Card">Credit Card</option>
                <option value="Debit Card">Debit Card</option>
                <option value="UPI Mandate">UPI Mandate</option>
                <option value="Net Banking">Net Banking</option>
                <option value="Recurring Mandate">Recurring Mandate</option>
              </select>
            </div>
            <div>
              <label className="block text-slate-300 font-medium mb-1">Customer Bank</label>
              <select
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-blue-500"
              >
                <option value="HDFC Bank">HDFC Bank</option>
                <option value="ICICI Bank">ICICI Bank</option>
                <option value="SBI">SBI</option>
                <option value="Axis Bank">Axis Bank</option>
                <option value="Kotak Bank">Kotak Bank</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-slate-300 font-medium mb-1 flex items-center justify-between">
              <span>Failure Reason Code (Razorpay Webhook Error)</span>
              <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
            </label>
            <select
              value={failureReason}
              onChange={(e) => setFailureReason(e.target.value as FailureReason)}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono focus:outline-none focus:border-blue-500"
            >
              <option value="INSUFFICIENT_FUNDS">INSUFFICIENT_FUNDS (Account balance low)</option>
              <option value="CARD_EXPIRED">CARD_EXPIRED (Card validity lapsed)</option>
              <option value="BANK_OUTAGE">BANK_OUTAGE (CBS Server Down)</option>
              <option value="AUTHENTICATION_FAILED">AUTHENTICATION_FAILED (OTP Timeout)</option>
              <option value="MANDATE_HALTED">MANDATE_HALTED (RBI ₹1L cap reached)</option>
            </select>
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsSimulatorOpen(false)}
              className="px-4 py-2 rounded-xl text-slate-400 hover:text-white bg-slate-800 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 px-5 py-2 rounded-xl font-semibold bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30 transition-all cursor-pointer"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Simulate Webhook & Launch AI</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
