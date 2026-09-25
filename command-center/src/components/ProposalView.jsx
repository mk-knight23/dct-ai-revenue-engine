import React from 'react';
import { FileText, Download, CheckCircle2, ShieldCheck, Printer } from 'lucide-react';

export default function ProposalView({ activeEnterprise }) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-[#0D1527] border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-teal-400 uppercase tracking-wider">Automated Commercial SOW</span>
          <h1 className="text-xl font-bold text-white mt-1">Enterprise Proposal Builder</h1>
          <p className="text-xs text-slate-400 mt-1">
            Auto-compiled statement of work with deliverables, milestones, UAE SLA terms, and dual pricing tiers.
          </p>
        </div>

        <button
          onClick={handlePrint}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs transition-all shadow-md shadow-teal-500/20"
        >
          <Printer className="w-4 h-4" />
          <span>Print / Export PDF</span>
        </button>
      </div>

      {/* Proposal Document Preview (Page format) */}
      <div className="max-w-4xl mx-auto p-8 rounded-2xl bg-[#0A1020] border border-slate-800 shadow-2xl space-y-6 text-slate-200 text-xs">
        {/* SOW Header */}
        <div className="border-b border-slate-800 pb-5 flex items-start justify-between">
          <div>
            <span className="text-[10px] font-bold text-teal-400 uppercase tracking-widest">DREAM COME TRUE TECHNOLOGY GROUP — DUBAI</span>
            <h2 className="text-lg font-extrabold text-white mt-1">STATEMENT OF WORK & COMMERCIAL PROPOSAL</h2>
            <div className="text-[11px] text-slate-400 mt-0.5">Project: {activeEnterprise.aiSolution.name}</div>
          </div>
          <div className="text-right text-[11px] text-slate-400">
            <div>Date: March 2026</div>
            <div>Validity: 30 Calendar Days</div>
            <div className="text-emerald-400 font-bold mt-1">Status: Ready for Signature</div>
          </div>
        </div>

        {/* Client & Vendor Block */}
        <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase">Client Organization</div>
            <div className="text-xs font-bold text-white mt-0.5">{activeEnterprise.name}</div>
            <div className="text-[11px] text-slate-400">{activeEnterprise.location}</div>
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase">Provider / Systems Architect</div>
            <div className="text-xs font-bold text-white mt-0.5">Dream Come True (DCT) — Dubai, UAE</div>
            <div className="text-[11px] text-teal-400">Lead Architect: Musharraf Kazi</div>
          </div>
        </div>

        {/* Scope of Work */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider text-teal-300">1. Scope of Work & Deliverables</h3>
          <p className="text-[11px] text-slate-300 leading-relaxed">
            Dream Come True will engineer, configure, security-harden, and deploy the bespoke <strong>{activeEnterprise.aiSolution.name}</strong> directly into {activeEnterprise.name}'s customer communication channels and CRM infrastructure.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-2">
            {activeEnterprise.aiSolution.features.map((feat, i) => (
              <div key={i} className="p-2.5 rounded-lg bg-slate-900/70 border border-slate-800 flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                <span className="text-[11px] text-slate-300">{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Implementation Sprint Schedule */}
        <div className="space-y-2 pt-2">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider text-teal-300">2. Implementation Timeline (14-Business-Day Fast Track)</h3>
          <div className="grid grid-cols-4 gap-2 text-center text-[10px]">
            <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
              <div className="font-bold text-teal-400">Days 1 – 3</div>
              <div className="text-slate-300 mt-1">API & Ingestion Discovery</div>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
              <div className="font-bold text-teal-400">Days 4 – 7</div>
              <div className="text-slate-300 mt-1">Model Tuning & Dialect Grounding</div>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
              <div className="font-bold text-teal-400">Days 8 – 11</div>
              <div className="text-slate-300 mt-1">Staging & CRM Sandbox Sync</div>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-900 border border-teal-500/40">
              <div className="font-bold text-emerald-400">Days 12 – 14</div>
              <div className="text-slate-300 mt-1">Production Go-Live & Handover</div>
            </div>
          </div>
        </div>

        {/* Pricing & Commercial Terms */}
        <div className="space-y-2 pt-2">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider text-teal-300">3. Commercial Investment Schedule</h3>
          <div className="p-4 rounded-xl bg-slate-900/90 border border-amber-500/40 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-[10px] text-amber-400 font-bold uppercase">{activeEnterprise.commercials.tier}</span>
              <div className="text-sm font-bold text-white mt-0.5">Turnkey Architecture & Production Deployment</div>
              <div className="text-[11px] text-slate-400">Includes 12-month enterprise SLA, prompt fine-tuning, and dedicated systems engineer.</div>
            </div>
            <div className="text-right">
              <div className="text-base font-extrabold text-white">AED {activeEnterprise.commercials.setupFeeAED.toLocaleString()} <span className="text-xs font-normal text-slate-400">Setup</span></div>
              <div className="text-xs font-bold text-teal-300 mt-0.5">+ AED {activeEnterprise.commercials.monthlyRetainerAED.toLocaleString()} / mo <span className="text-[10px] font-normal text-slate-400">Retainer</span></div>
            </div>
          </div>
        </div>

        {/* Signatures */}
        <div className="pt-6 border-t border-slate-800 grid grid-cols-2 gap-8 text-[11px]">
          <div>
            <div className="text-slate-400 font-medium">Authorized for {activeEnterprise.name}:</div>
            <div className="mt-6 border-b border-slate-700 pb-1 font-mono text-slate-500">Signature / Corporate Seal</div>
            <div className="mt-1 text-slate-400">Date: ________________________</div>
          </div>
          <div>
            <div className="text-slate-400 font-medium">Authorized for Dream Come True (DCT):</div>
            <div className="mt-6 border-b border-teal-500/60 pb-1 font-bold text-teal-400">Musharraf Kazi (AI Solutions Architect)</div>
            <div className="mt-1 text-slate-400">Date: March 2026</div>
          </div>
        </div>
      </div>
    </div>
  );
}
