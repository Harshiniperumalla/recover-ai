import React, { createContext, useContext, useState } from 'react';
import type { Transaction, WebhookLog, AIRule, AnalyticsMetrics, FailureReason, PaymentMethod } from '../types/recovery';
import { INITIAL_TRANSACTIONS, INITIAL_WEBHOOKS, INITIAL_AI_RULES, INITIAL_METRICS } from '../data/mockData';
import confetti from 'canvas-confetti';

interface RecoveryContextType {
  transactions: Transaction[];
  webhooks: WebhookLog[];
  rules: AIRule[];
  metrics: AnalyticsMetrics;
  activeTab: 'dashboard' | 'transactions' | 'whatsapp' | 'webhooks' | 'rules';
  setActiveTab: (tab: 'dashboard' | 'transactions' | 'whatsapp' | 'webhooks' | 'rules') => void;
  selectedTransaction: Transaction | null;
  setSelectedTransaction: (tx: Transaction | null) => void;
  isSimulatorOpen: boolean;
  setIsSimulatorOpen: (open: boolean) => void;
  triggerPaymentFailureSim: (data: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    planName: string;
    amount: number;
    failureReason: FailureReason;
    paymentMethod: PaymentMethod;
    bankName: string;
  }) => void;
  recoverTransaction: (txId: string) => void;
  toggleAIRule: (ruleId: string) => void;
  activeWhatsAppTx: Transaction | null;
  setActiveWhatsAppTx: (tx: Transaction | null) => void;
  notification: string | null;
  setNotification: (msg: string | null) => void;
}

const RecoveryContext = createContext<RecoveryContextType | undefined>(undefined);

export const RecoveryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [webhooks, setWebhooks] = useState<WebhookLog[]>(INITIAL_WEBHOOKS);
  const [rules, setRules] = useState<AIRule[]>(INITIAL_AI_RULES);
  const [metrics, setMetrics] = useState<AnalyticsMetrics>(INITIAL_METRICS);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'transactions' | 'whatsapp' | 'webhooks' | 'rules'>('dashboard');
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [isSimulatorOpen, setIsSimulatorOpen] = useState<boolean>(false);
  const [activeWhatsAppTx, setActiveWhatsAppTx] = useState<Transaction | null>(INITIAL_TRANSACTIONS[0]);
  const [notification, setNotification] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  const triggerPaymentFailureSim = (data: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    planName: string;
    amount: number;
    failureReason: FailureReason;
    paymentMethod: PaymentMethod;
    bankName: string;
  }) => {
    const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19);
    const newTxId = `pay_${Math.random().toString(36).substr(2, 9)}`;
    const subId = `sub_${Math.random().toString(36).substr(2, 9)}`;

    let strategy = 'AI Intelligent Salary & UPI Routing';
    let riskScore = 75;

    if (data.failureReason === 'INSUFFICIENT_FUNDS') {
      strategy = 'Salary Deposit Cycle Alignment + Smart UPI Intent Link';
      riskScore = 82;
    } else if (data.failureReason === 'CARD_EXPIRED') {
      strategy = 'Dynamic Mandate Upgrade to Razorpay e-NACH/UPI';
      riskScore = 65;
    } else if (data.failureReason === 'BANK_OUTAGE') {
      strategy = 'Bank CBS Uptime Deferral Circuit Breaker';
      riskScore = 25;
    } else if (data.failureReason === 'AUTHENTICATION_FAILED') {
      strategy = 'Immediate 1-Tap OTP Re-authentication via WhatsApp';
      riskScore = 90;
    }

    const newTx: Transaction = {
      id: newTxId,
      subscriptionId: subId,
      customerName: data.customerName,
      customerEmail: data.customerEmail,
      customerPhone: data.customerPhone,
      companyName: `${data.customerName.split(' ')[0]} Enterprise`,
      planName: data.planName,
      amount: data.amount,
      currency: 'INR',
      status: 'recovering',
      failureReason: data.failureReason,
      failureCode: `BAD_REQUEST_PAYMENT_${data.failureReason}`,
      paymentMethod: data.paymentMethod,
      bankName: data.bankName,
      aiRiskScore: riskScore,
      aiStrategy: strategy,
      recoveredAmount: 0,
      createdAt: timestamp,
      retryCount: 1,
      maxRetries: 3,
      dunningChannel: 'WhatsApp',
      timeline: [
        {
          id: `tl_${Date.now()}_1`,
          title: 'Razorpay payment.failed Webhook Received',
          timestamp: timestamp,
          type: 'webhook',
          details: `Simulated failure event captured for ${data.customerName} (₹${data.amount.toLocaleString('en-IN')}). Reason: ${data.failureReason}`
        },
        {
          id: `tl_${Date.now()}_2`,
          title: 'AI Recovery Agent Evaluated Plan',
          timestamp: timestamp,
          type: 'ai_analysis',
          details: `Strategy selected: ${strategy}. Risk Score: ${riskScore}/100.`
        },
        {
          id: `tl_${Date.now()}_3`,
          title: 'Automated Dunning Message Dispatched',
          timestamp: timestamp,
          type: 'dunning_sent',
          details: `WhatsApp message created with personalized Razorpay payment link.`
        }
      ]
    };

    const newWebhook: WebhookLog = {
      id: `evt_${Math.random().toString(36).substr(2, 9)}`,
      event: 'payment.failed',
      timestamp: timestamp,
      status: 'PROCESSED',
      processedByAI: true,
      payload: {
        entity: 'event',
        account_id: 'acc_RazorpaySimulated',
        event: 'payment.failed',
        payload: {
          payment: {
            entity: {
              id: newTxId,
              amount: data.amount * 100,
              currency: 'INR',
              status: 'failed',
              error_code: `BAD_REQUEST_${data.failureReason}`,
              customer_name: data.customerName,
              customer_email: data.customerEmail,
              bank: data.bankName
            }
          }
        }
      }
    };

    setTransactions((prev) => [newTx, ...prev]);
    setWebhooks((prev) => [newWebhook, ...prev]);
    setMetrics((prev) => ({
      ...prev,
      totalFailedARR: prev.totalFailedARR + data.amount,
      activeRecoveries: prev.activeRecoveries + 1
    }));

    setActiveWhatsAppTx(newTx);
    showToast(`⚡ Payment Failure Captured! AI Agent initialized recovery for ${data.customerName} (₹${data.amount.toLocaleString('en-IN')})`);
  };

  const recoverTransaction = (txId: string) => {
    const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19);

    setTransactions((prev) =>
      prev.map((tx) => {
        if (tx.id === txId && tx.status !== 'recovered') {
          const updatedTx: Transaction = {
            ...tx,
            status: 'recovered',
            recoveredAmount: tx.amount,
            recoveredAt: timestamp,
            timeline: [
              ...tx.timeline,
              {
                id: `tl_${Date.now()}_recovered`,
                title: 'Revenue Successfully Recovered via AI Agent',
                timestamp: timestamp,
                type: 'payment_recovered',
                details: `Razorpay payment.captured event confirmed ₹${tx.amount.toLocaleString('en-IN')}. Mandate restored.`
              }
            ]
          };

          // Trigger celebratory confetti effect
          try {
            confetti({
              particleCount: 80,
              spread: 60,
              origin: { y: 0.6 }
            });
          } catch {
            // Ignore if confetti fails
          }

          // Update metrics
          setMetrics((m) => {
            const newRecoveredARR = m.totalRecoveredARR + tx.amount;
            const newRate = Number(((newRecoveredARR / (m.totalFailedARR || 1)) * 100).toFixed(2));
            return {
              ...m,
              totalRecoveredARR: newRecoveredARR,
              recoveryRate: newRate,
              activeRecoveries: Math.max(0, m.activeRecoveries - 1),
              subscriptionsSaved: m.subscriptionsSaved + 1
            };
          });

          showToast(`🎉 Revenue Recovered! ₹${tx.amount.toLocaleString('en-IN')} added back to ARR for ${tx.customerName}!`);

          if (selectedTransaction?.id === txId) {
            setSelectedTransaction(updatedTx);
          }

          return updatedTx;
        }
        return tx;
      })
    );
  };

  const toggleAIRule = (ruleId: string) => {
    setRules((prev) =>
      prev.map((r) => (r.id === ruleId ? { ...r, enabled: !r.enabled } : r))
    );
  };

  return (
    <RecoveryContext.Provider
      value={{
        transactions,
        webhooks,
        rules,
        metrics,
        activeTab,
        setActiveTab,
        selectedTransaction,
        setSelectedTransaction,
        isSimulatorOpen,
        setIsSimulatorOpen,
        triggerPaymentFailureSim,
        recoverTransaction,
        toggleAIRule,
        activeWhatsAppTx,
        setActiveWhatsAppTx,
        notification,
        setNotification
      }}
    >
      {children}
    </RecoveryContext.Provider>
  );
};

export const useRecovery = () => {
  const context = useContext(RecoveryContext);
  if (!context) throw new Error('useRecovery must be used within RecoveryProvider');
  return context;
};
