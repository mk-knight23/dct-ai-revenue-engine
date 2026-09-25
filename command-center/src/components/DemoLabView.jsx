import React, { useState } from 'react';
import { Bot, Send, User, Sparkles, CheckCheck } from 'lucide-react';

export default function DemoLabView({ activeEnterprise }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      time: "11:42 PM",
      text: `Salam! Welcome to ${activeEnterprise.name}. I am your 24/7 AI Concierge. How may I assist you with our latest off-plan developments and payment options this evening? (English / العربية / Русский)`
    }
  ]);
  const [inputText, setInputText] = useState("");

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: "user",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: inputText
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText("");

    // Simulate smart agent response
    setTimeout(() => {
      let botReply = `Thank you for your inquiry. For ${activeEnterprise.name}, our verified inventory includes 1BR and 2BR luxury units starting from AED 1.45M with a flexible 60/40 payment plan. Would you like me to reserve a VIP site consultation with our senior portfolio manager this Thursday at 11 AM GST?`;
      if (inputText.toLowerCase().includes('arabic') || inputText.includes('مرحبا') || inputText.includes('كم')) {
        botReply = `أهلاً بك في ${activeEnterprise.name}! يسعدني تزويدك بكافة تفاصيل المشاريع وخطة الدفع 1% شهرياً. هل تود حجز موعد مع أحد مستشارينا غداً؟`;
      }
      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "bot",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          text: botReply
        }
      ]);
    }, 700);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-[#0D1527] border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-teal-400 uppercase tracking-wider">Live Proof Sandbox</span>
          <h1 className="text-xl font-bold text-white mt-1">Live Demo Lab: WhatsApp Concierge</h1>
          <p className="text-xs text-slate-400 mt-1">
            Test the live bilingual conversational agent running on {activeEnterprise.name}'s verified data.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-3 py-1.5 rounded-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Active Response Latency: 0.8s</span>
        </div>
      </div>

      {/* Chat Mockup */}
      <div className="max-w-2xl mx-auto rounded-2xl bg-[#090E1A] border border-slate-800 shadow-2xl overflow-hidden flex flex-col h-[520px]">
        {/* WhatsApp Header Bar */}
        <div className="p-3.5 bg-[#0D1527] border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center text-emerald-300 font-bold text-xs">
              {activeEnterprise.name.substring(0, 2)}
            </div>
            <div>
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <span>{activeEnterprise.name} AI Concierge</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              </div>
              <div className="text-[10px] text-slate-400">Powered by Dream Come True (DCT) Engine</div>
            </div>
          </div>
          <span className="text-[10px] text-slate-500 font-mono">Bilingual RAG</span>
        </div>

        {/* Message Feed */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#070B14]">
          {messages.map((m) => {
            const isBot = m.sender === 'bot';
            return (
              <div key={m.id} className={`flex ${isBot ? 'justify-start' : 'justify-end'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed ${
                  isBot
                    ? 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-sm'
                    : 'bg-teal-600 text-white rounded-tr-sm'
                }`}>
                  <p>{m.text}</p>
                  <div className={`flex items-center justify-end gap-1 text-[9px] mt-1 ${isBot ? 'text-slate-500' : 'text-teal-200'}`}>
                    <span>{m.time}</span>
                    {!isBot && <CheckCheck className="w-3 h-3 text-teal-200" />}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Input Form */}
        <form onSubmit={handleSend} className="p-3 bg-[#0D1527] border-t border-slate-800 flex gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type a message (e.g. What is the payment plan? / مرحبا كم الأسعار؟)"
            className="flex-1 bg-slate-900 border border-slate-700 text-white text-xs rounded-xl px-3.5 py-2 focus:outline-none focus:border-teal-500"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs transition-all flex items-center gap-1.5"
          >
            <span>Send</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}
