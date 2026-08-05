import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Bot, Sparkles, Phone, ExternalLink } from 'lucide-react';

interface FloatingChatProps {
  darkMode: boolean;
  onOpenAuditModal: () => void;
}

export const FloatingChat: React.FC<FloatingChatProps> = ({ darkMode, onOpenAuditModal }) => {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<{ sender: 'bot' | 'user'; text: string; time: string }[]>([
    {
      sender: 'bot',
      text: '👋 Hi there! Welcome to Digital Growth Agency. How can we help scale your revenue today?',
      time: 'Just now'
    }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input.trim();
    const newMsg = { sender: 'user' as const, text: userText, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setMessages(prev => [...prev, newMsg]);
    setInput('');

    // Simulated Automated Bot Reply
    setTimeout(() => {
      let botReply = "Thanks for your message! Our senior growth director is ready to assist. Would you like to schedule a free 15-minute audit call?";
      
      const lower = userText.toLowerCase();
      if (lower.includes('seo')) {
        botReply = "Our SEO packages increase organic traffic by up to 300% within 90-120 days. Would you like a free technical SEO audit for your domain?";
      } else if (lower.includes('price') || lower.includes('cost') || lower.includes('plan')) {
        botReply = "Our monthly plans start at $1,499/mo with zero long-term contracts. Check our Pricing section for full feature breakdowns!";
      } else if (lower.includes('ads') || lower.includes('google') || lower.includes('facebook')) {
        botReply = "We manage $10M+ in ad spend with an average 3.8x ROAS across Search & Paid Social campaigns.";
      }

      setMessages(prev => [...prev, {
        sender: 'bot',
        text: botReply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 800);
  };

  return (
    <>
      {/* Floating Buttons Group */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
        
        {/* Floating WhatsApp Button */}
        <a
          href="https://wa.me/18005554769?text=Hi%20Digital%20Growth%20Agency,%20I'd%20like%20to%20discuss%20my%20marketing%20strategy!"
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all group relative"
          title="Direct WhatsApp Chat"
          aria-label="Chat on WhatsApp"
        >
          <i className="fa-brands fa-whatsapp text-2xl" />
          <span className="absolute right-14 bg-slate-900 text-white text-[11px] font-semibold px-2.5 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none">
            WhatsApp Direct
          </span>
        </a>

        {/* Live Chat Toggle Button */}
        <button
          onClick={() => setChatOpen(!chatOpen)}
          className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 text-white flex items-center justify-center shadow-xl shadow-blue-600/30 hover:scale-105 active:scale-95 transition-all relative group"
          aria-label="Open Live Chat"
        >
          {chatOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 border-2 border-slate-900 rounded-full" />
        </button>

      </div>

      {/* Expandable Live Chat Widget Placeholder */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className={`fixed bottom-24 right-6 z-50 w-80 sm:w-96 rounded-3xl border shadow-2xl overflow-hidden flex flex-col h-[480px] ${
              darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            {/* Chat Widget Header */}
            <div className="p-4 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-md">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-poppins font-bold text-xs">Growth AI Strategist</h4>
                  <div className="flex items-center gap-1.5 text-[10px] text-cyan-200">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Online & Ready to Help</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setChatOpen(false)}
                className="p-1 rounded-full hover:bg-white/20 transition-colors"
                aria-label="Close Chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Body */}
            <div className={`flex-1 p-4 overflow-y-auto space-y-3 text-xs ${
              darkMode ? 'bg-slate-950/60' : 'bg-slate-50'
            }`}>
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div className={`max-w-[85%] p-3 rounded-2xl ${
                    m.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-br-none'
                      : darkMode
                        ? 'bg-slate-800 text-slate-200 rounded-bl-none border border-slate-700'
                        : 'bg-white text-slate-800 rounded-bl-none border border-slate-200 shadow-sm'
                  }`}>
                    {m.text}
                  </div>
                  <span className="text-[9px] text-slate-500 mt-1 px-1">{m.time}</span>
                </div>
              ))}
            </div>

            {/* Quick Action Suggestion Bar */}
            <div className="px-3 py-2 bg-slate-800/40 border-t border-slate-800 flex gap-2 overflow-x-auto whitespace-nowrap">
              <button
                onClick={onOpenAuditModal}
                className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-blue-500/20 text-blue-400 border border-blue-500/30 hover:bg-blue-500 hover:text-white transition-all"
              >
                Free Marketing Audit
              </button>
              <a
                href="#pricing"
                onClick={() => setChatOpen(false)}
                className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30 hover:bg-purple-500 hover:text-white transition-all"
              >
                View Plans
              </a>
            </div>

            {/* Input Footer */}
            <form onSubmit={handleSend} className="p-3 bg-slate-900 border-t border-slate-800 flex items-center gap-2">
              <input
                type="text"
                placeholder="Ask a question..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl text-xs bg-slate-800 border border-slate-700 text-white placeholder-slate-400 outline-none focus:border-blue-500"
              />
              <button
                type="submit"
                className="p-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition-colors"
                aria-label="Send Message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
