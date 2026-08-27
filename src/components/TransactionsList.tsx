import React, { useState } from 'react';
import { useRecovery } from '../context/RecoveryContext';
import { Search, Filter, Sparkles, Eye, PlayCircle } from 'lucide-react';
import { CustomerDrawer } from './CustomerDrawer';

export const TransactionsList: React.FC = () => {
  const { transactions, selectedTransaction, setSelectedTransaction, recoverTransaction, setIsSimulatorOpen } = useRecovery();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [reasonFilter, setReasonFilter] = useState<string>('all');

  const filteredTransactions = transactions.filter((tx) => {
    const matchesSearch =
      tx.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.customerEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'all' || tx.status === statusFilter;
    const matchesReason = reasonFilter === 'all' || tx.failureReason === reasonFilter;

    return matchesSearch && matchesStatus && matchesReason;
  });

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span>Failed Payments Console</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 font-semibold">
              {transactions.length} Total Captured
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Monitor and trigger AI dunning strategies across all failed Razorpay transactions
          </p>
        </div>

        <button
          onClick={() => setIsSimulatorOpen(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs shadow-lg shadow-blue-600/30 transition-all cursor-pointer w-fit"
        >
          <PlayCircle className="w-4 h-4" />
          <span>Simulate Payment Failure</span>
        </button>
      </div>

      {/* Controls & Search Filter Bar */}
      <div className="glass-card rounded-2xl p-4 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by customer, email, or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto text-xs">
          <div className="flex items-center gap-1.5 text-slate-400">
            <Filter className="w-3.5 h-3.5" />
            <span>Filter:</span>
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Statuses</option>
            <option value="recovering">AI Recovering</option>
            <option value="retrying">Retrying Scheduled</option>
            <option value="recovered">Recovered Revenue</option>
          </select>

          <select
            value={reasonFilter}
            onChange={(e) => setReasonFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Failure Reasons</option>
            <option value="INSUFFICIENT_FUNDS">Insufficient Funds</option>
            <option value="CARD_EXPIRED">Card Expired</option>
            <option value="BANK_OUTAGE">Bank Outage</option>
            <option value="AUTHENTICATION_FAILED">Authentication / OTP Timeout</option>
            <option value="MANDATE_HALTED">Mandate Halted</option>
          </select>
        </div>
      </div>

      {/* Main Transactions Datatable */}
      <div className="glass-card rounded-2xl border border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/90 text-slate-400 uppercase tracking-wider text-[10px] border-b border-slate-800">
              <tr>
                <th className="px-4 py-3.5">Customer & Company</th>
                <th className="px-4 py-3.5">Amount (₹)</th>
                <th className="px-4 py-3.5">Failure Reason</th>
                <th className="px-4 py-3.5">Bank & Method</th>
                <th className="px-4 py-3.5">AI Risk Score</th>
                <th className="px-4 py-3.5">AI Recovery Strategy</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-slate-500">
                    No failed transactions match your filter query.
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((tx) => (
                  <tr
                    key={tx.id}
                    onClick={() => setSelectedTransaction(tx)}
                    className="hover:bg-slate-800/50 transition-colors cursor-pointer group"
                  >
                    <td className="px-4 py-4">
                      <div className="font-semibold text-white group-hover:text-blue-400 transition-colors">
                        {tx.customerName}
                      </div>
                      <div className="text-[11px] text-slate-400">{tx.customerEmail}</div>
                      <div className="text-[10px] text-slate-500 font-mono mt-0.5">{tx.id}</div>
                    </td>

                    <td className="px-4 py-4 font-mono font-extrabold text-white text-sm">
                      ₹{tx.amount.toLocaleString('en-IN')}
                    </td>

                    <td className="px-4 py-4">
                      <span className="px-2.5 py-1 rounded text-[10px] font-medium bg-rose-500/10 text-rose-300 border border-rose-500/20">
                        {tx.failureReason.replace('_', ' ')}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-slate-300">
                      <div className="font-medium text-white">{tx.bankName}</div>
                      <div className="text-[11px] text-slate-400">{tx.paymentMethod}</div>
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`font-mono font-bold text-xs px-2 py-0.5 rounded border ${
                            tx.aiRiskScore >= 80
                              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                              : tx.aiRiskScore >= 50
                              ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                              : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                          }`}
                        >
                          {tx.aiRiskScore}
                        </span>
                      </div>
                    </td>

                    <td className="px-4 py-4 max-w-xs text-slate-300 text-[11px]">
                      <div className="flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span className="truncate">{tx.aiStrategy}</span>
                      </div>
                    </td>

                    <td className="px-4 py-4">
                      {tx.status === 'recovered' ? (
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                          ✓ RECOVERED
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 animate-pulse">
                          ⚡ {tx.status.toUpperCase()}
                        </span>
                      )}
                    </td>

                    <td className="px-4 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-2">
                        {tx.status !== 'recovered' ? (
                          <button
                            onClick={() => recoverTransaction(tx.id)}
                            className="px-3 py-1.5 text-[11px] font-semibold rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 transition-all cursor-pointer"
                          >
                            Trigger Recovery
                          </button>
                        ) : null}

                        <button
                          onClick={() => setSelectedTransaction(tx)}
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
                          title="Inspect Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Detail Drawer Slide-over */}
      <CustomerDrawer transaction={selectedTransaction} onClose={() => setSelectedTransaction(null)} />
    </div>
  );
};
