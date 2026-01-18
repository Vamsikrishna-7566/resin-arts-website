
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Bot, User } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import { ChatMessage } from '../types';

export const GeminiChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', content: "Welcome to Resin Arts. I am your personal design consultant. How may I assist you with your luxury furniture journey today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [...messages.map(m => ({
          role: m.role,
          parts: [{ text: m.content }]
        })), { role: 'user', parts: [{ text: userMsg }] }],
        config: {
          systemInstruction: "You are an elite, sophisticated luxury design consultant for 'Resin Arts'. You specialize in epoxy resin furniture, live edge wood tables, and interior design. Your tone is professional, elegant, and highly knowledgeable. Recommend products from categories like Beach Elegance (sand/ocean themes) and Aquatic Serenity (river/greenery themes). Keep responses concise and high-class.",
          temperature: 0.7,
        }
      });

      const aiText = response.text || "I apologize, but I am currently unavailable to provide a consultation. Please try again shortly.";
      setMessages(prev => [...prev, { role: 'model', content: aiText }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', content: "Our consultant is currently attending to another client. Please leave a message and we'll get back to you." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {isOpen ? (
        <div className="w-80 md:w-96 h-[500px] bg-[#0A0A0A] border border-[#C5A059]/40 rounded-xl shadow-2xl flex flex-col overflow-hidden animate-slideUp">
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-[#111] to-[#0A0A0A] border-b border-[#C5A059]/20 flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="p-2 border border-[#C5A059]/50 rounded-full">
                <Bot className="w-5 h-5 text-[#C5A059]" />
              </div>
              <div>
                <h4 className="font-cinzel text-xs text-[#C5A059] tracking-widest font-bold">DESIGN CONSULTANT</h4>
                <p className="text-[10px] text-green-500 animate-pulse">Online Now</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] flex space-x-2 ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                  <div className={`p-2 rounded-full h-fit border border-[#C5A059]/20 bg-[#111]`}>
                    {msg.role === 'user' ? <User className="w-3 h-3" /> : <Bot className="w-3 h-3 text-[#C5A059]" />}
                  </div>
                  <div className={`p-3 rounded-lg text-xs leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-[#C5A059] text-black font-medium' 
                      : 'bg-[#1a1a1a] text-gray-300 border border-white/5'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-[#1a1a1a] p-3 rounded-lg text-xs text-gray-500 animate-pulse">
                  Consulting the portfolio...
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-[#C5A059]/20 bg-[#111]">
            <div className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about custom pieces..."
                className="w-full bg-[#050505] border border-[#C5A059]/30 rounded-full py-3 px-5 pr-12 text-xs focus:outline-none focus:border-[#C5A059] text-white"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-[#C5A059] hover:text-white transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center justify-center p-4 bg-[#0A0A0A] border border-[#C5A059] rounded-full shadow-lg hover:shadow-[#C5A059]/20 transition-all duration-300 scale-100 hover:scale-110 active:scale-95"
        >
          <div className="absolute inset-0 bg-[#C5A059]/10 rounded-full animate-ping opacity-20" />
          <MessageSquare className="w-6 h-6 text-[#C5A059]" />
          <span className="absolute right-full mr-4 bg-[#C5A059] text-black font-cinzel text-[10px] py-1 px-3 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap tracking-widest pointer-events-none">
            TALK TO AN ARTISAN
          </span>
        </button>
      )}
    </div>
  );
};
