import React, { useState } from 'react';
import { KanbanSquare, Plus, ArrowRight, CheckCircle2, DollarSign } from 'lucide-react';
import { pipelineStages, crmDeals as initialDeals } from '../data/mockData';

export default function CRMView({ onSelectDeal }) {
  const [deals, setDeals] = useState(initialDeals);

  const moveDeal = (dealId, direction) => {
    const stageOrder = ["scanned", "proof", "outreach", "demo", "proposal", "closed"];
    setDeals(prevDeals => prevDeals.map(d => {
      if (d.id === dealId) {
        const currentIdx = stageOrder.indexOf(d.stage);
        const newIdx = direction === 'next' ? Math.min(stageOrder.length - 1, currentIdx + 1) : Math.max(0, currentIdx - 1);
        return { ...d, stage: stageOrder[newIdx] };
      }
      return d;
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-[#0D1527] border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-teal-400 uppercase tracking-wider">Enterprise Deal Flow</span>
          <h1 className="text-xl font-bold text-white mt-1">CRM Opportunity Pipeline</h1>
          <p className="text-xs text-slate-400 mt-1">
            Tracking high-conviction UAE enterprise opportunities from initial AI scan to closed-won recurring retainers.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-[10px] text-slate-400">Total Active Pipeline:</div>
            <div className="text-sm font-bold text-teal-300">AED 3,480,000</div>
          </div>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-3 overflow-x-auto pb-4">
        {pipelineStages.map((stage) => {
          const stageDeals = deals.filter(d => d.stage === stage.id);
          return (
            <div key={stage.id} className="min-w-[210px] rounded-xl bg-[#090E1A] border border-slate-800 flex flex-col">
              {/* Column Header */}
              <div className="p-3 border-b border-slate-800/80 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-200 truncate">{stage.title.split('.')[1] || stage.title}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono font-bold ${stage.badgeColor}`}>
                  {stageDeals.length}
                </span>
              </div>

              {/* Cards Container */}
              <div className="p-2 space-y-2 flex-1 min-h-[350px]">
                {stageDeals.map((deal) => (
                  <div
                    key={deal.id}
                    className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-teal-500/50 transition-all space-y-2 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white truncate">{deal.name}</span>
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-teal-950 text-teal-400 border border-teal-500/30">
                        {deal.prob}
                      </span>
                    </div>

                    <div className="text-[11px] font-semibold text-emerald-400 truncate">
                      {deal.value}
                    </div>

                    <div className="text-[10px] text-slate-400">
                      <div>Next: <span className="text-slate-300">{deal.nextStep}</span></div>
                    </div>

                    {/* Move controls */}
                    <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[10px]">
                      <button
                        onClick={() => moveDeal(deal.id, 'prev')}
                        className="text-slate-500 hover:text-slate-300"
                        title="Move back"
                      >
                        &larr; Prev
                      </button>
                      <span className="text-[9px] text-slate-500">{deal.vertical}</span>
                      <button
                        onClick={() => moveDeal(deal.id, 'next')}
                        className="text-teal-400 hover:text-teal-300 font-bold"
                        title="Advance stage"
                      >
                        Next &rarr;
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
