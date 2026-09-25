import React from 'react';
import { Building2, ExternalLink, ArrowRight, ShieldCheck } from 'lucide-react';
import { uaeEnterprises } from '../data/mockData';

export default function AccountsView({ onSelectEnterprise, onNavigateTab }) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-[#0D1527] border border-slate-800">
        <span className="text-xs font-bold text-teal-400 uppercase tracking-wider">GCC Enterprise Directory</span>
        <h1 className="text-xl font-bold text-white mt-1">Accounts & Corporate Intelligence</h1>
        <p className="text-xs text-slate-400 mt-1">
          Detailed company profiles, key decision-maker directories, and active automation opportunities across Dubai and Abu Dhabi.
        </p>
      </div>

      {/* Accounts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {uaeEnterprises.map((ent) => (
          <div
            key={ent.id}
            className="p-5 rounded-2xl bg-[#0D1527] border border-slate-800 hover:border-teal-500/40 transition-all space-y-4"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-base font-bold text-white">{ent.name}</h3>
                <div className="text-xs text-slate-400">{ent.industry} • {ent.location}</div>
                <div className="text-[11px] text-teal-400 font-mono mt-0.5">{ent.url}</div>
              </div>
              <span className="text-xs font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2.5 py-0.5 rounded-full">
                Score: {ent.opportunityScore}/100
              </span>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-slate-800">
              <div className="text-[10px] font-bold text-slate-400 uppercase">Key Executive Contacts:</div>
              {ent.contacts.map((c, i) => (
                <div key={i} className="text-xs text-slate-300 flex items-center justify-between">
                  <span><strong>{c.name}</strong> ({c.role})</span>
                  <span className="text-[10px] text-slate-500 font-mono">{c.email}</span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
              <div className="text-xs text-slate-400">
                AI Product: <strong className="text-white">{ent.aiSolution.name.split('—')[0]}</strong>
              </div>
              <button
                onClick={() => {
                  onSelectEnterprise(ent);
                  onNavigateTab('engine-flow');
                }}
                className="px-3 py-1.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs transition-all flex items-center gap-1.5"
              >
                <span>Launch Engine</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
