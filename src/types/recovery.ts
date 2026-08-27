export type FailureReason =
  | 'INSUFFICIENT_FUNDS'
  | 'AUTHENTICATION_FAILED'
  | 'CARD_EXPIRED'
  | 'BANK_OUTAGE'
  | 'GATEWAY_TIMEOUT'
  | 'MANDATE_HALTED';

export type PaymentMethod =
  | 'Credit Card'
  | 'Debit Card'
  | 'UPI Mandate'
  | 'Net Banking'
  | 'Recurring Mandate';

export type RecoveryStatus =
  | 'recovered'
  | 'recovering'
  | 'retrying'
  | 'failed'
  | 'scheduled';

export type DunningChannel = 'WhatsApp' | 'Email' | 'SMS' | 'UPI Intent';

export interface TimelineEvent {
  id: string;
  title: string;
  timestamp: string;
  type: 'webhook' | 'ai_analysis' | 'dunning_sent' | 'customer_interaction' | 'payment_recovered' | 'retry_attempt';
  details: string;
}

export interface Transaction {
  id: string;
  subscriptionId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  companyName: string;
  planName: string;
  amount: number;
  currency: string;
  status: RecoveryStatus;
  failureReason: FailureReason;
  failureCode: string;
  paymentMethod: PaymentMethod;
  bankName: string;
  aiRiskScore: number; // 1-100
  aiStrategy: string;
  recoveredAmount: number;
  recoveredAt?: string;
  createdAt: string;
  retryCount: number;
  maxRetries: number;
  nextRetryAt?: string;
  dunningChannel: DunningChannel;
  timeline: TimelineEvent[];
}

export interface WebhookLog {
  id: string;
  event: 'payment.failed' | 'invoice.payment_failed' | 'subscription.halted' | 'payment.authorized' | 'payment.captured';
  timestamp: string;
  payload: Record<string, unknown>;
  processedByAI: boolean;
  status: 'SUCCESS' | 'PROCESSED' | 'PENDING';
}

export interface AIRule {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  trigger: string;
  action: string;
  successRate: number;
}

export interface AnalyticsMetrics {
  totalFailedARR: number;
  totalRecoveredARR: number;
  recoveryRate: number;
  activeRecoveries: number;
  subscriptionsSaved: number;
  aiEfficiencyMultiplier: number;
  monthlyTrends: Array<{
    month: string;
    lostARR: number;
    recoveredARR: number;
    standardRecovery: number;
  }>;
  reasonBreakdown: Array<{
    reason: string;
    count: number;
    recovered: number;
    percentage: number;
  }>;
}

export interface WhatsAppMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  interactiveOptions?: Array<{ label: string; action: string }>;
  paymentLink?: {
    url: string;
    amount: number;
    plan: string;
  };
}
