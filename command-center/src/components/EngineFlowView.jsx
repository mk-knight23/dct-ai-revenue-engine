import React, { useState, useEffect } from 'react';
import { 
  Globe, 
  Search, 
  Sparkles, 
  CheckCircle2, 
  Cpu, 
  Layers, 
  Calculator, 
  Send, 
  FileText, 
  KanbanSquare, 
  ArrowRight,
  ShieldCheck,
  Building,
  Clock,
  DollarSign,
  Copy,
  ExternalLink
} from 'lucide-react';
import { uaeEnterprises } from '../data/mockData';

export default function EngineFlowView({ activeEnterprise, setActiveEnterprise, onInjectCRM }) {
  const [targetUrl, setTargetUrl] = useState(activeEnterprise.url);
  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [copiedChannel, setCopiedChannel] = useState(null);
  const [crmInjected, setCrmInjected] = useState(false);

  // Sync url if activeEnterprise changes
  useEffect(() => {
    setTargetUrl(activeEnterprise.url);
    setCurrentStep(5); // Default to fully analyzed state for instant preview
    setCrmInjected(false);
  }, [activeEnterprise]);

  const steps = [
    { id: 1, name: "Research Agent", desc: "Crawling public digital touchpoints & tech stack" },
    { id: 2, name: "Opportunity Scanner", desc: "Detecting response latency & lead leakage" },
    { id: 3, name: "Solution Architect", desc: "Generating bilingual agent topology & VPC specs" },
    { id: 4, name: "ROI Modeler", desc: "Calculating hours saved & AED payback period" },
    { id: 5, name: "GTM Studio", desc: "Compiling 4-page SOW & multichannel outreach" },
  ];

  const handleRunSimulation = () => {
    setIsRunning(true);
    setCurrentStep(1);
    setCrmInjected(false);

    // Simulate agent progression with sub-second realistic pacing
    setTimeout(() => setCurrentStep(2), 600);
    setTimeout(() => setCurrentStep(3), 1300);
    setTimeout(() => setCurrentStep(4), 1900);
    setTimeout(() => {
      setCurrentStep(5);
      setIsRunning(false);
    }, 2500);
  };

  const handleCopy = (channel, text) => {
    navigator.clipboard.writeText(text);
    setCopiedChannel(channel);
    setTimeout(() => setCopiedChannel(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Header & URL Input Bar */}
      <div className="p-6 rounded-2xl bg-[#0D1527] border border-teal-500/40 relative overflow-hidden shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-teal-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Cpu className="w-4 h-4" />
              <span>Core Demonstration Flow</span>
            </div>
            <h1 className="text-xl font-extrabold text-white">
              The DCT AI Revenue Engine in Action
            </h1>
            <p className="text-xs text-slate-300 mt-1">
              Demonstrate: "Here is a random Dubai company. In minutes, this system turns it into a researched, qualified sales opportunity."
            </p>
          </div>

          {/* Preset Buttons */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] text-slate-400 mr-1">1-Click Presets:</span>
            {uaeEnterprises.map((ent) => (
              <button
                key={ent.id}
                onClick={() => {
                  setActiveEnterprise(ent);
                  setTargetUrl(ent.url);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  activeEnterprise.id === ent.id
                    ? 'bg-teal-500 text-slate-950 shadow-sm'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {ent.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <div className="mt-5 flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Globe className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={targetUrl}
              onChange={(e) => setTargetUrl(e.target.value)}
              placeholder="Enter any UAE company domain (e.g. damacproperties.com, asterdmhealthcare.com)"
              className="w-full bg-slate-900 border border-slate-700 text-white text-xs rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-teal-500 font-mono"
            />
          </div>

          <button
            onClick={handleRunSimulation}
            disabled={isRunning}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-400 hover:from-teal-400 hover:to-cyan-300 text-slate-950 font-bold text-xs transition-all shadow-lg shadow-teal-500/20 flex items-center justify-center gap-2 shrink-0 disabled:opacity-50"
          >
            {isRunning ? (
              <>
                <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                <span>Running Multi-Agent Scan...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Run Autonomous Analysis</span>
              </>
            )}
          </button>
        </div>

        {/* Agent Step Indicator */}
        <div className="mt-6 pt-5 border-t border-slate-800/80 grid grid-cols-2 md:grid-cols-5 gap-3">
          {steps.map((st) => {
            const isCompleted = currentStep > st.id || currentStep === 5;
            const isCurrent = currentStep === st.id && isRunning;
            return (
              <div 
                key={st.id} 
                className={`p-2.5 rounded-xl border text-left transition-all ${
                  isCurrent
                    ? 'bg-teal-500/15 border-teal-500 text-teal-300 animate-pulse'
                    : isCompleted
                    ? 'bg-slate-900/60 border-teal-500/40 text-slate-200'
                    : 'bg-slate-900/30 border-slate-800 text-slate-500'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold">0{st.id}</span>
                  {isCompleted ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" />
                  ) : isCurrent ? (
                    <span className="w-2 h-2 rounded-full bg-teal-400 animate-ping" />
                  ) : null}
                </div>
                <div className="text-xs font-bold mt-1 text-white truncate">{st.name}</div>
                <div className="text-[10px] text-slate-400 mt-0.5 truncate">{st.desc}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Analysis Output (Visible once step >= 2) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Research & Bottlenecks */}
        <div className="space-y-6">
          {/* Company Dossier Card */}
          <div className="p-5 rounded-2xl bg-[#0D1527] border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-300 font-bold text-xs">
                  {activeEnterprise.name.substring(0, 2)}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">{activeEnterprise.name}</h3>
                  <p className="text-[11px] text-slate-400">{activeEnterprise.industry} • {activeEnterprise.location}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-teal-900/50 text-teal-300 border border-teal-500/30 font-semibold">
                  Score: {activeEnterprise.opportunityScore}/100
                </span>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-800/80">
              <div className="text-xs font-semibold text-slate-300">Detected Tech Stack:</div>
              <div className="flex flex-wrap gap-1.5">
                {activeEnterprise.techStack.map((tech, i) => (
                  <span key={i} className="text-[10px] px-2 py-0.5 rounded-md bg-slate-900 border border-slate-700 text-teal-300 font-mono">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-800/80">
              <div className="text-xs font-semibold text-rose-400 flex items-center gap-1.5">
                <span>Critical Bottlenecks Identified:</span>
              </div>
              <ul className="space-y-1.5">
                {activeEnterprise.detectedPainPoints.map((pt, i) => (
                  <li key={i} className="text-[11px] text-slate-300 flex items-start gap-2">
                    <span className="text-rose-400 font-bold mt-0.5">•</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Dynamic ROI Card */}
          <div className="p-5 rounded-2xl bg-gradient-to-b from-[#0D1527] to-[#080D1A] border border-teal-500/30 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Calculator className="w-4 h-4 text-teal-400" />
                <span>Financial Impact Model</span>
              </h3>
              <span className="text-[10px] text-emerald-400 font-mono">
                {activeEnterprise.roi.paybackPeriodDays} Day Payback
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800">
                <div className="text-[10px] text-slate-400">Hours Saved / Month</div>
                <div className="text-xl font-extrabold text-teal-300 mt-1">
                  {activeEnterprise.roi.hoursSavedPerMonth} hrs
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800">
                <div className="text-[10px] text-slate-400">Annual Cost Savings</div>
                <div className="text-xl font-extrabold text-emerald-400 mt-1">
                  AED {(activeEnterprise.roi.annualCostSavingsAED / 1000).toFixed(0)}k
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800">
                <div className="text-[10px] text-slate-400">Response Latency Drop</div>
                <div className="text-xl font-extrabold text-cyan-300 mt-1">
                  {activeEnterprise.roi.currentResponseMins}m &rarr; {activeEnterprise.roi.newResponseSecs}s
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800">
                <div className="text-[10px] text-slate-400">Pipeline Recovered</div>
                <div className="text-xl font-extrabold text-amber-300 mt-1">
                  AED {(activeEnterprise.roi.recoveredPipelineAED / 1000000).toFixed(1)}M
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Center Column: Solution Architecture & Deliverables */}
        <div className="space-y-6">
          <div className="p-5 rounded-2xl bg-[#0D1527] border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                <span>Autonomous Solution Architecture</span>
              </h3>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-900/40 text-cyan-300 border border-cyan-500/30">
                {activeEnterprise.aiSolution.deploymentTime}
              </span>
            </div>

            <div>
              <div className="text-xs font-bold text-teal-300">{activeEnterprise.aiSolution.name}</div>
              <p className="text-[11px] text-slate-400 mt-1">{activeEnterprise.aiSolution.category}</p>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 font-mono text-[10px] text-slate-300 space-y-1">
              <div className="text-teal-400 font-semibold">// System Topology & Model Routing</div>
              <div>{activeEnterprise.aiSolution.architecture}</div>
              <div className="text-slate-500 mt-1">{activeEnterprise.aiSolution.compliance}</div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-300">Core Engine Capabilities:</div>
              <ul className="space-y-1.5">
                {activeEnterprise.aiSolution.features.map((feat, i) => (
                  <li key={i} className="text-[11px] text-slate-300 flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Commercial Packaging Box */}
            <div className="p-3.5 rounded-xl bg-slate-900/90 border border-amber-500/30 space-y-2">
              <div className="text-xs font-bold text-amber-400 flex items-center justify-between">
                <span>Recommended Commercial Terms</span>
                <span className="text-[10px] text-slate-400">{activeEnterprise.commercials.tier}</span>
              </div>
              <div className="flex items-center justify-between text-xs pt-1">
                <span className="text-slate-400">One-Time Setup Fee:</span>
                <span className="font-bold text-white">AED {activeEnterprise.commercials.setupFeeAED.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Monthly Recurring SLA:</span>
                <span className="font-bold text-teal-300">AED {activeEnterprise.commercials.monthlyRetainerAED.toLocaleString()} / mo</span>
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-800">
                <span>Contract: {activeEnterprise.commercials.contractTerm}</span>
                <span>Gross Margin: {activeEnterprise.commercials.grossMargin}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Omnichannel Outreach & 1-Click CRM Action */}
        <div className="space-y-6">
          <div className="p-5 rounded-2xl bg-[#0D1527] border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Send className="w-4 h-4 text-teal-400" />
                <span>Omnichannel Outreach Studio</span>
              </h3>
              <span className="text-[10px] text-slate-400">UAE Tuned</span>
            </div>

            {/* WhatsApp Box */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-bold text-emerald-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  WhatsApp Direct Pitch (Priority #1 in UAE)
                </span>
                <button
                  onClick={() => handleCopy('whatsapp', activeEnterprise.outreach.whatsAppMessage)}
                  className="text-slate-400 hover:text-white flex items-center gap-1"
                >
                  <Copy className="w-3 h-3" />
                  <span>{copiedChannel === 'whatsapp' ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] text-slate-300 leading-relaxed font-sans max-h-36 overflow-y-auto">
                {activeEnterprise.outreach.whatsAppMessage}
              </div>
            </div>

            {/* Email Box */}
            <div className="space-y-1.5 pt-2 border-t border-slate-800">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-bold text-cyan-400">Cold Email Opener</span>
                <button
                  onClick={() => handleCopy('email', activeEnterprise.outreach.emailBody)}
                  className="text-slate-400 hover:text-white flex items-center gap-1"
                >
                  <Copy className="w-3 h-3" />
                  <span>{copiedChannel === 'email' ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] text-slate-300 leading-relaxed max-h-36 overflow-y-auto">
                <div className="font-semibold text-slate-200 mb-1">Subject: {activeEnterprise.outreach.emailSubject}</div>
                {activeEnterprise.outreach.emailBody}
              </div>
            </div>

            {/* 1-Click CRM Injection Button */}
            <div className="pt-3 border-t border-slate-800">
              <button
                onClick={() => {
                  onInjectCRM(activeEnterprise);
                  setCrmInjected(true);
                }}
                disabled={crmInjected}
                className={`w-full py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-lg ${
                  crmInjected
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 cursor-default'
                    : 'bg-gradient-to-r from-teal-500 to-cyan-400 hover:from-teal-400 hover:to-cyan-300 text-slate-950 shadow-teal-500/25'
                }`}
              >
                {crmInjected ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Injected into CRM Pipeline (Stage: Proposal Delivered)</span>
                  </>
                ) : (
                  <>
                    <KanbanSquare className="w-4 h-4" />
                    <span>Move Opportunity into CRM Pipeline &rarr;</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
