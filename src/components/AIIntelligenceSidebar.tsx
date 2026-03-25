import React, { useState, useEffect } from 'react';
import { Sparkles, TrendingUp, Zap, MessageSquare, Send, X, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLocation, useParams } from 'react-router-dom';
import { MOCK_POSTS } from '../mockData';
import { motion, AnimatePresence } from 'motion/react';

export function AIIntelligenceSidebar() {
  const location = useLocation();
  const { id } = useParams();
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'ai', text: string}[]>([]);
  const [input, setInput] = useState('');

  const currentPost = id ? MOCK_POSTS.find(p => p.id === id) : null;

  useEffect(() => {
    if (currentPost && messages.length === 0) {
      setMessages([{
        role: 'ai',
        text: `I've analyzed "${currentPost.title}". It's a strong piece on ${currentPost.tags.join(', ')}. Would you like to know how to optimize its reach?`
      }]);
    }
  }, [currentPost]);

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { role: 'user', text: input }]);
    setInput('');
    
    // Mock AI response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: 'ai', 
        text: "That's a great question. Based on current trends in " + (currentPost?.tags[0] || "digital design") + ", I'd recommend focusing on high-contrast visuals and concise storytelling." 
      }]);
    }, 1000);
  };

  return (
    <aside className="fixed right-0 top-[64px] h-[calc(100vh-64px)] w-96 glass-sidebar hidden xl:flex flex-col z-40 whisper-shadow border-l border-surface-container/10">
      <div className="p-6 border-b border-surface-container/10">
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-headline font-bold text-lg text-on-surface">Intelligence</h3>
          <div className="flex items-center gap-1.5 bg-tertiary/10 px-2 py-0.5 rounded-full">
            <div className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse"></div>
            <span className="text-[10px] font-bold text-tertiary uppercase tracking-widest">Live</span>
          </div>
        </div>
        <p className="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold">AI Co-Pilot</p>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
        {!isChatOpen ? (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {currentPost && (
              <div className="bg-tertiary/5 p-4 rounded-2xl border border-tertiary/10 space-y-3">
                <div className="flex items-center gap-2 text-tertiary">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-widest">Post Insight</span>
                </div>
                <p className="text-sm font-medium leading-relaxed">
                  This post is predicted to perform <span className="text-tertiary font-bold">15% better</span> than your average due to the high-quality imagery and trending tags.
                </p>
              </div>
            )}

            <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container/10 whisper-shadow">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Growth Pulse</span>
                <TrendingUp className="w-4 h-4 text-tertiary" />
              </div>
              <p className="text-sm font-medium mb-3">Your engagement is up <span className="text-primary font-bold">12%</span> this week.</p>
              <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "75%" }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full bg-tertiary"
                ></motion.div>
              </div>
            </div>

            <div className="space-y-2">
              <button className="w-full flex items-center justify-between p-3 text-on-surface-variant hover:bg-surface-container rounded-xl transition-all group">
                <div className="flex items-center gap-3">
                  <Zap className="w-5 h-5 text-tertiary" />
                  <span className="text-sm font-medium">Pulse Prediction</span>
                </div>
                <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button className="w-full flex items-center justify-between p-3 text-on-surface-variant hover:bg-surface-container rounded-xl transition-all group">
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-5 h-5 text-tertiary" />
                  <span className="text-sm font-medium">Audience Growth</span>
                </div>
                <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </div>
          </motion.div>
        ) : (
          <div className="flex flex-col h-full space-y-4">
            <div className="flex-1 space-y-4 overflow-y-auto pr-2">
              {messages.map((msg, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={cn(
                    "max-w-[85%] p-3 rounded-2xl text-sm",
                    msg.role === 'user' 
                      ? "bg-primary text-on-primary self-end ml-auto rounded-tr-none" 
                      : "bg-surface-container-high text-on-surface self-start rounded-tl-none"
                  )}
                >
                  {msg.text}
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="p-6 border-t border-surface-container/10">
        {isChatOpen ? (
          <div className="relative">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask AI anything..." 
              className="w-full bg-surface-container-high border-none rounded-full py-3 pl-6 pr-12 focus:ring-2 focus:ring-tertiary/20 text-sm"
            />
            <button 
              onClick={handleSend}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-tertiary text-on-tertiary flex items-center justify-center hover:opacity-90 transition-opacity"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button 
            onClick={() => setIsChatOpen(true)}
            className="w-full tertiary-gradient text-on-tertiary py-4 px-6 rounded-2xl font-bold flex items-center justify-between shadow-lg shadow-tertiary/20 active:opacity-80 transition-opacity"
          >
            <span>Ask AI Co-Pilot</span>
            <MessageSquare className="w-5 h-5" />
          </button>
        )}
        {isChatOpen && (
          <button 
            onClick={() => setIsChatOpen(false)}
            className="w-full mt-3 text-on-surface-variant font-bold text-xs flex items-center justify-center gap-1 hover:text-on-surface transition-colors"
          >
            <X className="w-3 h-3" /> Close Chat
          </button>
        )}
      </div>
    </aside>
  );
}
