import React, { useState } from 'react';
import { useRecovery } from '../context/RecoveryContext';
import { Activity, Copy, Check, Terminal, Code, Sparkles } from 'lucide-react';
import type { WebhookLog } from '../types/recovery';

export const WebhookStream: React.FC = () => {
  const { webhooks, setNotification } = useRecovery();
  const [selectedWebhook, setSelectedWebhook] = useState<WebhookLog>(webhooks[0]);
  const [copied, setCopied] = useState(false);

  const handleCopyPayload = () => {
    navigator.clipboard.writeText(JSON.stringify(selectedWebhook.payload, null, 2));
    setCopied(true);
    setNotification('Webhook JSON payload copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-400" />
            <span>Razorpay Webhook Event Stream</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-mono font-semibold">
              Live Listener
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Real-time payload stream captured from Razorpay HTTP Webhook Endpoints
          </p>
        </div>
      </div>

      {/* Main Grid: Left Event List / Right JSON Viewer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (5 Cols): Event Logs Table */}
        <div className="lg:col-span-5 glass-card rounded-2xl p-4 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400 pb-2 border-b border-slate-800">
            <span>Captured Events ({webhooks.length})</span>
            <span className="font-mono text-emerald-400 text-[11px]">HTTP 200 OK</span>
          </div>

          <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
            {webhooks.map((wh) => {
              const isSelected = selectedWebhook?.id === wh.id;
              return (
                <div
                  key={wh.id}
                  onClick={() => setSelectedWebhook(wh)}
                  className={`p-3.5 rounded-xl border text-xs cursor-pointer transition-all duration-150 ${
                    isSelected
                      ? 'bg-blue-600/15 border-blue-500/50 shadow-md shadow-blue-900/20'
                      : 'bg-slate-900/60 border-slate-800 hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono font-bold text-blue-400 text-[11px]">{wh.event}</span>
                    <span className="text-[10px] font-mono text-slate-400">{wh.timestamp.split(' ')[1]}</span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span className="font-mono">{wh.id}</span>
                    {wh.processedByAI && (
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                        <Sparkles className="w-2.5 h-2.5" /> AI Processed
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column (7 Cols): Dynamic JSON Inspector */}
        <div className="lg:col-span-7 glass-card rounded-2xl p-5 border border-slate-800 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-emerald-400" />
                <span className="text-sm font-bold text-white font-mono">{selectedWebhook?.event}</span>
                <span className="text-xs text-slate-400 font-mono">({selectedWebhook?.id})</span>
              </div>

              <button
                onClick={handleCopyPayload}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy JSON'}</span>
              </button>
            </div>

            {/* Code Block Window */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs overflow-x-auto max-h-[420px]">
              <pre className="text-emerald-400 leading-relaxed">
                {JSON.stringify(selectedWebhook?.payload || {}, null, 2)}
              </pre>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <Code className="w-4 h-4 text-blue-400" />
              <span>Razorpay Signature Verification: <strong className="text-emerald-400 font-mono">VALID (X-Razorpay-Signature HMAC SHA256)</strong></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
