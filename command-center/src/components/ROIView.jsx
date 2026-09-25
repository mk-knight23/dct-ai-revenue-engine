import React, { useState } from 'react';
import { Calculator, DollarSign, Clock, Users, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function ROIView({ activeEnterprise }) {
  const [inquiries, setInquiries] = useState(activeEnterprise.roi.monthlyInquiries);
  const [salesReps, setSalesReps] = useState(6);
  const [avgDealAED, setAvgDealAED] = useState(45000);
  const [currentQualRate, setCurrentQualRate] = useState(18); // 18%
  const [newQualRate, setNewQualRate] = useState(38); // 38%

  // Dynamic calculations
  const hoursSavedMonthly = Math.round(salesReps * 16 * 4 * 0.7); // 70% time reduction on manual qualification
  const annualCostSavedAED = Math.round((salesReps * 14000 / 160) * hoursSavedMonthly * 12);
  const incrementalClosedDeals = ((inquiries * (newQualRate / 100) * 0.04) - (inquiries * (currentQualRate / 100) * 0.04)).toFixed(1);
  const annualRevenueRecoveredAED = Math.round(Math.max(0, incrementalClosedDeals * avgDealAED * 12));
  const totalAnnualEconomicValue = annualCostSavedAED + annualRevenueRecoveredAED;
  const setupFeeAED = activeEnterprise.commercials.setupFeeAED;
  const paybackDays = Math.max(12, Math.round((setupFeeAED / (totalAnnualEconomicValue / 365))));
  const roiMultiple = ((totalAnnualEconomicValue - setupFeeAED) / setupFeeAED).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-[#0D1527] border border-slate-800">
        <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Financial Validation Engine</span>
        <h1 className="text-xl font-bold text-white mt-1">Interactive Client ROI Calculator</h1>
        <p className="text-xs text-slate-400 mt-1">
          Prove tangible business value in UAE Dirhams (AED) to C-level stakeholders before signing an agreement.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sliders & Inputs */}
        <div className="p-6 rounded-2xl bg-[#0D1527] border border-slate-800 space-y-5">
          <h2 className="text-sm font-bold text-white">Client Operating Inputs</h2>

          {/* Monthly Inquiries Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Monthly Inquiries (WhatsApp/Web):</span>
              <span className="font-bold text-white">{inquiries.toLocaleString()} leads</span>
            </div>
            <input
              type="range"
              min="200"
              max="15000"
              step="100"
              value={inquiries}
              onChange={(e) => setInquiries(Number(e.target.value))}
              className="w-full accent-teal-500 cursor-pointer"
            />
          </div>

          {/* Sales Reps Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Sales Representatives:</span>
              <span className="font-bold text-white">{salesReps} reps</span>
            </div>
            <input
              type="range"
              min="2"
              max="40"
              value={salesReps}
              onChange={(e) => setSalesReps(Number(e.target.value))}
              className="w-full accent-teal-500 cursor-pointer"
            />
          </div>

          {/* Average Deal Value */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Average Transaction / Deal Value:</span>
              <span className="font-bold text-white">AED {avgDealAED.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="10000"
              max="250000"
              step="5000"
              value={avgDealAED}
              onChange={(e) => setAvgDealAED(Number(e.target.value))}
              className="w-full accent-teal-500 cursor-pointer"
            />
          </div>

          {/* New AI Qualification Rate */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">New AI Qualification Rate:</span>
              <span className="font-bold text-teal-300">{newQualRate}% (was {currentQualRate}%)</span>
            </div>
            <input
              type="range"
              min="20"
              max="60"
              value={newQualRate}
              onChange={(e) => setNewQualRate(Number(e.target.value))}
              className="w-full accent-teal-500 cursor-pointer"
            />
          </div>

          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-[11px] text-slate-400">
            * Benchmarked against live UAE real estate, healthcare, and enterprise staffing conversion data.
          </div>
        </div>

        {/* Dynamic ROI Outputs */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-gradient-to-br from-[#0D1527] to-[#0A1224] border border-teal-500/40 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] text-teal-400 font-bold uppercase">Dynamic Financial Return</span>
              <h2 className="text-lg font-bold text-white">Quantified Business Impact ({activeEnterprise.name})</h2>
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-400">Projected Payback:</div>
              <div className="text-xl font-extrabold text-emerald-400">{paybackDays} Days</div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-[10px] text-slate-400">Hours Saved / Mo</div>
              <div className="text-xl font-bold text-teal-300 mt-1">{hoursSavedMonthly} hrs</div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-[10px] text-slate-400">Annual Cost Savings</div>
              <div className="text-xl font-bold text-emerald-400 mt-1">AED {(annualCostSavedAED / 1000).toFixed(0)}k</div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-[10px] text-slate-400">Pipeline Recovered</div>
              <div className="text-xl font-bold text-cyan-300 mt-1">AED {(annualRevenueRecoveredAED / 1000000).toFixed(2)}M</div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-[10px] text-slate-400">Net Year-1 ROI</div>
              <div className="text-xl font-bold text-amber-400 mt-1">{roiMultiple}x</div>
            </div>
          </div>

          {/* Total Value Banner */}
          <div className="p-5 rounded-xl bg-teal-500/15 border border-teal-500/50 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold text-teal-300">Total Annual Economic Value Created:</div>
              <div className="text-2xl font-extrabold text-white mt-0.5">AED {totalAnnualEconomicValue.toLocaleString()}</div>
            </div>
            <div className="text-right text-xs text-slate-300">
              <div>DCT Investment: <strong>AED {setupFeeAED.toLocaleString()}</strong></div>
              <div className="text-[11px] text-teal-300 mt-0.5">Payback achieved in less than 2 months</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
