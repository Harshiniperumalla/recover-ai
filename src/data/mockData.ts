import type { Transaction, WebhookLog, AIRule, AnalyticsMetrics } from '../types/recovery';

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'pay_Nkx92Hj81a9',
    subscriptionId: 'sub_G7h392019a',
    customerName: 'Aarav Sharma',
    customerEmail: 'aarav.sharma@techcorp.in',
    customerPhone: '+91 98765 43210',
    companyName: 'TechCorp India',
    planName: 'Enterprise SaaS Annual',
    amount: 149999,
    currency: 'INR',
    status: 'recovered',
    failureReason: 'INSUFFICIENT_FUNDS',
    failureCode: 'BAD_REQUEST_PAYMENT_FAILED_INSUFFICIENT_FUNDS',
    paymentMethod: 'Credit Card',
    bankName: 'HDFC Bank',
    aiRiskScore: 84,
    aiStrategy: 'Salary Cycle Retry + WhatsApp Smart UPI Link',
    recoveredAmount: 149999,
    recoveredAt: '2026-08-26 14:32:10',
    createdAt: '2026-08-25 09:15:00',
    retryCount: 2,
    maxRetries: 4,
    dunningChannel: 'WhatsApp',
    timeline: [
      {
        id: 't1',
        title: 'Razorpay Webhook Received',
        timestamp: '2026-08-25 09:15:02',
        type: 'webhook',
        details: 'Event payment.failed received for sub_G7h392019a. Code: INSUFFICIENT_FUNDS.'
      },
      {
        id: 't2',
        title: 'AI Risk Engine Assessment',
        timestamp: '2026-08-25 09:15:05',
        type: 'ai_analysis',
        details: 'High-value customer (LTV: ₹4.5L). Identified salary deposit window (26th). Auto-retry scheduled.'
      },
      {
        id: 't3',
        title: 'Personalized WhatsApp Sent',
        timestamp: '2026-08-25 10:00:00',
        type: 'dunning_sent',
        details: 'Dispatched dynamic Razorpay UPI Intent link with 1-click payment option.'
      },
      {
        id: 't4',
        title: 'Customer Interacted',
        timestamp: '2026-08-26 14:30:12',
        type: 'customer_interaction',
        details: 'Customer opened WhatsApp link and selected GPay UPI.'
      },
      {
        id: 't5',
        title: 'Revenue Successfully Recovered',
        timestamp: '2026-08-26 14:32:10',
        type: 'payment_recovered',
        details: 'Razorpay payment.captured event confirmed ₹1,49,999. Mandate auto-renewed.'
      }
    ]
  },
  {
    id: 'pay_M82jFk30192',
    subscriptionId: 'sub_P91820491b',
    customerName: 'Priya Patel',
    customerEmail: 'priya.patel@designstudio.io',
    customerPhone: '+91 99887 76655',
    companyName: 'Studio Chroma',
    planName: 'Pro Creator Monthly',
    amount: 24999,
    currency: 'INR',
    status: 'recovering',
    failureReason: 'CARD_EXPIRED',
    failureCode: 'BAD_REQUEST_PAYMENT_CARD_EXPIRED',
    paymentMethod: 'Debit Card',
    bankName: 'ICICI Bank',
    aiRiskScore: 68,
    aiStrategy: 'Direct Mandate Migration to Razorpay Smart Collect UPI',
    recoveredAmount: 0,
    createdAt: '2026-08-26 11:20:00',
    retryCount: 1,
    maxRetries: 3,
    nextRetryAt: '2026-08-27 10:00:00',
    dunningChannel: 'WhatsApp',
    timeline: [
      {
        id: 't1',
        title: 'Razorpay Webhook Received',
        timestamp: '2026-08-26 11:20:01',
        type: 'webhook',
        details: 'Event subscription.halted. ICICI Debit card expired.'
      },
      {
        id: 't2',
        title: 'AI Recovery Strategy Triggered',
        timestamp: '2026-08-26 11:20:04',
        type: 'ai_analysis',
        details: 'Card retry will fail. Switching payment method to e-NACH / UPI Mandate setup.'
      },
      {
        id: 't3',
        title: 'WhatsApp Update Request Sent',
        timestamp: '2026-08-26 11:22:00',
        type: 'dunning_sent',
        details: 'Sent interactive mandate card renewal link with auto-fill.'
      }
    ]
  },
  {
    id: 'pay_K9102847192',
    subscriptionId: 'sub_L829104812',
    customerName: 'Rohan Mehta',
    customerEmail: 'rohan@fintechlabs.in',
    customerPhone: '+91 97654 32109',
    companyName: 'FinTech Labs',
    planName: 'Scale Plan Quarterly',
    amount: 89999,
    currency: 'INR',
    status: 'retrying',
    failureReason: 'BANK_OUTAGE',
    failureCode: 'GATEWAY_ERROR_BANK_SYSTEM_DOWN',
    paymentMethod: 'Net Banking',
    bankName: 'SBI',
    aiRiskScore: 22,
    aiStrategy: 'Bank Outage Auto-Deferral (Waiting for SBI CBS Recovery)',
    recoveredAmount: 0,
    createdAt: '2026-08-26 18:45:00',
    retryCount: 1,
    maxRetries: 4,
    nextRetryAt: '2026-08-26 23:00:00',
    dunningChannel: 'Email',
    timeline: [
      {
        id: 't1',
        title: 'Razorpay Webhook Received',
        timestamp: '2026-08-26 18:45:02',
        type: 'webhook',
        details: 'State: GATEWAY_ERROR. Core Banking System (CBS) timeout at SBI.'
      },
      {
        id: 't2',
        title: 'AI Smart Health Check',
        timestamp: '2026-08-26 18:45:06',
        type: 'ai_analysis',
        details: 'SBI success rate dropped to 14%. AI suppressed immediate retry to protect authorization rate.'
      }
    ]
  },
  {
    id: 'pay_B7192049182',
    subscriptionId: 'sub_M719284019',
    customerName: 'Neha Verma',
    customerEmail: 'neha.verma@cloudapps.co',
    customerPhone: '+91 91234 56789',
    companyName: 'CloudApps Technologies',
    planName: 'Merchant Scale Pro',
    amount: 199999,
    currency: 'INR',
    status: 'recovered',
    failureReason: 'AUTHENTICATION_FAILED',
    failureCode: 'BAD_REQUEST_PAYMENT_OTP_TIMEOUT',
    paymentMethod: 'Credit Card',
    bankName: 'Axis Bank',
    aiRiskScore: 92,
    aiStrategy: 'Instant 15-min Smart Prompt + UPI Autopay Backup',
    recoveredAmount: 199999,
    recoveredAt: '2026-08-26 19:15:00',
    createdAt: '2026-08-26 18:50:00',
    retryCount: 1,
    maxRetries: 3,
    dunningChannel: 'WhatsApp',
    timeline: [
      {
        id: 't1',
        title: 'Razorpay Webhook Received',
        timestamp: '2026-08-26 18:50:00',
        type: 'webhook',
        details: 'OTP timed out during 3DS authentication flow.'
      },
      {
        id: 't2',
        title: 'AI Immediate Recovery Agent',
        timestamp: '2026-08-26 18:50:03',
        type: 'ai_analysis',
        details: 'Customer active on phone. Dispatched instant WhatsApp notification with 1-tap re-auth.'
      },
      {
        id: 't3',
        title: 'Payment Successfully Captured',
        timestamp: '2026-08-26 19:15:00',
        type: 'payment_recovered',
        details: 'Payment authorized via Razorpay UPI Autopay.'
      }
    ]
  },
  {
    id: 'pay_Q6192847193',
    subscriptionId: 'sub_X910284712',
    customerName: 'Vikramaditya Roy',
    customerEmail: 'vikram@logisticsplus.com',
    customerPhone: '+91 98112 23344',
    companyName: 'Logistics Plus',
    planName: 'Enterprise Logistics Suite',
    amount: 350000,
    currency: 'INR',
    status: 'scheduled',
    failureReason: 'MANDATE_HALTED',
    failureCode: 'BAD_REQUEST_RECURRING_MANDATE_EXCEEDED_LIMIT',
    paymentMethod: 'Recurring Mandate',
    bankName: 'Kotak Bank',
    aiRiskScore: 75,
    aiStrategy: 'Dynamic Split Payment Link & Multi-Account Mandate',
    recoveredAmount: 0,
    createdAt: '2026-08-26 21:10:00',
    retryCount: 0,
    maxRetries: 4,
    nextRetryAt: '2026-08-27 09:30:00',
    dunningChannel: 'WhatsApp',
    timeline: [
      {
        id: 't1',
        title: 'Razorpay Webhook Received',
        timestamp: '2026-08-26 21:10:01',
        type: 'webhook',
        details: 'Mandate limit exceeded ₹1,00,000 RBI cap.'
      },
      {
        id: 't2',
        title: 'AI Smart Mandate Router',
        timestamp: '2026-08-26 21:10:05',
        type: 'ai_analysis',
        details: 'Constructed corporate netbanking e-Mandate approval workflow.'
      }
    ]
  }
];

export const INITIAL_WEBHOOKS: WebhookLog[] = [
  {
    id: 'evt_9102849182',
    event: 'payment.failed',
    timestamp: '2026-08-26 22:15:30',
    status: 'PROCESSED',
    processedByAI: true,
    payload: {
      entity: 'event',
      account_id: 'acc_RazorpayInternship2026',
      event: 'payment.failed',
      contains: ['payment'],
      payload: {
        payment: {
          entity: {
            id: 'pay_Nkx92Hj81a9',
            amount: 14999900,
            currency: 'INR',
            status: 'failed',
            order_id: 'order_G7h392019a',
            method: 'card',
            error_code: 'BAD_REQUEST_PAYMENT_FAILED_INSUFFICIENT_FUNDS',
            error_description: 'The payment failed due to insufficient funds in customer bank account.',
            error_source: 'bank',
            error_step: 'payment_authorization',
            error_reason: 'insufficient_funds',
            bank: 'HDFC'
          }
        }
      }
    }
  },
  {
    id: 'evt_8192048192',
    event: 'subscription.halted',
    timestamp: '2026-08-26 21:40:12',
    status: 'PROCESSED',
    processedByAI: true,
    payload: {
      entity: 'event',
      account_id: 'acc_RazorpayInternship2026',
      event: 'subscription.halted',
      contains: ['subscription'],
      payload: {
        subscription: {
          entity: {
            id: 'sub_P91820491b',
            plan_id: 'plan_ProCreator',
            status: 'halted',
            current_start: 1787654400,
            current_end: 1790246400,
            ended_at: null,
            quantity: 1,
            notes: {
              customer_email: 'priya.patel@designstudio.io',
              ai_recovery_enrolled: 'true'
            }
          }
        }
      }
    }
  },
  {
    id: 'evt_7102847192',
    event: 'invoice.payment_failed',
    timestamp: '2026-08-26 20:10:05',
    status: 'PROCESSED',
    processedByAI: true,
    payload: {
      entity: 'event',
      account_id: 'acc_RazorpayInternship2026',
      event: 'invoice.payment_failed',
      contains: ['invoice'],
      payload: {
        invoice: {
          entity: {
            id: 'inv_K9102847192',
            amount: 8999900,
            status: 'unpaid',
            attempts: 1,
            billing_start: 1787500000,
            billing_end: 1795000000
          }
        }
      }
    }
  }
];

export const INITIAL_AI_RULES: AIRule[] = [
  {
    id: 'rule_1',
    name: 'Salary Cycle Smart Timing',
    description: 'Triggers auto-retries on the 1st, 5th, and 26th of the month when salary deposits occur in Indian bank accounts.',
    enabled: true,
    trigger: 'Failure Code: INSUFFICIENT_FUNDS',
    action: 'Schedule retry at 10:00 AM on next salary date + send WhatsApp UPI Intent link.',
    successRate: 88.4
  },
  {
    id: 'rule_2',
    name: 'Bank Uptime Circuit Breaker',
    description: 'Monitors SBI, HDFC, ICICI, Axis core bank servers. Halts retries during nationwide gateway degradation.',
    enabled: true,
    trigger: 'Failure Code: BANK_OUTAGE (Success rate < 30%)',
    action: 'Pause retries for 4 hours. Resume when bank API health score > 95%.',
    successRate: 94.2
  },
  {
    id: 'rule_3',
    name: 'Card Expiry -> Smart Collect UPI Migration',
    description: 'When card expires or halts mandate, automatically generate dynamic Razorpay Virtual Account / UPI Mandate link.',
    enabled: true,
    trigger: 'Failure Code: CARD_EXPIRED or MANDATE_HALTED',
    action: 'Send interactive WhatsApp card update widget with 1-tap GPay/PhonePe mandate link.',
    successRate: 79.1
  },
  {
    id: 'rule_4',
    name: 'High-LTV Customer VIP Recovery Agent',
    description: 'For customer subscriptions > ₹50,000, launch conversational AI bot on WhatsApp with custom grace period offer.',
    enabled: true,
    trigger: 'Plan Amount >= ₹50,000',
    action: 'Assign AI Concierge, send 48-hour payment extension guarantee, offer custom GST invoice.',
    successRate: 91.8
  }
];

export const INITIAL_METRICS: AnalyticsMetrics = {
  totalFailedARR: 2485000,
  totalRecoveredARR: 1840000,
  recoveryRate: 74.04,
  activeRecoveries: 14,
  subscriptionsSaved: 142,
  aiEfficiencyMultiplier: 2.8,
  monthlyTrends: [
    { month: 'Mar', lostARR: 320000, recoveredARR: 180000, standardRecovery: 90000 },
    { month: 'Apr', lostARR: 410000, recoveredARR: 290000, standardRecovery: 110000 },
    { month: 'May', lostARR: 380000, recoveredARR: 285000, standardRecovery: 105000 },
    { month: 'Jun', lostARR: 520000, recoveredARR: 410000, standardRecovery: 140000 },
    { month: 'Jul', lostARR: 610000, recoveredARR: 490000, standardRecovery: 160000 },
    { month: 'Aug', lostARR: 750000, recoveredARR: 580000, standardRecovery: 190000 }
  ],
  reasonBreakdown: [
    { reason: 'Insufficient Funds', count: 58, recovered: 48, percentage: 82.7 },
    { reason: 'Card Expired / Mandate Halted', count: 34, recovered: 27, percentage: 79.4 },
    { reason: 'Authentication / OTP Timeout', count: 28, recovered: 25, percentage: 89.2 },
    { reason: 'Bank Server Outage', count: 22, recovered: 19, percentage: 86.3 }
  ]
};
