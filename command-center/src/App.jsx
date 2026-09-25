import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import DashboardView from './components/DashboardView';
import EngineFlowView from './components/EngineFlowView';
import ScannerView from './components/ScannerView';
import SolutionArchitectView from './components/SolutionArchitectView';
import ROIView from './components/ROIView';
import OutreachStudioView from './components/OutreachStudioView';
import ProposalView from './components/ProposalView';
import CRMView from './components/CRMView';
import DemoLabView from './components/DemoLabView';
import InterviewModeView from './components/InterviewModeView';
import MeetingsView from './components/MeetingsView';
import AccountsView from './components/AccountsView';
import { uaeEnterprises } from './data/mockData';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [activeEnterprise, setActiveEnterprise] = useState(uaeEnterprises[0]);
  const [notification, setNotification] = useState(null);

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3500);
  };

  const handleInjectCRM = (enterprise) => {
    showNotification(`Success: ${enterprise.name} added to CRM Pipeline under 'Proposal Delivered'!`);
  };

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <DashboardView
            onSelectEnterprise={(ent) => setActiveEnterprise(ent)}
            onNavigateTab={(tab) => setActiveTab(tab)}
          />
        );
      case 'engine-flow':
        return (
          <EngineFlowView
            activeEnterprise={activeEnterprise}
            setActiveEnterprise={setActiveEnterprise}
            onInjectCRM={handleInjectCRM}
          />
        );
      case 'scanner':
        return (
          <ScannerView
            activeEnterprise={activeEnterprise}
            setActiveEnterprise={setActiveEnterprise}
            onNavigateTab={(tab) => setActiveTab(tab)}
          />
        );
      case 'architect':
        return (
          <SolutionArchitectView
            activeEnterprise={activeEnterprise}
            onNavigateTab={(tab) => setActiveTab(tab)}
          />
        );
      case 'roi':
        return <ROIView activeEnterprise={activeEnterprise} />;
      case 'outreach':
        return <OutreachStudioView activeEnterprise={activeEnterprise} />;
      case 'proposal':
        return <ProposalView activeEnterprise={activeEnterprise} />;
      case 'crm':
        return <CRMView />;
      case 'demo-lab':
        return <DemoLabView activeEnterprise={activeEnterprise} />;
      case 'interview':
        return <InterviewModeView onNavigateTab={(tab) => setActiveTab(tab)} />;
      case 'meetings':
        return <MeetingsView activeEnterprise={activeEnterprise} />;
      case 'accounts':
      case 'leads':
      case 'analytics':
      case 'follow-up':
        return (
          <AccountsView
            onSelectEnterprise={(ent) => setActiveEnterprise(ent)}
            onNavigateTab={(tab) => setActiveTab(tab)}
          />
        );
      default:
        return (
          <DashboardView
            onSelectEnterprise={(ent) => setActiveEnterprise(ent)}
            onNavigateTab={(tab) => setActiveTab(tab)}
          />
        );
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#070B14] text-slate-100 font-sans">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-5 right-5 z-50 px-4 py-3 rounded-xl bg-teal-500 text-slate-950 font-bold text-xs shadow-2xl flex items-center gap-2 animate-bounce">
          <span>✨</span>
          <span>{notification}</span>
        </div>
      )}

      {/* Left Navigation Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Top Navbar */}
        <Navbar
          activeEnterprise={activeEnterprise}
          setActiveEnterprise={setActiveEnterprise}
          onRunDemo={() => setActiveTab('engine-flow')}
          onOpenInterview={() => setActiveTab('interview')}
        />

        {/* Viewport Content */}
        <main className="flex-1 overflow-y-auto p-6 bg-[#070B14]">
          {renderActiveView()}
        </main>
      </div>
    </div>
  );
}
