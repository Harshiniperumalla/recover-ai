import React, { useState, useEffect } from 'react';
import { useRecovery } from '../context/RecoveryContext';
import { Send, CheckCheck, Bot, Sparkles, Phone, Video, MoreVertical, CreditCard, ShieldCheck, Zap } from 'lucide-react';
import type { WhatsAppMessage } from '../types/recovery';

export const WhatsAppSimulator: React.FC = () => {
  const { activeWhatsAppTx, transactions, setActiveWhatsAppTx, recoverTransaction } = useRecovery();

  const currentTx = activeWhatsAppTx || transactions[0];

  const [messages, setMessages] = useState<WhatsAppMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Initialize WhatsApp chat history whenever target customer changes
  useEffect(() => {
    if (!currentTx) return;

    const initialMessages: WhatsAppMessage[] = [
      {
        id: 'w1',
        sender: 'ai',
        timestamp: '10:00 AM',
        text: `Hi ${currentTx.customerName.split(' ')[0]} 👋, your subscription for *${currentTx.planName}* (₹${currentTx.amount.toLocaleString('en-IN')}) was declined by ${currentTx.bankName} due to *${currentTx.failureReason.replace('_', ' ')}*.`,
        interactiveOptions: [
          { label: 'Why did it fail?', action: 'why_failed' },
          { label: 'Pay via UPI Link', action: 'pay_upi' },
          { label: 'Update Payment Card', action: 'update_card' }
        ],
        paymentLink: {
          url: `https://rzp.io/i/recover-${currentTx.id}`,
          amount: currentTx.amount,
          plan: currentTx.planName
        }
      }
    ];

    setMessages(initialMessages);
  }, [currentTx?.id]);

  const handleSendMessage = (textToSend?: string) => {
    const query = textToSend || inputText;
    if (!query.trim() || !currentTx) return;

    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const userMsg: WhatsAppMessage = {
      id: `w_user_${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: timeStr
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      let aiResponseText = '';
      let includePaymentCard = false;

      const lower = query.toLowerCase();

      if (lower.includes('why') || lower.includes('fail') || query === 'why_failed') {
        aiResponseText = `Your transaction failed because ${currentTx.bankName} returned: *${currentTx.failureCode}*. This often occurs when your account is awaiting salary credit or daily bank mandate limits are met. Would you like to pay with 1-click UPI instead?`;
        includePaymentCard = true;
      } else if (lower.includes('upi') || lower.includes('pay') || query === 'pay_upi') {
        aiResponseText = `Great! Here is your instant Razorpay UPI Intent link. Tap below to complete payment via Google Pay, PhonePe, or Paytm:`;
        includePaymentCard = true;
      } else if (lower.includes('card') || query === 'update_card') {
        aiResponseText = `You can securely update your recurring credit/debit card mandate directly on Razorpay's PCI-DSS compliant vault. Tap the smart link below to update:`;
        includePaymentCard = true;
      } else {
        aiResponseText = `I am RecoverAI, your autonomous billing assistant for Razorpay. I can help you complete your payment for ${currentTx.planName} (₹${currentTx.amount.toLocaleString('en-IN')}) or update your mandate.`;
        includePaymentCard = true;
      }

      const aiMsg: WhatsAppMessage = {
        id: `w_ai_${Date.now()}`,
        sender: 'ai',
        text: aiResponseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        paymentLink: includePaymentCard
          ? {
              url: `https://rzp.io/i/recover-${currentTx.id}`,
              amount: currentTx.amount,
              plan: currentTx.planName
            }
          : undefined
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1000);
  };

  const handlePayViaChat = () => {
    if (!currentTx) return;
    recoverTransaction(currentTx.id);

    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const successMsg: WhatsAppMessage = {
      id: `w_success_${Date.now()}`,
      sender: 'ai',
      text: `🎉 *Payment Captured Successfully!* Razorpay confirmed receipt of ₹${currentTx.amount.toLocaleString('en-IN')}. Your *${currentTx.planName}* is fully active. Thank you!`,
      timestamp: timeStr
    };

    setMessages((prev) => [...prev, successMsg]);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span>Conversational AI Dunning Agent</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-semibold flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> WhatsApp Live Simulator
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Test how RecoverAI engages customers on WhatsApp to rescue failed subscriptions
          </p>
        </div>

        {/* Customer Selector Dropdown */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">Target Customer:</span>
          <select
            value={currentTx?.id || ''}
            onChange={(e) => {
              const found = transactions.find((t) => t.id === e.target.value);
              if (found) setActiveWhatsAppTx(found);
            }}
            className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-blue-500"
          >
            {transactions.map((t) => (
              <option key={t.id} value={t.id}>
                {t.customerName} (₹{t.amount.toLocaleString('en-IN')}) - {t.status}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Grid: Left Customer Info / Right Phone Mockup */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side (5 cols): AI Strategy Context */}
        <div className="lg:col-span-5 space-y-4">
          <div className="glass-card rounded-2xl p-5 border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Bot className="w-4 h-4 text-blue-400" />
              <span>AI Agent Context & Telemetry</span>
            </h3>

            {currentTx && (
              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                  <div className="text-slate-400">Selected Customer</div>
                  <div className="font-bold text-white text-sm">{currentTx.customerName}</div>
                  <div className="text-[11px] font-mono text-slate-400">{currentTx.customerPhone}</div>
                </div>

                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                  <div className="text-slate-400">Recovery Strategy</div>
                  <div className="font-semibold text-blue-400">{currentTx.aiStrategy}</div>
                </div>

                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                  <div className="text-slate-400">Razorpay Link Metadata</div>
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span>Amount: ₹{currentTx.amount.toLocaleString('en-IN')}</span>
                    <span className="text-emerald-400 font-semibold">UPI Autopay Ready</span>
                  </div>
                </div>
              </div>
            )}

            <div className="p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs text-slate-300 space-y-1">
              <div className="font-semibold text-blue-400 flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span>Evaluator Tip</span>
              </div>
              <p className="text-[11px] leading-relaxed">
                Click the quick prompt buttons or type any message in the WhatsApp phone to see how the AI agent handles questions dynamically!
              </p>
            </div>
          </div>
        </div>

        {/* Right Side (7 cols): Smartphone Mockup Container */}
        <div className="lg:col-span-7 flex justify-center">
          <div className="w-full max-w-sm rounded-[36px] bg-slate-950 border-[6px] border-slate-800 shadow-2xl shadow-blue-900/40 overflow-hidden flex flex-col h-[600px] relative">
            {/* Phone Notch & Status Bar */}
            <div className="bg-slate-900 px-6 py-2 flex items-center justify-between text-[10px] text-slate-400 font-mono select-none">
              <span>9:41</span>
              <div className="w-20 h-4 rounded-full bg-slate-950 border border-slate-800 mx-auto" />
              <div className="flex items-center gap-1">
                <span>5G</span>
                <span>100%</span>
              </div>
            </div>

            {/* WhatsApp Header */}
            <div className="bg-[#075e54] px-4 py-3 text-white flex items-center justify-between shadow-md select-none">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center font-bold text-xs shadow-inner">
                  RAI
                </div>
                <div>
                  <div className="font-bold text-xs flex items-center gap-1">
                    <span>Razorpay RecoverAI</span>
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-300 fill-emerald-300" />
                  </div>
                  <div className="text-[10px] text-emerald-100">Official Business Account</div>
                </div>
              </div>

              <div className="flex items-center gap-3 text-emerald-100">
                <Video className="w-4 h-4 cursor-pointer" />
                <Phone className="w-4 h-4 cursor-pointer" />
                <MoreVertical className="w-4 h-4 cursor-pointer" />
              </div>
            </div>

            {/* Messages Chat Area */}
            <div className="flex-1 bg-[#0b141a] p-3 overflow-y-auto space-y-3 text-xs">
              <div className="text-center my-1">
                <span className="px-3 py-1 rounded-md bg-slate-900/80 text-[10px] text-slate-400 shadow">
                  🔒 Messages are end-to-end encrypted & verified by Razorpay
                </span>
              </div>

              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-2xl shadow-md text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#005c4b] text-white rounded-tr-none'
                        : 'bg-[#202c33] text-slate-100 rounded-tl-none border border-slate-700/50'
                    }`}
                  >
                    <p className="whitespace-pre-line">{msg.text}</p>

                    {/* Interactive Options if provided */}
                    {msg.interactiveOptions && (
                      <div className="mt-3 pt-2 border-t border-slate-700/60 space-y-1.5">
                        {msg.interactiveOptions.map((opt) => (
                          <button
                            key={opt.action}
                            onClick={() => handleSendMessage(opt.action)}
                            className="w-full text-center py-1.5 px-2 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 text-[11px] font-semibold transition-colors cursor-pointer"
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Dynamic Razorpay Payment Card inside WhatsApp */}
                    {msg.paymentLink && (
                      <div className="mt-3 p-3 rounded-xl bg-slate-900/90 border border-emerald-500/40 text-slate-200 space-y-2">
                        <div className="flex items-center justify-between text-[10px] text-emerald-400 font-semibold">
                          <span className="flex items-center gap-1">
                            <CreditCard className="w-3 h-3" /> Razorpay Smart Collect
                          </span>
                          <span>Instant UPI</span>
                        </div>
                        <div className="text-sm font-extrabold text-white font-mono">
                          ₹{msg.paymentLink.amount.toLocaleString('en-IN')}
                        </div>
                        <div className="text-[10px] text-slate-400">{msg.paymentLink.plan}</div>

                        <button
                          onClick={handlePayViaChat}
                          className="w-full py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/30 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Zap className="w-3.5 h-3.5 fill-slate-950" />
                          <span>Pay Now via Razorpay UPI</span>
                        </button>
                      </div>
                    )}

                    <div className="mt-1 text-[9px] text-slate-400 text-right flex items-center justify-end gap-1">
                      <span>{msg.timestamp}</span>
                      {msg.sender === 'user' && <CheckCheck className="w-3 h-3 text-cyan-400" />}
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-1 text-[11px] text-slate-400 bg-[#202c33] px-3 py-2 rounded-xl w-fit">
                  <span className="animate-pulse">RecoverAI is typing...</span>
                </div>
              )}
            </div>

            {/* Phone Input Box */}
            <div className="bg-[#202c33] p-2 flex items-center gap-2 border-t border-slate-800">
              <input
                type="text"
                placeholder="Type customer reply..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                className="flex-1 px-3 py-2 rounded-full bg-[#2a3942] text-xs text-white placeholder-slate-400 focus:outline-none"
              />
              <button
                onClick={() => handleSendMessage()}
                className="p-2 rounded-full bg-[#00a884] text-white hover:bg-[#008f70] transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
