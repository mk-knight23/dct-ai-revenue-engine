import React, { useState } from 'react';
import { Send, Copy, Check, MessageSquare, Linkedin, Mail, ExternalLink } from 'lucide-react';

export default function OutreachStudioView({ activeEnterprise }) {
  const [activeChannel, setActiveChannel] = useState('whatsapp');
  const [copied, setCopied] = useState(false);

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const currentContent = activeChannel === 'whatsapp' 
    ? activeEnterprise.outreach.whatsAppMessage
    : activeChannel === 'email'
    ? `${activeEnterprise.outreach.emailSubject}\n\n${activeEnterprise.outreach.emailBody}`
    : activeEnterprise.outreach.linkedInMessage;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-[#0D1527] border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-teal-400 uppercase tracking-wider">High-Conversion Omnichannel Outbound</span>
          <h1 className="text-xl font-bold text-white mt-1">Outreach Studio</h1>
          <p className="text-xs text-slate-400 mt-1">
            Personalized messaging engineered for UAE business etiquette across WhatsApp, LinkedIn, and Executive Email.
          </p>
        </div>

        {/* Channel Switcher */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900 border border-slate-800">
          <button
            onClick={() => setActiveChannel('whatsapp')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeChannel === 'whatsapp'
                ? 'bg-emerald-500 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>WhatsApp (Priority #1)</span>
          </button>

          <button
            onClick={() => setActiveChannel('linkedin')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeChannel === 'linkedin'
                ? 'bg-cyan-500 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Linkedin className="w-3.5 h-3.5" />
            <span>LinkedIn</span>
          </button>

          <button
            onClick={() => setActiveChannel('email')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeChannel === 'email'
                ? 'bg-teal-500 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Cold Email</span>
          </button>
        </div>
      </div>

      {/* Editor & Preview Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Message Box */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-[#0D1527] border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-white flex items-center gap-2">
              <span>Target: {activeEnterprise.name}</span>
              <span className="text-slate-500">•</span>
              <span className="text-teal-400 font-mono text-[11px]">{activeChannel.toUpperCase()}</span>
            </span>

            <button
              onClick={() => handleCopy(currentContent)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-500/20 hover:bg-teal-500/30 text-teal-300 border border-teal-500/40 text-xs font-semibold transition-all"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied to Clipboard' : 'Copy Message'}</span>
            </button>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-200 leading-relaxed font-sans whitespace-pre-line min-h-[220px]">
            {currentContent}
          </div>
        </div>

        {/* Stakeholder Contacts Card */}
        <div className="p-6 rounded-2xl bg-[#0D1527] border border-slate-800 space-y-4">
          <h2 className="text-sm font-bold text-white">Target Decision-Makers</h2>
          <div className="space-y-3">
            {activeEnterprise.contacts.map((contact, i) => (
              <div key={i} className="p-3 rounded-xl bg-slate-900/70 border border-slate-800">
                <div className="text-xs font-bold text-white">{contact.name}</div>
                <div className="text-[11px] text-teal-400 font-medium">{contact.role}</div>
                <div className="text-[10px] text-slate-500 font-mono mt-1">{contact.email}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
