import React from 'react';
import { Presentation, Sparkles, FileText, CheckCircle2, TrendingUp, Layers, Cpu, Award } from 'lucide-react';

export default function InterviewModeView({ onNavigateTab }) {
  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Hero Card */}
      <div className="p-8 rounded-3xl bg-gradient-to-br from-[#0D1527] via-[#101D38] to-[#0A1224] border border-amber-500/40 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/50 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interview Strategy Mode — Prepared for Adil & DCT Leadership</span>
          </div>

          <h1 className="text-3xl font-extrabold text-white tracking-tight leading-tight">
            How Dream Come True Can Transition from an IT Services Agency into the UAE’s Dominant AI Revenue Engine
          </h1>

          <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
            "Anyone can talk about AI in the abstract. Today, I wanted to go beyond a traditional interview and actually engineer the functioning commercial operating system that transforms Dream Come True's sales velocity."
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-semibold">
            <div className="px-3.5 py-1.5 rounded-xl bg-teal-500/15 border border-teal-500/40 text-teal-300">
              Role: AI Solutions Architect & Systems Lead
            </div>
            <div className="px-3.5 py-1.5 rounded-xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-300">
              Target: UAE & GCC Enterprise Acceleration
            </div>
            <div className="px-3.5 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300">
              Status: Ready for Day 1 Deployment
            </div>
          </div>
        </div>
      </div>

      {/* The 5-Step System Architecture */}
      <div className="p-6 rounded-2xl bg-[#0D1527] border border-slate-800 space-y-4">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Layers className="w-4 h-4 text-teal-400" />
          <span>The Complete 5-Step Transformation Framework</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 pt-2">
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
            <span className="text-[10px] font-mono text-teal-400 font-bold">STEP 01</span>
            <div className="text-xs font-bold text-white">AI Opportunity Audit</div>
            <p className="text-[10px] text-slate-400 leading-relaxed">
              Automated intelligence dossier analyzing tech stacks & customer friction across UAE accounts.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-teal-500/40 space-y-1">
            <span className="text-[10px] font-mono text-cyan-400 font-bold">STEP 02</span>
            <div className="text-xs font-bold text-white">Working Prototype</div>
            <p className="text-[10px] text-slate-400 leading-relaxed">
              Live functional prototype running on client's public inventory in under 48 hours.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
            <span className="text-[10px] font-mono text-amber-400 font-bold">STEP 03</span>
            <div className="text-xs font-bold text-white">Command Center</div>
            <p className="text-[10px] text-slate-400 leading-relaxed">
              Central commercial cockpit integrating prospect scanning, lead scoring & CRM pipeline.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
            <span className="text-[10px] font-mono text-emerald-400 font-bold">STEP 04</span>
            <div className="text-xs font-bold text-white">Executive Collateral</div>
            <p className="text-[10px] text-slate-400 leading-relaxed">
              Board PPTX, 1-Pager PDF, and dynamic Excel ROI financial models in UAE Dirhams.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
            <span className="text-[10px] font-mono text-purple-400 font-bold">STEP 05</span>
            <div className="text-xs font-bold text-white">Video & Deployment</div>
            <p className="text-[10px] text-slate-400 leading-relaxed">
              Loom walkthrough, 60s teaser, and high-conversion WhatsApp outbound playbooks.
            </p>
          </div>
        </div>
      </div>

      {/* The Builder-Seller Bridge: Musharraf's Value Proposition */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-[#0D1527] border border-teal-500/30 space-y-3">
          <div className="flex items-center gap-2 text-teal-400 font-bold text-sm">
            <Cpu className="w-4 h-4" />
            <span>Technical Systems Engineering</span>
          </div>
          <ul className="space-y-2 text-xs text-slate-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
              <span>Architecting multi-agent workflows and private VPC RAG pipelines.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
              <span>Deep integrations with Salesforce, HubSpot, Zoho, and legacy ERPs.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
              <span>Strict compliance with UAE Federal Decree-Law No. 45/2021 (Data Protection).</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
              <span>Rapid prototyping: building working client proof within 48 to 72 hours.</span>
            </li>
          </ul>
        </div>

        <div className="p-6 rounded-2xl bg-[#0D1527] border border-amber-500/30 space-y-3">
          <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
            <TrendingUp className="w-4 h-4" />
            <span>C-Level Client Acquisition</span>
          </div>
          <ul className="space-y-2 text-xs text-slate-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
              <span>Generating hyper-personalized outbound dossiers for Dubai C-suites.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
              <span>Leading technical sales demonstrations that blow away conventional agencies.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
              <span>Structuring 6-figure deals with AED 6,500 – AED 12,000 monthly ARR retainers.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
              <span>Freeing senior DCT engineers from unvetted pre-sales discovery calls.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Quick Launch Buttons */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-sm font-bold text-white">Live Prototype Ready to Demonstrate:</div>
          <div className="text-xs text-slate-400">Launch the live 5-step analysis on DAMAC Properties or Aster DM Healthcare.</div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigateTab('engine-flow')}
            className="px-5 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs transition-all shadow-md shadow-teal-500/20"
          >
            Launch Live Engine Flow &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}
