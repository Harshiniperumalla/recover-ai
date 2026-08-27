import React from 'react';
import { useRecovery } from '../context/RecoveryContext';
import {
  TrendingUp,
  DollarSign,
  ShieldCheck,
  Zap,
  ArrowUpRight,
  Sparkles,
  PlayCircle,
  Clock,
  ChevronRight
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

export const DashboardOverview: React.FC = () => {
  const { metrics, transactions, setIsSimulatorOpen, recoverTransaction, setActiveTab, setSelectedTransaction } = useRecovery();

  const activeTransactions = transactions.filter((t) => t.status === 'recovering' || t.status === 'retrying');
  const recentTransactions = transactions.slice(0, 5);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner / Welcome Callout */}
      <div className="relative overflow-hidden rounded-2xl glass-card border border-blue-500/30 p-6 md:p-8 bg-gradient-to-r from-blue-950/60 via-slate-900/90 to-indigo-950/60">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 w-fit">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Razorpay AI Autonomous Revenue Recovery</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Turn Failed Razorpay Payments into Recovered ARR
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              RecoverAI intercepts <code className="text-blue-400 font-mono">payment.failed</code> webhooks, predicts optimal bank retry timing, and auto-engages customers over WhatsApp & UPI.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setIsSimulatorOpen(true)}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-xl shadow-blue-600/30 transition-all transform hover:-translate-y-0.5 cursor-pointer"
            >
              <PlayCircle className="w-4 h-4 animate-pulse" />
              <span>Run Payment Failure Simulator</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: Recovered ARR */}
        <div className="glass-card rounded-2xl p-5 border border-emerald-500/30 relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">Total Recovered ARR</span>
            <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl md:text-3xl font-extrabold text-white">
              {formatCurrency(metrics.totalRecoveredARR)}
            </h3>
            <div className="flex items-center gap-2 mt-2 text-xs">
              <span className="flex items-center text-emerald-400 font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" />
                {metrics.recoveryRate}% Rate
              </span>
              <span className="text-slate-400">vs 28% standard retry</span>
            </div>
          </div>
        </div>

        {/* KPI 2: Total Failed ARR At Risk */}
        <div className="glass-card rounded-2xl p-5 border border-slate-800 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Failed Volume</span>
            <div className="p-2.5 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/30">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl md:text-3xl font-extrabold text-white">
              {formatCurrency(metrics.totalFailedARR)}
            </h3>
            <p className="text-xs text-slate-400 mt-2">
              Captured across Razorpay Webhooks
            </p>
          </div>
        </div>

        {/* KPI 3: Subscriptions Retained */}
        <div className="glass-card rounded-2xl p-5 border border-indigo-500/30 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">Subscriptions Rescued</span>
            <div className="p-2.5 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl md:text-3xl font-extrabold text-white">
              {metrics.subscriptionsSaved}
            </h3>
            <p className="text-xs text-slate-400 mt-2">
              Prevented involuntary customer churn
            </p>
          </div>
        </div>

        {/* KPI 4: Active AI Recoveries */}
        <div className="glass-card rounded-2xl p-5 border border-amber-500/30 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">Active In-Flight</span>
            <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <Zap className="w-5 h-5 animate-pulse" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl md:text-3xl font-extrabold text-white">
              {activeTransactions.length}
            </h3>
            <p className="text-xs text-amber-300 mt-2 font-medium">
              AI retries & WhatsApp Dunning active
            </p>
          </div>
        </div>
      </div>

      {/* Analytics Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: ARR Recovery Trend Chart */}
        <div className="lg:col-span-2 glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <span>ARR Recovery Trajectory</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold">
                  +164% AI Boost
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                Comparison of RecoverAI vs Standard Razorpay Auto-Retry over time
              </p>
            </div>
          </div>

          <div className="h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={metrics.monthlyTrends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="recoveredGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="standardGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={11} tickFormatter={(val) => `₹${val / 1000}k`} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                  formatter={(value: any) => [`₹${Number(value).toLocaleString('en-IN')}`, '']}
                />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Area
                  type="monotone"
                  dataKey="recoveredARR"
                  name="RecoverAI Recovered ARR (₹)"
                  stroke="#10b981"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#recoveredGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="standardRecovery"
                  name="Default Standard Retries (₹)"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  fillOpacity={1}
                  fill="url(#standardGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Col: Failure Reason Breakdown */}
        <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
          <div>
            <h3 className="text-base font-bold text-white">Failure Reasons & AI Yield</h3>
            <p className="text-xs text-slate-400">Recovery success by root cause</p>
          </div>

          <div className="h-60 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={metrics.reasonBreakdown} layout="vertical" margin={{ top: 5, right: 10, left: 30, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                <XAxis type="number" stroke="#64748b" fontSize={11} domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
                <YAxis dataKey="reason" type="category" stroke="#94a3b8" fontSize={10} width={90} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                  formatter={(val: any) => [`${val}% Recovery Rate`, 'Yield']}
                />
                <Bar dataKey="percentage" fill="#0066ff" radius={[0, 6, 6, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Key Insight Box */}
          <div className="p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs text-slate-300 space-y-1">
            <div className="font-semibold text-blue-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Insight</span>
            </div>
            <p className="text-[11px] leading-relaxed">
              Insufficient funds failures show an <strong>88% recovery rate</strong> when dynamic WhatsApp UPI Intent links are dispatched on bank salary dates.
            </p>
          </div>
        </div>
      </div>

      {/* Live Recent Transactions Activity Feed */}
      <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-400" />
              <span>Live Recovery Activity Feed</span>
            </h3>
            <p className="text-xs text-slate-400">Recent Razorpay payment failures processed by RecoverAI</p>
          </div>

          <button
            onClick={() => setActiveTab('transactions')}
            className="flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300 cursor-pointer"
          >
            <span>View All ({transactions.length})</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/80 text-slate-400 uppercase tracking-wider text-[10px] border-b border-slate-800">
              <tr>
                <th className="px-4 py-3">Customer & Plan</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Failure Reason</th>
                <th className="px-4 py-3">AI Recovery Strategy</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Quick Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {recentTransactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="px-4 py-3.5">
                    <div className="font-semibold text-white">{tx.customerName}</div>
                    <div className="text-[11px] text-slate-400">{tx.planName}</div>
                  </td>
                  <td className="px-4 py-3 font-mono font-bold text-white">
                    ₹{tx.amount.toLocaleString('en-IN')}
                  </td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-rose-500/10 text-rose-300 border border-rose-500/20">
                      {tx.failureReason.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-300 text-[11px]">
                    <div className="flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 text-amber-400 shrink-0" />
                      <span>{tx.aiStrategy}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    {tx.status === 'recovered' ? (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                        ✓ Recovered
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30 animate-pulse">
                        ⚡ {tx.status.toUpperCase()}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {tx.status !== 'recovered' ? (
                      <button
                        onClick={() => recoverTransaction(tx.id)}
                        className="px-3 py-1 text-[11px] font-semibold rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 transition-all cursor-pointer"
                      >
                        Trigger Instant Recovery
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setSelectedTransaction(tx);
                          setActiveTab('transactions');
                        }}
                        className="px-3 py-1 text-[11px] font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-all cursor-pointer"
                      >
                        Inspect Timeline
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
