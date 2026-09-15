import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Sparkles } from 'lucide-react';

export default function Chatbot({ cookieBannerActive = false }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'model', text: 'Hi! I am the EU-India Connect AI assistant. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  // Track screen size for responsive bottom offset
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 640px)');
    setIsDesktop(mq.matches);
    const handler = (e) => setIsDesktop(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = { role: 'user', text: input.trim() };
    
    // Add user message to UI immediately
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage.text,
          history: messages // Send previous context
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessages(prev => [...prev, { role: 'model', text: data.reply }]);
      } else {
        setMessages(prev => [...prev, { 
          role: 'model', 
          text: `Error: ${data.error || 'Failed to get response'}` 
        }]);
      }
    } catch (error) {
      setMessages(prev => [...prev, { 
        role: 'model', 
        text: 'Sorry, I am having trouble connecting to the server.' 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  // When the minimized cookie widget is visible at bottom-right, push the chat button above it.
  // The full modal has a backdrop (z-9999) so it doesn't need this treatment.
  // ↓↓ TUNE THESE VALUES to adjust position ↓↓
  const MOBILE_OFFSET  = '7rem';   // mobile  — lower  (smaller = lower)
  const DESKTOP_OFFSET = '11rem';  // desktop — higher (larger  = higher)
  const bottomOffset = cookieBannerActive
    ? (isDesktop ? DESKTOP_OFFSET : MOBILE_OFFSET)
    : '1.5rem';

  return (
    <>
      {/* Floating Chat Button */}
      <div
        className={`fixed right-6 z-50 transition-[bottom,transform,opacity] duration-500 ease-in-out origin-bottom-right ${isOpen ? 'scale-0 opacity-0 pointer-events-none' : 'scale-100 opacity-100'}`}
        style={{ bottom: bottomOffset }}
      >
        {/* Tooltip hint that bounces slightly */}
        <div className="absolute -top-12 right-0 bg-white text-primary text-sm font-bold px-3 py-1.5 rounded-lg shadow-lg border border-gray-100 whitespace-nowrap animate-bounce flex items-center gap-1">
          Connect with EU-India AI! <Sparkles className="w-3 h-3 text-yellow-500" />
          {/* Arrow pointing down */}
          <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-white transform rotate-45 border-r border-b border-gray-100"></div>
        </div>
        
        <button
          onClick={() => setIsOpen(true)}
          className="relative group p-4 bg-gradient-to-r from-primary to-blue-600 text-white rounded-full shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_25px_rgba(37,99,235,0.6)] hover:scale-105 transition-all flex items-center justify-center"
          aria-label="Open Chat"
        >
          {/* Pulsing ring effect behind button */}
          <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-20"></div>
          
          <MessageSquare className="w-6 h-6 relative z-10 group-hover:rotate-12 transition-transform" />
          <div className="absolute top-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full z-20"></div>
        </button>
      </div>

      {/* Chat Window */}
      <div 
        className={`fixed right-6 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden transition-[bottom,transform,opacity] duration-500 ease-in-out z-50 origin-bottom-right ${isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'}`}
        style={{ height: '500px', maxHeight: '80vh', bottom: bottomOffset }}
      >
        {/* Header */}
        <div className="relative bg-gradient-to-r from-primary to-blue-700 text-white p-5 flex justify-between items-center overflow-hidden shrink-0 shadow-md">
          {/* Animated background shapes for eye-catching effect */}
          <div className="absolute top-0 right-0 -mr-8 -mt-8 w-24 h-24 rounded-full bg-white/10 blur-xl animate-pulse"></div>
          <div className="absolute bottom-0 left-0 -ml-8 -mb-8 w-24 h-24 rounded-full bg-white/10 blur-xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          
          <div className="flex items-center gap-3 relative z-10">
            <div className="relative">
              <div className="absolute inset-0 bg-white/30 blur-md rounded-full animate-pulse"></div>
              <div className="p-1.5 bg-white/20 rounded-lg backdrop-blur-sm border border-white/30 relative z-10">
                <Bot className="w-5 h-5" />
              </div>
            </div>
            <div>
              <h3 className="font-bold text-lg leading-tight flex items-center gap-1.5">
                AI Assistant <Sparkles className="w-4 h-4 text-yellow-300 animate-pulse" />
              </h3>
              <div className="flex items-center gap-1.5 mt-0.5">
                <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
                <p className="text-xs text-white/90 font-medium tracking-wide">Online & ready to help</p>
              </div>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="text-white/80 hover:text-white hover:bg-white/20 p-1.5 rounded-full transition-colors relative z-10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages Container */}
        <div className="flex-1 p-4 overflow-y-auto bg-gray-50 flex flex-col gap-3">
          {messages.map((msg, idx) => (
            <div 
              key={idx} 
              className={`flex items-start gap-2 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'}`}>
                {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              <div 
                className={`p-3 rounded-2xl text-sm whitespace-pre-wrap ${
                  msg.role === 'user' 
                    ? 'bg-primary text-white rounded-tr-sm' 
                    : 'bg-white border border-gray-200 text-gray-800 rounded-tl-sm shadow-sm'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex items-start gap-2 max-w-[85%]">
              <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-700 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="p-3 bg-white border border-gray-200 rounded-2xl rounded-tl-sm shadow-sm flex gap-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <form onSubmit={handleSubmit} className="p-3 border-t border-gray-200 bg-white">
          <div className="flex items-center gap-2 relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..."
              className="flex-1 py-2 pl-4 pr-10 bg-gray-100 border-transparent focus:bg-white focus:border-primary focus:ring-1 focus:ring-primary rounded-full text-sm outline-none transition-all"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="absolute right-2 p-1.5 bg-primary text-white rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/90 transition-colors"
            >
              <Send className="w-4 h-4 -ml-0.5" />
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
