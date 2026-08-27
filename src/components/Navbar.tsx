import React from 'react';
import { useRecovery } from '../context/RecoveryContext';
import { Zap, Bot, ShieldCheck, PlayCircle, Bell, ExternalLink } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { metrics, setIsSimulatorOpen, notification } = useRecovery();

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80 px-4 lg:px-8 py-3 backdrop-blur-xl">
      <div className="flex items-center justify-between">
        {/* Left: Branding & Sub-heading */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-700 to-indigo-500 shadow-lg shadow-blue-500/30">
            <Bot className="w-6 h-6 text-white" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                Recover<span className="text-blue-500 font-extrabold">AI</span>
              </h1>
              <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                Razorpay Track
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              AI-Powered Autonomous Involuntary Churn & Payment Failure Recovery Engine
            </p>
          </div>
        </div>

        {/* Center: System Status Indicator */}
        <div className="hidden lg:flex items-center gap-4 px-4 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 radar-dot" />
            <span className="font-mono text-emerald-400 font-medium">Razorpay Webhooks: LIVE</span>
          </div>
          <span className="text-slate-700">|</span>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
            <span>AI Risk Scoring: 99.4% Uptime</span>
          </div>
          <span className="text-slate-700">|</span>
          <div className="flex items-center gap-2">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>ARR Recovered: <strong className="text-white font-semibold">₹{(metrics.totalRecoveredARR / 100000).toFixed(2)}L</strong></span>
          </div>
        </div>

        {/* Right: Simulation Action & Demo Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsSimulatorOpen(true)}
            className="flex items-center gap-2 px-4 py-2 text-xs md:text-sm font-semibold rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-lg shadow-blue-600/30 hover:shadow-blue-500/50 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <PlayCircle className="w-4 h-4 animate-pulse" />
            <span>Simulate Payment Failure</span>
          </button>

          <a
            href="https://razorpay.com/docs/webhooks/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 border border-slate-700 transition-colors"
          >
            <span>Razorpay Docs</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Dynamic Floating Toast Notification */}
      {notification && (
        <div className="absolute top-16 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-900/95 border border-blue-500/40 text-slate-100 text-xs md:text-sm shadow-2xl shadow-blue-900/40 backdrop-blur-xl animate-bounce">
          <Bell className="w-4 h-4 text-blue-400 shrink-0" />
          <span>{notification}</span>
        </div>
      )}
    </header>
  );
};
