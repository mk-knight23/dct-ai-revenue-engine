import React from 'react';
import { Sparkles, Globe, ShieldCheck, PlayCircle, ExternalLink } from 'lucide-react';
import { uaeEnterprises } from '../data/mockData';

export default function Navbar({ activeEnterprise, setActiveEnterprise, onRunDemo, onOpenInterview }) {
  return (
    <header className="h-16 bg-[#090E1A]/90 backdrop-blur-md border-b border-slate-800 px-6 flex items-center justify-between shrink-0 z-20">
      {/* Left: Active Prospect Selector */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-semibold text-slate-300">UAE Engine Active</span>
        </div>

        <div className="h-4 w-px bg-slate-800" />

        <div className="flex items-center gap-2">
          <label className="text-xs text-slate-400">Target Enterprise:</label>
          <select
            value={activeEnterprise.id}
            onChange={(e) => {
              const selected = uaeEnterprises.find(item => item.id === e.target.value);
              if (selected) setActiveEnterprise(selected);
            }}
            className="bg-slate-900 border border-slate-700 text-teal-300 text-xs rounded-lg px-3 py-1.5 focus:outline-none focus:border-teal-500 font-medium"
          >
            {uaeEnterprises.map((ent) => (
              <option key={ent.id} value={ent.id}>
                {ent.name} ({ent.industry})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-3">
        <button
          onClick={onRunDemo}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-teal-500/20 hover:bg-teal-500/30 text-teal-300 border border-teal-500/40 text-xs font-semibold transition-all shadow-sm"
        >
          <PlayCircle className="w-4 h-4 text-teal-400" />
          Run Demo on {activeEnterprise.name.split(' ')[0]}
        </button>

        <button
          onClick={onOpenInterview}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 text-xs font-bold transition-all shadow-md shadow-amber-500/20"
        >
          <Sparkles className="w-4 h-4" />
          Interview Mode
        </button>

        <div className="h-4 w-px bg-slate-800" />

        <div className="flex items-center gap-1.5 text-[11px] text-slate-400 bg-slate-900/80 px-2.5 py-1 rounded-md border border-slate-800">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>UAE Data Law Compliant</span>
        </div>
      </div>
    </header>
  );
}
