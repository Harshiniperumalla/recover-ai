import React from 'react';
import { useRecovery } from '../context/RecoveryContext';
import { SlidersHorizontal, Sparkles, ToggleLeft, ToggleRight } from 'lucide-react';

export const AIRulesConfig: React.FC = () => {
  const { rules, toggleAIRule, setNotification } = useRecovery();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-blue-400" />
            <span>AI Recovery Strategy & Rules Engine</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 font-semibold">
              Autonomous
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Configure algorithmic retry timing, channel routing, and bank health circuit breakers
          </p>
        </div>
      </div>

      {/* Rules List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {rules.map((rule) => (
          <div
            key={rule.id}
            className={`glass-card rounded-2xl p-6 border transition-all ${
              rule.enabled
                ? 'border-blue-500/40 bg-gradient-to-b from-blue-950/20 to-slate-900/90'
                : 'border-slate-800 opacity-60'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold text-white">{rule.name}</h3>
                  <span className="text-[10px] px-2 py-0.5 rounded-full font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {rule.successRate}% Yield
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{rule.description}</p>
              </div>

              <button
                onClick={() => {
                  toggleAIRule(rule.id);
                  setNotification(`Toggled ${rule.name} rule ${!rule.enabled ? 'ON' : 'OFF'}`);
                }}
                className="text-slate-400 hover:text-white transition-colors cursor-pointer shrink-0"
              >
                {rule.enabled ? (
                  <ToggleRight className="w-8 h-8 text-blue-500" />
                ) : (
                  <ToggleLeft className="w-8 h-8 text-slate-600" />
                )}
              </button>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-800/80 space-y-2 text-xs">
              <div className="flex items-center justify-between text-slate-400">
                <span>Trigger Condition:</span>
                <span className="font-mono text-slate-200 text-[11px]">{rule.trigger}</span>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-[11px] text-slate-300 flex items-start gap-2">
                <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                <span><strong>AI Action:</strong> {rule.action}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
