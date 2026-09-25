import React from 'react';
import { CalendarCheck, HelpCircle, ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function MeetingsView({ activeEnterprise }) {
  const discoveryQuestions = [
    {
      cat: "Current Lead Response Latency",
      q: `When an international buyer reaches out on WhatsApp at 11:30 PM UAE time, what exact journey does that inquiry take before a qualified broker speaks with them?`
    },
    {
      cat: "Sales Rep Productivity",
      q: `How many hours each week are your highest-performing sales reps spending manually qualifying leads and entering data into ${activeEnterprise.techStack.find(t => t.includes('CRM') || t.includes('Salesforce') || t.includes('Zoho')) || 'the CRM'}?`
    },
    {
      cat: "Multilingual Drop-Off",
      q: `What percentage of your digital leads prefer communicating in Arabic, Russian, or French, and how quickly can your current team answer complex inventory questions in those languages?`
    },
    {
      cat: "Financial Impact",
      q: `If we could compress response time from ${activeEnterprise.roi.currentResponseMins} minutes to ${activeEnterprise.roi.newResponseSecs} seconds and raise qualification by 25%, what does that add to your quarterly revenue?`
    }
  ];

  const objections = [
    {
      obj: "We already use ChatGPT internally.",
      resp: "ChatGPT is a generic consumer chatbot. What DCT builds is an enterprise system with bi-directional CRM sync, deterministic inventory grounding with zero hallucinations, and strict compliance with UAE Data Protection Law."
    },
    {
      obj: "Our internal IT team can build this.",
      resp: "Internal IT teams are focused on core infrastructure and have 6-9 month backlogs. DCT deploys a production-tested, compliant microservice in 14 days without pulling your developers off existing priorities."
    },
    {
      obj: "Why not use a low-cost offshore agency?",
      resp: "Offshore vendors lack local UAE market presence, cannot meet with your C-suite in person, and leave you with compliance risks. DCT provides local Dubai leadership, verified working proof, and a 48-day payback guarantee."
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-[#0D1527] border border-slate-800">
        <span className="text-xs font-bold text-teal-400 uppercase tracking-wider">Executive Sales Preparation</span>
        <h1 className="text-xl font-bold text-white mt-1">Meeting Prep & Objection Battlecard</h1>
        <p className="text-xs text-slate-400 mt-1">
          High-impact discovery agendas and battle-tested objection handling tailored for UAE enterprise decision-makers.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Discovery Questions */}
        <div className="p-6 rounded-2xl bg-[#0D1527] border border-slate-800 space-y-4">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-cyan-400" />
            <span>High-Leverage Discovery Questions ({activeEnterprise.name})</span>
          </h2>

          <div className="space-y-3">
            {discoveryQuestions.map((item, i) => (
              <div key={i} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                <div className="text-[10px] font-bold text-teal-400 uppercase">{item.cat}</div>
                <div className="text-xs text-slate-200 leading-relaxed italic">"{item.q}"</div>
              </div>
            ))}
          </div>
        </div>

        {/* Objections */}
        <div className="p-6 rounded-2xl bg-[#0D1527] border border-slate-800 space-y-4">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-400" />
            <span>UAE Enterprise Objection Handling</span>
          </h2>

          <div className="space-y-3">
            {objections.map((item, i) => (
              <div key={i} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1.5">
                <div className="text-xs font-bold text-rose-300">Client: "{item.obj}"</div>
                <div className="text-xs text-slate-300 leading-relaxed">
                  <strong className="text-teal-400">DCT Response:</strong> {item.resp}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
