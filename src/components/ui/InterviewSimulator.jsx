import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mic, Send, Bot, User, CheckCircle2, AlertTriangle } from 'lucide-react';

const InterviewSimulator = () => {
  const [messages, setMessages] = useState([
    {
      role: 'ai',
      content: "Hello! I'm your AI Interviewer. We'll be doing a technical round for a Software Engineer role today. Let's start with a fundamental question: Explain the difference between a process and a thread.",
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;
    
    setMessages(prev => [...prev, { role: 'user', content: input }]);
    setInput('');
    setIsTyping(true);

    // Simulate AI feedback
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [
        ...prev,
        {
          role: 'feedback',
          score: { accuracy: 8, communication: 7, confidence: 9 },
          content: "Good start. You correctly identified that threads share memory while processes have separate memory spaces. However, you missed mentioning context switching overhead. Let's dig deeper: How would you prevent a race condition between two threads?"
        }
      ]);
    }, 2000);
  };

  return (
    <div className="w-full max-w-3xl mx-auto glass-panel rounded-2xl border border-white/10 shadow-2xl overflow-hidden flex flex-col h-[600px]">
      {/* Header */}
      <div className="px-6 py-4 border-b border-white/10 bg-black/40 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30 relative">
            <Bot className="w-5 h-5 text-primary" />
            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-black"></div>
          </div>
          <div>
            <h3 className="font-bold text-white leading-tight">Sarah (AI Staff Engineer)</h3>
            <p className="text-xs text-gray-400">Technical Interview Simulator</p>
          </div>
        </div>
        <div className="px-3 py-1 bg-red-500/20 text-red-400 rounded-md text-xs font-medium border border-red-500/20 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
          Recording
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth">
        {messages.map((msg, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            {/* Avatar */}
            {msg.role !== 'feedback' && (
              <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center mt-1 ${
                msg.role === 'ai' ? 'bg-primary/20 border border-primary/30 text-primary' : 'bg-secondary/20 border border-secondary/30 text-secondary'
              }`}>
                {msg.role === 'ai' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
              </div>
            )}
            
            {/* Message Bubble */}
            {msg.role !== 'feedback' ? (
              <div className={`p-4 rounded-2xl max-w-[80%] text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-secondary text-white rounded-tr-sm' 
                  : 'bg-white/10 text-gray-200 rounded-tl-sm border border-white/5'
              }`}>
                {msg.content}
              </div>
            ) : (
              <div className="w-full mt-2 mb-4 p-5 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
                <div className="flex items-center gap-2 mb-3 text-primary font-semibold text-sm">
                  <CheckCircle2 className="w-4 h-4" /> AI Real-time Feedback
                </div>
                
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="bg-black/30 p-2 rounded-lg text-center">
                    <div className="text-xl font-bold text-white">{msg.score.accuracy}/10</div>
                    <div className="text-[10px] uppercase tracking-wider text-gray-500">Accuracy</div>
                  </div>
                  <div className="bg-black/30 p-2 rounded-lg text-center">
                    <div className="text-xl font-bold text-white">{msg.score.communication}/10</div>
                    <div className="text-[10px] uppercase tracking-wider text-gray-500">Communication</div>
                  </div>
                  <div className="bg-black/30 p-2 rounded-lg text-center">
                    <div className="text-xl font-bold text-white">{msg.score.confidence}/10</div>
                    <div className="text-[10px] uppercase tracking-wider text-gray-500">Confidence</div>
                  </div>
                </div>
                
                <p className="text-sm text-gray-300 border-t border-white/10 pt-3">
                  {msg.content}
                </p>
              </div>
            )}
          </motion.div>
        ))}
        {isTyping && (
          <div className="flex gap-4">
             <div className="w-8 h-8 rounded-full shrink-0 flex items-center justify-center mt-1 bg-primary/20 border border-primary/30 text-primary">
                <Bot className="w-4 h-4" />
             </div>
             <div className="p-4 rounded-2xl bg-white/10 border border-white/5 rounded-tl-sm flex items-center gap-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
             </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-black/40 border-t border-white/10">
        <div className="relative flex items-center gap-2">
          <button className="p-3 bg-white/5 hover:bg-white/10 rounded-xl text-gray-400 hover:text-white transition-colors border border-white/10">
            <Mic className="w-5 h-5" />
          </button>
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your answer or speak directly..."
            className="flex-1 bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-gray-600"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim()}
            className="p-3 bg-primary hover:bg-primary/90 text-white rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed absolute right-2"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default InterviewSimulator;
