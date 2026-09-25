import React, { useState } from 'react';
import { Search, Globe, ShieldCheck, AlertTriangle, CheckCircle2, Zap, ArrowRight, ExternalLink } from 'lucide-react';
import { uaeEnterprises } from '../data/mockData';

export default function ScannerView({ activeEnterprise, setActiveEnterprise, onNavigateTab }) {
  const [domainInput, setDomainInput] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanResults, setScanResults] = useState(null);

  const handleScan = (e) => {
    e.preventDefault();
    if (!domainInput) return;
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setScanResults({
        domain: domainInput,
        speedScore: 42,
        whatsappLatency: "48 minutes",
        opportunityIndex: 92,
        detectedCMS: "Enterprise Portal (Custom / WordPress)",
        crmIntegration: "Salesforce / Custom REST API",
        arabicSupport: "Partial (Google Translate / Static)",
        recommendation: "High-priority candidate for ConciergeAI & instant WhatsApp CRM triage."
      });
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-[#0D1527] border border-slate-800">
        <div className="max-w-2xl">
          <span className="text-xs font-bold text-teal-400 uppercase tracking-wider">Autonomous Heuristic Analysis</span>
          <h1 className="text-xl font-bold text-white mt-1">AI Opportunity Scanner</h1>
          <p className="text-xs text-slate-400 mt-1">
            Reverse-engineer any UAE company’s digital customer touchpoints, CRM schema, response latency, and automation voids.
          </p>
        </div>

        <form onSubmit={handleScan} className="mt-5 flex gap-3 max-w-xl">
          <div className="relative flex-1">
            <Globe className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={domainInput}
              onChange={(e) => setDomainInput(e.target.value)}
              placeholder="e.g. emar.ae or dubizzle.com"
              className="w-full bg-slate-900 border border-slate-700 text-white text-xs rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-teal-500 font-mono"
            />
          </div>
          <button
            type="submit"
            disabled={isScanning}
            className="px-5 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs transition-all flex items-center gap-2"
          >
            {isScanning ? 'Scanning...' : 'Scan Domain'}
          </button>
        </form>
      </div>

      {/* Quick Select UAE Enterprises */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {uaeEnterprises.map((ent) => (
          <div
            key={ent.id}
            onClick={() => {
              setActiveEnterprise(ent);
              onNavigateTab('engine-flow');
            }}
            className={`p-4 rounded-xl border cursor-pointer transition-all ${
              activeEnterprise.id === ent.id
                ? 'bg-slate-900/90 border-teal-500 shadow-md'
                : 'bg-[#0D1527] border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white">{ent.name}</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-teal-900/50 text-teal-300 font-mono">
                {ent.opportunityScore}/100
              </span>
            </div>
            <div className="text-[11px] text-slate-400 mt-1">{ent.industry}</div>
            <div className="mt-3 pt-3 border-t border-slate-800 text-[11px] text-slate-300 flex items-center justify-between">
              <span>Payback: <strong className="text-teal-400">{ent.roi.paybackPeriodDays} days</strong></span>
              <span className="text-teal-400 flex items-center gap-1 font-semibold">Inspect &rarr;</span>
            </div>
          </div>
        ))}
      </div>

      {/* Live Custom Scan Results */}
      {scanResults && (
        <div className="p-6 rounded-2xl bg-[#0D1527] border border-cyan-500/40 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              <span>Scan Results for: {scanResults.domain}</span>
            </h2>
            <span className="text-xs font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2.5 py-1 rounded-full">
              Opportunity Index: {scanResults.opportunityIndex} / 100
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-[10px] text-slate-400">WhatsApp Latency</div>
              <div className="text-sm font-bold text-rose-400 mt-1">{scanResults.whatsappLatency}</div>
              <div className="text-[10px] text-slate-500 mt-0.5">High drop-off rate</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-[10px] text-slate-400">CMS & Framework</div>
              <div className="text-sm font-bold text-slate-200 mt-1">{scanResults.detectedCMS}</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-[10px] text-slate-400">CRM Connectivity</div>
              <div className="text-sm font-bold text-slate-200 mt-1">{scanResults.crmIntegration}</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-[10px] text-slate-400">Bilingual Arabic NLP</div>
              <div className="text-sm font-bold text-amber-400 mt-1">{scanResults.arabicSupport}</div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-teal-500/10 border border-teal-500/30 text-xs text-teal-300">
            <strong>System Recommendation:</strong> {scanResults.recommendation}
          </div>
        </div>
      )}
    </div>
  );
}
