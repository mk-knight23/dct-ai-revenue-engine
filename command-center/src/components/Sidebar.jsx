import React from 'react';
import { 
  LayoutDashboard, 
  Cpu, 
  Search, 
  Layers, 
  Send, 
  KanbanSquare, 
  Calculator, 
  FileText, 
  Bot, 
  TrendingUp, 
  Presentation,
  Users,
  Building2,
  CalendarCheck,
  PhoneCall,
  Sparkles
} from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab }) {
  const menuItems = [
    { id: 'dashboard', label: 'Executive Dashboard', icon: LayoutDashboard, badge: 'Live' },
    { id: 'engine-flow', label: 'AI Revenue Engine Flow', icon: Cpu, badge: 'Core Demo', highlight: true },
    { id: 'scanner', label: 'Opportunity Scanner', icon: Search },
    { id: 'architect', label: 'Solution Architect', icon: Layers },
    { id: 'outreach', label: 'Outreach Studio', icon: Send },
    { id: 'crm', label: 'CRM Pipeline', icon: KanbanSquare, count: '11 Deals' },
    { id: 'roi', label: 'ROI Calculator', icon: Calculator },
    { id: 'proposal', label: 'Proposal Builder', icon: FileText },
    { id: 'demo-lab', label: 'Live Demo Lab (WhatsApp)', icon: Bot, badge: 'Interactive' },
    { id: 'accounts', label: 'Accounts & Intelligence', icon: Building2 },
    { id: 'leads', label: 'Leads & Contacts', icon: Users },
    { id: 'meetings', label: 'Meeting Prep & Objections', icon: CalendarCheck },
    { id: 'follow-up', label: 'Follow-Up Sentinel', icon: PhoneCall },
    { id: 'analytics', label: 'Revenue Analytics', icon: TrendingUp },
    { id: 'interview', label: 'Interview Mode (Adil & Team)', icon: Presentation, badge: 'Today', special: true },
  ];

  return (
    <aside className="w-64 bg-[#090E1A] border-r border-slate-800/80 flex flex-col h-screen select-none shrink-0 z-30">
      {/* Brand Header */}
      <div className="p-4 border-b border-slate-800 flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-teal-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-teal-500/20">
          <Sparkles className="w-5 h-5 text-[#070B14]" />
        </div>
        <div>
          <h1 className="text-sm font-bold text-white tracking-wide">DREAM COME TRUE</h1>
          <p className="text-[10px] font-semibold text-teal-400 tracking-wider">AI REVENUE ENGINE</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        <div className="px-2 pb-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
          Commercial Operating System
        </div>
        
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                isActive
                  ? 'bg-teal-500/15 text-teal-300 border border-teal-500/40 shadow-sm'
                  : item.special
                  ? 'bg-gradient-to-r from-amber-500/10 to-orange-500/10 text-amber-300 border border-amber-500/30 hover:bg-amber-500/20'
                  : item.highlight
                  ? 'bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20 border border-cyan-500/30'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon className={`w-4 h-4 ${isActive ? 'text-teal-400' : item.special ? 'text-amber-400' : 'text-slate-400'}`} />
                <span className="truncate">{item.label}</span>
              </div>
              
              {item.badge && (
                <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider ${
                  item.badge === 'Today'
                    ? 'bg-amber-500 text-slate-950 animate-pulse'
                    : item.badge === 'Core Demo'
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                    : 'bg-teal-500/20 text-teal-300 border border-teal-500/30'
                }`}>
                  {item.badge}
                </span>
              )}
              {item.count && (
                <span className="text-[10px] text-slate-500 font-mono">{item.count}</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Operator Card */}
      <div className="p-3 m-3 rounded-xl bg-slate-900/90 border border-slate-800/90 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-teal-500/20 border border-teal-500/50 flex items-center justify-center text-teal-300 font-bold text-xs">
          MK
        </div>
        <div className="overflow-hidden">
          <div className="text-xs font-bold text-white truncate">Musharraf Kazi</div>
          <div className="text-[10px] text-teal-400 truncate">AI Solutions Architect</div>
        </div>
      </div>
    </aside>
  );
}
