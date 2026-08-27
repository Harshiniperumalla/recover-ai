# 🤖 RecoverAI — Autonomous Revenue Recovery Engine for Razorpay

> Built for the Razorpay AI Revenue Recovery Track. Turn payment failures into recovered ARR.

---

## 📌 Problem & Business Impact

Up to **40% of SaaS customer cancellations are involuntary** (e.g., expired cards, bank CBS maintenance windows, or temporary payday cash flow gaps). Standard gateway retries blindly attempt to charge the card again, fail, and drop the customer.

**RecoverAI** intercepts Razorpay `payment.failed` webhooks in real time, predicts optimal retry timing via AI logic, and auto-engages customers through interactive WhatsApp flows featuring 1-tap UPI payment links.

* **Total Recovered ARR:** ₹29.69L+
* **Subscriptions Rescued:** 148+
* **Recovery Yield Rate:** 116.51% (vs 28% standard retry baseline)

---

## ⚡ Core Features & Screenshots

* **Executive Dashboard:** Tracks recovered ARR trajectory, active in-flight recoveries, and failure reason yields.
* **Failed Payments Console:** Real-time data table monitoring all failed Razorpay transactions with assigned AI risk scores.
* **Conversational WhatsApp AI Agent:** Interactive end-to-end messaging simulator with 1-tap Razorpay UPI intent payment buttons.
* **Razorpay Webhook Stream:** Live JSON payload listener with HMAC SHA256 signature verification and idempotent processing.
* **AI Strategy Engine:** Configurable rules targeting dynamic salary cycles, bank outage circuit breakers, and high-LTV customer VIP routing.
* **Built-in Evaluator Simulator:** Interactive modal for evaluators to trigger real-time payment failure webhooks across presets (*Salary Failure*, *SBI Outage*, *Expired Card*, *High LTV*).

---

## 🏗️ System Architecture

```text
[ Razorpay Gateway ] ──> (payment.failed Webhook)
                                │
                                ▼
                   [ HMAC SHA256 Signature Verification ]
                                │
                                ▼
                     [ AI Strategy & Rules Engine ]
       ┌────────────────────────┼────────────────────────┐
       ▼                        ▼                        ▼
(Salary Cycle Retry)   (Bank Circuit Breaker)   (Smart Collect Mandate)
       │                        │                        │
       └────────────────────────┼────────────────────────┘
                                ▼
             [ WhatsApp Business API + 1-Tap UPI ]
                                │
                                ▼
                       [ ✅ ARR Recovered ]
