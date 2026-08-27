import React from 'react';
import { useRecovery } from '../context/RecoveryContext';
import { LayoutDashboard, Receipt, MessageSquare, Activity, SlidersHorizontal, PlayCircle, ShieldCheck } from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, transactions, webhooks, setIsSimulatorOpen } = useRecovery();

  const activeRecoveriesCount = transactions.filter((t) => t.status === 'recovering' || t.status === 'retrying').length;
  const webhooksCount = webhooks.length;

  const navItems = [
    {
      id: 'dashboard' as const,
      label: 'Executive Dashboard',
      icon: LayoutDashboard,
      badge: null
    },
    {
      id: 'transactions' as const,
      label: 'Failed Payments Console',
      icon: Receipt,
      badge: activeRecoveriesCount > 0 ? `${activeRecoveriesCount} active` : null,
      badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30'
    },
    {
      id: 'whatsapp' as const,
      label: 'WhatsApp AI Agent',
      icon: MessageSquare,
      badge: 'Live Simulator',
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
    },
    {
      id: 'webhooks' as const,
      label: 'Razorpay Webhook Stream',
      icon: Activity,
      badge: `${webhooksCount} events`,
      badgeColor: 'bg-blue-500/20 text-blue-300 border-blue-500/30'
    },
    {
      id: 'rules' as const,
      label: 'AI Strategy & Rules',
      icon: SlidersHorizontal,
      badge: '4 Rules'
    }
  ];

  return (
    <aside className="w-full lg:w-64 glass-panel border-r border-slate-800/80 p-4 flex flex-col justify-between gap-6 shrink-0 min-h-[calc(100vh-65px)]">
      <div className="space-y-6">
        {/* Navigation Section */}
        <div>
          <h2 className="px-3 text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
            Core Recovery Platform
          </h2>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-blue-600/15 text-blue-400 border border-blue-500/30 shadow-md shadow-blue-900/20'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>

                  {item.badge && (
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-semibold border ${
                        item.badgeColor || 'bg-slate-800 text-slate-400 border-slate-700'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Razorpay Integration Details */}
        <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800/80 space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Razorpay Stack Info</span>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Connected to Razorpay Standard Checkout & Subscription Mandate APIs v1.
          </p>
          <div className="pt-1 flex items-center justify-between text-[10px] text-slate-500 font-mono">
            <span>Env: Sandbox</span>
            <span className="text-emerald-400">● Operational</span>
          </div>
        </div>
      </div>

      {/* Footer Quick Action */}
      <div className="p-4 rounded-2xl bg-gradient-to-b from-blue-950/40 to-slate-900/90 border border-blue-500/20 text-center space-y-3">
        <div className="mx-auto w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
          <PlayCircle className="w-4 h-4 text-blue-400 animate-spin" style={{ animationDuration: '6s' }} />
        </div>
        <div>
          <h4 className="text-xs font-semibold text-slate-200">Razorpay Evaluator Mode</h4>
          <p className="text-[11px] text-slate-400 mt-1">
            Test how AI rescues payment failures in real time.
          </p>
        </div>
        <button
          onClick={() => setIsSimulatorOpen(true)}
          className="w-full py-1.5 px-3 rounded-lg text-xs font-semibold bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 border border-blue-500/40 transition-colors cursor-pointer"
        >
          Launch Failure Test
        </button>
      </div>
    </aside>
  );
};
