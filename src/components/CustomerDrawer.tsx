import React from 'react';
import { useRecovery } from '../context/RecoveryContext';
import { X, CheckCircle, Clock, Sparkles, MessageSquare, Copy, Check } from 'lucide-react';
import type { Transaction } from '../types/recovery';

interface CustomerDrawerProps {
  transaction: Transaction | null;
  onClose: () => void;
}

export const CustomerDrawer: React.FC<CustomerDrawerProps> = ({ transaction, onClose }) => {
  const { recoverTransaction, setActiveTab, setActiveWhatsAppTx, setNotification } = useRecovery();
  const [copied, setCopied] = React.useState(false);

  if (!transaction) return null;

  const getRiskColor = (score: number) => {
    if (score >= 80) return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
    if (score >= 50) return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
    return 'text-rose-400 bg-rose-500/10 border-rose-500/30';
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`https://rzp.io/i/recover-${transaction.id}`);
    setCopied(true);
    setNotification('Copied dynamic Razorpay payment link to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleOpenWhatsApp = () => {
    setActiveWhatsAppTx(transaction);
    setActiveTab('whatsapp');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/70 backdrop-blur-sm animate-fade-in flex justify-end">
      <div className="w-full max-w-2xl glass-card h-full overflow-y-auto border-l border-slate-800 p-6 flex flex-col justify-between space-y-6">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-white">{transaction.customerName}</h3>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                  {transaction.id}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">{transaction.companyName} • {transaction.customerEmail}</p>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Key Metrics Cards */}
          <div className="grid grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
              <span className="text-slate-400">Plan Amount</span>
              <div className="text-base font-extrabold font-mono text-white">
                ₹{transaction.amount.toLocaleString('en-IN')}
              </div>
              <div className="text-[10px] text-slate-400">{transaction.planName}</div>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
              <span className="text-slate-400">AI Recovery Score</span>
              <div className="flex items-center gap-1.5">
                <span className={`text-base font-extrabold px-2 py-0.5 rounded border text-xs ${getRiskColor(transaction.aiRiskScore)}`}>
                  {transaction.aiRiskScore}/100
                </span>
              </div>
              <div className="text-[10px] text-slate-400">High Success Probability</div>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
              <span className="text-slate-400">Current Status</span>
              <div>
                {transaction.status === 'recovered' ? (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    ✓ RECOVERED
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 animate-pulse">
                    ⚡ {transaction.status.toUpperCase()}
                  </span>
                )}
              </div>
              <div className="text-[10px] text-slate-400">Retry #{transaction.retryCount} of {transaction.maxRetries}</div>
            </div>
          </div>

          {/* AI Strategy Insights */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-blue-950/40 via-slate-900 to-indigo-950/40 border border-blue-500/30 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-blue-400">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>AI Recovery Strategy Deployed</span>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed">
              {transaction.aiStrategy}
            </p>
            <div className="flex items-center gap-3 pt-1 text-[11px] text-slate-400 font-mono">
              <span>Bank: {transaction.bankName}</span>
              <span>•</span>
              <span>Method: {transaction.paymentMethod}</span>
            </div>
          </div>

          {/* Timeline */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-blue-400" /> Event & AI Action Timeline
            </h4>

            <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
              {transaction.timeline.map((event) => (
                <div key={event.id} className="relative group">
                  <span className="absolute -left-6 top-1.5 w-3 h-3 rounded-full bg-blue-500 border-2 border-slate-900 ring-4 ring-slate-900" />
                  <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/80 space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-white">{event.title}</span>
                      <span className="text-[10px] font-mono text-slate-400">{event.timestamp}</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-normal">{event.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-slate-800 space-y-3">
          <div className="flex items-center gap-3">
            {transaction.status !== 'recovered' ? (
              <button
                onClick={() => recoverTransaction(transaction.id)}
                className="flex-1 py-2.5 px-4 rounded-xl font-semibold text-xs bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <CheckCircle className="w-4 h-4" />
                <span>Simulate Instant AI Recovery (₹{transaction.amount.toLocaleString('en-IN')})</span>
              </button>
            ) : (
              <div className="flex-1 py-2 px-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold text-center">
                🎉 Revenue Recovered & Added to Dashboard ARR!
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleOpenWhatsApp}
              className="flex-1 py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
              <span>Launch WhatsApp AI Chat</span>
            </button>

            <button
              onClick={handleCopyLink}
              className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Pay Link'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
