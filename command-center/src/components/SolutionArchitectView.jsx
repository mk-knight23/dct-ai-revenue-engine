import React from 'react';
import { Layers, ShieldCheck, Server, Cpu, Database, Network, ArrowRight } from 'lucide-react';

export default function SolutionArchitectView({ activeEnterprise, onNavigateTab }) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-[#0D1527] border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Enterprise Systems Engineering</span>
          <h1 className="text-xl font-bold text-white mt-1">AI Solution Architect</h1>
          <p className="text-xs text-slate-400 mt-1">
            Automated system blueprints, model routing policies, and UAE data sovereignty compliance architectures.
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
          <ShieldCheck className="w-4 h-4" />
          <span>UAE Federal Decree-Law No. 45/2021 Compliant</span>
        </div>
      </div>

      {/* Target Solution Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Solution Overview */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-[#0D1527] border border-slate-800 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] text-teal-400 font-bold uppercase">Architected for: {activeEnterprise.name}</span>
              <h2 className="text-lg font-bold text-white mt-0.5">{activeEnterprise.aiSolution.name}</h2>
              <p className="text-xs text-slate-400">{activeEnterprise.aiSolution.category}</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-cyan-900/40 text-cyan-300 border border-cyan-500/30 text-xs font-semibold">
              Sprint: {activeEnterprise.aiSolution.deploymentTime}
            </span>
          </div>

          {/* Architecture Diagram Visualization */}
          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 font-mono text-xs space-y-3">
            <div className="text-teal-400 font-bold">// SYSTEM TOPOLOGY & MULTI-MODEL ROUTING</div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
              <div className="p-3 rounded-lg bg-slate-900 border border-slate-700 text-center">
                <Server className="w-5 h-5 text-cyan-400 mx-auto mb-1" />
                <div className="font-bold text-white text-[11px]">Ingestion Layer</div>
                <div className="text-[9px] text-slate-400 mt-1">WhatsApp Webhook / Web API (Sub-200ms latency)</div>
              </div>

              <div className="p-3 rounded-lg bg-slate-900 border border-teal-500/50 text-center">
                <Cpu className="w-5 h-5 text-teal-400 mx-auto mb-1" />
                <div className="font-bold text-white text-[11px]">Reasoning Engine</div>
                <div className="text-[9px] text-slate-400 mt-1">Fast Multilingual LLM + Intent Classifier</div>
              </div>

              <div className="p-3 rounded-lg bg-slate-900 border border-slate-700 text-center">
                <Database className="w-5 h-5 text-amber-400 mx-auto mb-1" />
                <div className="font-bold text-white text-[11px]">Private Vector Store</div>
                <div className="text-[9px] text-slate-400 mt-1">PostgreSQL pgvector / In-Country AWS me-central-1</div>
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 text-[10px] text-slate-300">
              <span className="text-emerald-400 font-bold">API Integration:</span> Bi-directional REST/GraphQL sync with {activeEnterprise.techStack.find(t => t.includes('CRM') || t.includes('Salesforce') || t.includes('Zoho') || t.includes('Dynamics')) || 'Enterprise CRM'}.
            </div>
          </div>

          {/* Features */}
          <div className="space-y-2">
            <div className="text-xs font-bold text-white">Production Deliverables:</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {activeEnterprise.aiSolution.features.map((feat, i) => (
                <div key={i} className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 text-xs text-slate-300 flex items-start gap-2">
                  <span className="text-teal-400 font-bold">•</span>
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Security & Commercial Card */}
        <div className="space-y-6">
          <div className="p-5 rounded-2xl bg-[#0D1527] border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Data Sovereignty & Security</span>
            </h3>
            
            <div className="space-y-3 text-xs text-slate-300">
              <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="font-bold text-white">In-Country Hosting</div>
                <p className="text-[11px] text-slate-400 mt-0.5">Deployed strictly within UAE cloud availability zones (AWS me-central-1 / Azure UAE North).</p>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="font-bold text-white">Zero Data Training</div>
                <p className="text-[11px] text-slate-400 mt-0.5">Enterprise endpoints guarantee client customer inquiries are never stored or used to train public LLMs.</p>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="font-bold text-white">PII Sanitization</div>
                <p className="text-[11px] text-slate-400 mt-0.5">Emirates ID numbers, phone numbers, and payment credentials scrubbed prior to inference.</p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800">
              <button
                onClick={() => onNavigateTab('proposal')}
                className="w-full py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs transition-all flex items-center justify-center gap-2"
              >
                <span>Generate Client SOW Proposal &rarr;</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
