import { useState, useEffect, useRef, useSyncExternalStore } from 'react';
import BackToTop from './common/BackToTop';
import { Sparkles, X } from 'lucide-react';

const DESKTOP_QUERY = '(min-width: 640px)';
const subscribeDesktop = (callback) => {
  const mq = window.matchMedia(DESKTOP_QUERY);
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
};
const getDesktop = () => window.matchMedia(DESKTOP_QUERY).matches;
const getDesktopOnServer = () => false;

export default function Chatbot({ cookieBannerActive = false }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'model', text: 'Hello. I am an AI assistant for EU-India Connect. Ask me about the site, the partnership or where to find something.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const isDesktop = useSyncExternalStore(subscribeDesktop, getDesktop, getDesktopOnServer);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = { role: 'user', text: input.trim() };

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
    } catch {
      setMessages(prev => [...prev, {
        role: 'model',
        text: 'Sorry, I am having trouble connecting to the server.'
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  // While the compact cookie notice is visible at bottom-right, lift the chat button above it.
  const MOBILE_OFFSET = '17rem';
  const DESKTOP_OFFSET = '16.5rem';
  const bottomOffset = cookieBannerActive
    ? (isDesktop ? DESKTOP_OFFSET : MOBILE_OFFSET)
    : '1.5rem';

  return (
    <>
      {/* Launcher */}
      <div
        className={`fixed right-4 z-50 flex flex-col items-end gap-2 transition-[bottom,opacity] duration-300 sm:right-6 ${isOpen ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
        style={{ bottom: bottomOffset }}
      >
        <BackToTop />
        <button
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-2.5 rounded-full bg-aura-gradient py-2 pl-2 pr-4 text-white shadow-glow-eu ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:shadow-xl"
          aria-label="Open the AI assistant"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-white/15 transition group-hover:bg-saffron" aria-hidden="true">
            <Sparkles size={16} />
          </span>
          <span className="text-[14px] font-semibold">Ask</span>
          <span className="hidden text-[13px] text-white/70 sm:inline">AI assistant</span>
        </button>
      </div>

      {/* Window */}
      <div
        role="dialog"
        aria-label="AI assistant"
        aria-hidden={!isOpen}
        className={`fixed right-4 z-50 flex w-[calc(100vw-2rem)] max-w-[24rem] flex-col overflow-hidden rounded-3xl border border-ink-200 bg-white shadow-2xl transition-[bottom,transform,opacity] duration-300 sm:right-6 ${isOpen ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}
        style={{ height: '520px', maxHeight: '80vh', bottom: bottomOffset }}
      >
        <div className="flex shrink-0 items-start justify-between gap-4 bg-aura-gradient p-5 text-white">
          <div>
            <p className="font-display text-[26px] leading-none">Ask the desk</p>
            <p className="mt-1.5 text-[12px] text-white/65">AI-generated. It can be wrong.</p>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-white hover:text-ink"
            aria-label="Close the assistant"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-3 overflow-y-auto bg-paper-2 p-4" aria-live="polite">
          {messages.map((msg, idx) => (
            <div key={idx} className={`max-w-[88%] ${msg.role === 'user' ? 'ml-auto' : ''}`}>
              <p className={`mb-1 text-[11px] font-medium text-ink-500 ${msg.role === 'user' ? 'text-right' : ''}`}>
                {msg.role === 'user' ? 'You' : 'Assistant'}
              </p>
              <div
                className={`whitespace-pre-wrap px-4 py-2.5 text-[14px] leading-relaxed ${
                  msg.role === 'user'
                    ? 'rounded-2xl rounded-br-md bg-eu-700 text-white'
                    : 'rounded-2xl rounded-bl-md border border-ink-200 bg-white text-ink shadow-sm'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="max-w-[88%]">
              <p className="mb-1 text-[11px] font-medium text-ink-500">Assistant</p>
              <div className="inline-flex rounded-2xl rounded-bl-md border border-ink-200 bg-white px-4 py-3 text-[13px] text-ink-500 shadow-sm">Thinking…</div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSubmit} className="shrink-0 border-t border-ink-100 bg-white p-3">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question…"
              className="field flex-1"
              disabled={isLoading}
              aria-label="Your question"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="rounded-xl bg-eu-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-eu-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Send
            </button>
          </div>
          <p className="mt-2 text-[11px] text-ink-500">For anything important, use the <a href="/contact-us" className="link-u">contact page</a>.</p>
        </form>
      </div>
    </>
  );
}
