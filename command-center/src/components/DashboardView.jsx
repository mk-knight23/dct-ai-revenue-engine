import React from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  Clock, 
  Target, 
  Cpu, 
  Users, 
  Building, 
  ArrowUpRight,
  ShieldAlert,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { executiveMetrics, uaeEnterprises, crmDeals } from '../data/mockData';

export default function DashboardView({ onSelectEnterprise, onNavigateTab }) {
  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-[#0D1527] via-[#101D38] to-[#0A1224] border border-teal-500/30 relative overflow-hidden shadow-xl">
        <div className="absolute right-0 top-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-teal-500/15 border border-teal-500/40 text-teal-300 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Commercial Operating System for Dream Come True</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">
            AI-Native Enterprise Client Acquisition & Revenue Engine
          </h1>
          <p className="text-xs text-slate-300 mt-2 leading-relaxed">
            Transitioning DCT from traditional IT services into an automated AI transformation powerhouse. 
            Scanning UAE enterprise accounts, building pre-emptive working proof, and scaling predictable multi-million AED recurring revenue.
          </p>
          <div className="flex items-center gap-3 mt-4">
            <button
              onClick={() => onNavigateTab('engine-flow')}
              className="px-4 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs transition-all shadow-lg shadow-teal-500/25 flex items-center gap-2"
            >
              <Cpu className="w-4 h-4" />
              Launch Live Prototype Flow
            </button>
            <button
              onClick={() => onNavigateTab('interview')}
              className="px-4 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-xs transition-all"
            >
              View Interview Strategy Deck
            </button>
          </div>
        </div>
      </div>

      {/* KPI Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-[#0D1527] border border-slate-800/80 hover:border-teal-500/40 transition-all">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium">Active Pipeline Value</span>
            <DollarSign className="w-4 h-4 text-teal-400" />
          </div>
          <div className="text-2xl font-bold text-white mt-2">AED {executiveMetrics.activePipelineValueAED}</div>
          <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 mt-1">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+142% vs Q4 traditional</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#0D1527] border border-slate-800/80 hover:border-teal-500/40 transition-all">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium">Target Monthly ARR</span>
            <TrendingUp className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-bold text-white mt-2">AED {executiveMetrics.monthlyRecurringARRAED}</div>
          <div className="text-[11px] text-slate-400 mt-1">
            Predictable recurring retainers
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#0D1527] border border-slate-800/80 hover:border-teal-500/40 transition-all">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium">Average Sales Cycle</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-white mt-2">{executiveMetrics.averageSalesCycleDays} Days</div>
          <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 mt-1">
            <span>65% reduction (from 60+ days)</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#0D1527] border border-slate-800/80 hover:border-teal-500/40 transition-all">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium">Cold Outbound Conversion</span>
            <Target className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-white mt-2">{executiveMetrics.outboundConversionRate}</div>
          <div className="text-[11px] text-teal-400 mt-1">
            300% boost via pre-built prototype
          </div>
        </div>
      </div>

      {/* Main Grid: Priority Target Accounts & Active Deal Pipeline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Priority UAE Target Accounts */}
        <div className="lg:col-span-2 p-5 rounded-2xl bg-[#0D1527] border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-white">Priority UAE Target Accounts</h2>
              <p className="text-xs text-slate-400">Pre-scanned Dubai enterprises ready for AI demonstration</p>
            </div>
            <button 
              onClick={() => onNavigateTab('scanner')}
              className="text-xs text-teal-400 hover:text-teal-300 font-semibold"
            >
              Scan New Company &rarr;
            </button>
          </div>

          <div className="space-y-2.5">
            {uaeEnterprises.map((ent) => (
              <div
                key={ent.id}
                onClick={() => {
                  onSelectEnterprise(ent);
                  onNavigateTab('engine-flow');
                }}
                className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800/80 hover:border-teal-500/50 hover:bg-slate-800/40 cursor-pointer transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-300 font-bold text-xs">
                    {ent.name.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-teal-300 transition-colors flex items-center gap-2">
                      {ent.name}
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-normal">
                        {ent.industry}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      {ent.aiSolution.name}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-right">
                  <div>
                    <div className="text-xs font-bold text-emerald-400">
                      Score: {ent.opportunityScore}/100
                    </div>
                    <div className="text-[10px] text-slate-500 font-mono">
                      Payback: {ent.roi.paybackPeriodDays} days
                    </div>
                  </div>
                  <div className="px-2.5 py-1 rounded-md bg-teal-500/10 text-teal-300 border border-teal-500/30 text-[11px] font-semibold">
                    Launch Demo
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Commercial Pipeline Feed */}
        <div className="p-5 rounded-2xl bg-[#0D1527] border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-white">Live Pipeline Deals</h2>
              <p className="text-xs text-slate-400">Real-time GCC commercial progress</p>
            </div>
            <button 
              onClick={() => onNavigateTab('crm')}
              className="text-xs text-teal-400 hover:text-teal-300 font-semibold"
            >
              Open CRM &rarr;
            </button>
          </div>

          <div className="space-y-3">
            {crmDeals.slice(0, 5).map((deal) => (
              <div key={deal.id} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-white">{deal.name}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-teal-900/40 text-teal-300 border border-teal-500/30 font-semibold">
                    {deal.prob} Prob.
                  </span>
                </div>
                <div className="text-xs font-medium text-emerald-400 mt-1">
                  {deal.value}
                </div>
                <div className="text-[11px] text-slate-400 mt-1 flex items-center justify-between">
                  <span>{deal.nextStep}</span>
                  <span className="text-slate-500">{deal.vertical}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
