'use client';

import { useState, useRef, useEffect } from 'react';
import SimpleMarkdown from '../components/SimpleMarkdown';

const DEMO_RESPONSES = {
  greeting: "Hello! Welcome to **NexusAI**. I'm your intelligent support assistant. I can help you with:\n\n- **Product questions** — features, pricing, compatibility\n- **Technical support** — troubleshooting, setup guides\n- **Account management** — billing, subscriptions, settings\n- **General inquiries** — anything else you need!\n\nHow can I help you today?",
  pricing: "Great question! Here's our current pricing:\n\n| Plan | Price | Features |\n|------|-------|----------|\n| **Starter** | $9/mo | 1,000 messages, 1 bot |\n| **Pro** | $29/mo | 10,000 messages, 5 bots |\n| **Enterprise** | Custom | Unlimited everything |\n\nAll plans include:\n- 24/7 AI support\n- Analytics dashboard\n- Custom branding\n\nWould you like to start a free trial?",
  technical: "I can help troubleshoot that! Let me walk you through the most common solutions:\n\n1. **Clear your browser cache** — This resolves 80% of loading issues\n2. **Check your API key** — Make sure it's correctly set in your `.env` file\n3. **Verify your endpoint** — The base URL should be `https://api.nexusai.com/v1`\n\n```javascript\n// Example configuration\nconst config = {\n  apiKey: process.env.NEXUS_API_KEY,\n  endpoint: 'https://api.nexusai.com/v1',\n  timeout: 30000\n};\n```\n\nIf the issue persists, I can escalate this to our engineering team. Would you like me to do that?",
  features: "NexusAI is packed with powerful features:\n\n**Core AI Engine**\n- Natural language understanding with 98.5% accuracy\n- Multi-language support (40+ languages)\n- Context-aware conversations with memory\n\n**Integration Ready**\n- REST API with comprehensive documentation\n- Webhooks for real-time events\n- SDKs for JavaScript, Python, and Go\n\n**Analytics & Insights**\n- Real-time conversation analytics\n- Customer satisfaction scoring\n- Automated sentiment analysis\n\nWant me to dive deeper into any of these?",
  default: "That's a great question! Let me look into that for you.\n\nBased on what I understand, here's what I'd recommend:\n\n1. **Check our documentation** at docs.nexusai.com for detailed guides\n2. **Try our interactive tutorials** — they cover the most common use cases\n3. **Reach out to our team** if you need personalized assistance\n\nIs there anything specific I can clarify? I'm here to help!",
};

function getResponse(message) {
  const lower = message.toLowerCase();
  if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey') || lower.includes('start'))
    return DEMO_RESPONSES.greeting;
  if (lower.includes('price') || lower.includes('pricing') || lower.includes('cost') || lower.includes('plan'))
    return DEMO_RESPONSES.pricing;
  if (lower.includes('error') || lower.includes('bug') || lower.includes('issue') || lower.includes('fix') || lower.includes('help') || lower.includes('problem'))
    return DEMO_RESPONSES.technical;
  if (lower.includes('feature') || lower.includes('what can') || lower.includes('capabilities') || lower.includes('do you'))
    return DEMO_RESPONSES.features;
  return DEMO_RESPONSES.default;
}

function TypingIndicator() {
  return (
    <div className="flex items-start gap-3 message-enter">
      <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
           style={{ background: 'var(--accent-glow)', border: '1px solid var(--accent)' }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-light)" strokeWidth="2">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
        </svg>
      </div>
      <div className="px-4 py-3 rounded-2xl rounded-tl-sm" style={{ background: 'var(--bot-bubble)', border: '1px solid var(--border)' }}>
        <span className="typing-dot"></span>
        <span className="typing-dot"></span>
        <span className="typing-dot"></span>
      </div>
    </div>
  );
}

function Message({ role, content }) {
  const isUser = role === 'user';
  return (
    <div className={`flex items-start gap-3 message-enter ${isUser ? 'flex-row-reverse' : ''}`}>
      {!isUser && (
        <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
             style={{ background: 'var(--accent-glow)', border: '1px solid var(--accent)' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-light)" strokeWidth="2">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
        </div>
      )}
      {isUser && (
        <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
             style={{ background: 'var(--user-bubble)' }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
        </div>
      )}
      <div className={`max-w-[80%] px-4 py-3 ${isUser ? 'rounded-2xl rounded-tr-sm' : 'rounded-2xl rounded-tl-sm bot-message'}`}
           style={{
             background: isUser ? 'var(--user-bubble)' : 'var(--bot-bubble)',
             border: isUser ? 'none' : '1px solid var(--border)',
             color: isUser ? 'white' : 'var(--text-primary)',
           }}>
        {isUser ? (
          <p className="text-sm leading-relaxed">{content}</p>
        ) : (
          <div className="text-sm leading-relaxed">
            <SimpleMarkdown content={content} />
          </div>
        )}
      </div>
    </div>
  );
}

const SUGGESTIONS = [
  { label: "What features do you offer?", icon: "✦" },
  { label: "Show me pricing plans", icon: "$" },
  { label: "I need technical help", icon: "⚡" },
  { label: "Hello!", icon: "👋" },
];

export default function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [mode, setMode] = useState('demo');
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages, isTyping]);

  const sendMessage = async (text) => {
    const userMessage = text || input.trim();
    if (!userMessage || isTyping) return;

    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsTyping(true);

    if (mode === 'demo') {
      // Demo mode — simulated smart responses with realistic delay
      const response = getResponse(userMessage);
      const delay = 800 + Math.random() * 1200;
      setTimeout(() => {
        setMessages(prev => [...prev, { role: 'assistant', content: response }]);
        setIsTyping(false);
      }, delay);
    } else {
      // Live mode — calls our API route which forwards to OpenAI
      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: [...messages, { role: 'user', content: userMessage }],
          }),
        });
        const data = await res.json();
        setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
      } catch (err) {
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: "I'm having trouble connecting right now. Please try again in a moment.",
        }]);
      }
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="flex h-screen" style={{ background: 'var(--bg-primary)' }}>

      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-72 p-5 border-r" style={{ borderColor: 'var(--border)', background: 'var(--bg-secondary)' }}>
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center"
               style={{ background: 'linear-gradient(135deg, var(--accent), #a29bfe)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
          </div>
          <div>
            <h1 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>NexusAI</h1>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Smart Support Bot</p>
          </div>
        </div>

        {/* Mode Toggle */}
        <div className="mb-6">
          <p className="text-xs font-medium mb-2 uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Mode</p>
          <div className="flex rounded-lg overflow-hidden" style={{ border: '1px solid var(--border)' }}>
            <button onClick={() => setMode('demo')}
              className="flex-1 py-2 text-xs font-medium transition-all"
              style={{
                background: mode === 'demo' ? 'var(--accent)' : 'transparent',
                color: mode === 'demo' ? 'white' : 'var(--text-secondary)',
              }}>
              Demo
            </button>
            <button onClick={() => setMode('live')}
              className="flex-1 py-2 text-xs font-medium transition-all"
              style={{
                background: mode === 'live' ? 'var(--accent)' : 'transparent',
                color: mode === 'live' ? 'white' : 'var(--text-secondary)',
              }}>
              Live AI
            </button>
          </div>
          <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>
            {mode === 'demo' ? 'Using pre-built smart responses' : 'Connected to OpenAI GPT-4'}
          </p>
        </div>

        {/* Stats */}
        <div className="mb-6">
          <p className="text-xs font-medium mb-3 uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Performance</p>
          <div className="space-y-3">
            {[
              { label: 'Response time', value: '< 1.2s', color: 'var(--success)' },
              { label: 'Accuracy rate', value: '98.5%', color: 'var(--accent-light)' },
              { label: 'Languages', value: '40+', color: '#ffeaa7' },
              { label: 'Uptime', value: '99.9%', color: '#55efc4' },
            ].map(stat => (
              <div key={stat.label} className="flex justify-between items-center">
                <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>{stat.label}</span>
                <span className="text-xs font-semibold" style={{ color: stat.color }}>{stat.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mb-6">
          <p className="text-xs font-medium mb-3 uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Built With</p>
          <div className="flex flex-wrap gap-1.5">
            {['React', 'Next.js', 'Node.js', 'OpenAI', 'Tailwind'].map(tech => (
              <span key={tech} className="px-2.5 py-1 rounded-md text-xs"
                    style={{ background: 'var(--bg-primary)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}>
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-auto pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            Portfolio Demo Project
          </p>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer"
             className="text-xs mt-1 inline-flex items-center gap-1 hover:underline" style={{ color: 'var(--accent-light)' }}>
            View on GitHub →
          </a>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: 'var(--border)', background: 'var(--bg-secondary)' }}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full flex items-center justify-center md:hidden"
                 style={{ background: 'linear-gradient(135deg, var(--accent), #a29bfe)' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
            </div>
            <div>
              <h2 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Customer Support</h2>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ background: 'var(--success)' }}></div>
                <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {mode === 'demo' ? 'Demo mode — Always online' : 'Live AI — Connected to GPT-4'}
                </span>
              </div>
            </div>
          </div>
          <button onClick={() => { setMessages([]); }}
            className="px-3 py-1.5 rounded-lg text-xs transition-colors hover:opacity-80"
            style={{ background: 'var(--bg-tertiary)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}>
            Clear chat
          </button>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5 gradient-border"
                   style={{ background: 'var(--accent-glow)' }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent-light)" strokeWidth="1.5">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                Welcome to NexusAI
              </h3>
              <p className="text-sm mb-8 max-w-md" style={{ color: 'var(--text-secondary)' }}>
                An AI-powered customer support chatbot that understands context, 
                provides accurate answers, and never sleeps.
              </p>
              <div className="grid grid-cols-2 gap-3 max-w-md w-full">
                {SUGGESTIONS.map(s => (
                  <button key={s.label}
                    onClick={() => sendMessage(s.label)}
                    className="flex items-center gap-2 px-4 py-3 rounded-xl text-left text-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
                    style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}>
                    <span className="text-base">{s.icon}</span>
                    <span className="text-xs">{s.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg, i) => (
            <Message key={i} role={msg.role} content={msg.content} />
          ))}
          {isTyping && <TypingIndicator />}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t" style={{ borderColor: 'var(--border)', background: 'var(--bg-secondary)' }}>
          <div className="flex items-center gap-3 max-w-4xl mx-auto px-4 py-3 rounded-2xl gradient-border"
               style={{ background: 'var(--bg-tertiary)' }}>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message..."
              className="flex-1 bg-transparent outline-none text-sm"
              style={{ color: 'var(--text-primary)', caretColor: 'var(--accent-light)' }}
            />
            <button
              onClick={() => sendMessage()}
              disabled={!input.trim() || isTyping}
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:scale-105 active:scale-95 disabled:opacity-30"
              style={{ background: 'var(--accent)' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
              </svg>
            </button>
          </div>
          <p className="text-center text-xs mt-2" style={{ color: 'var(--text-muted)' }}>
            NexusAI can make mistakes. Always verify important information.
          </p>
        </div>
      </main>
    </div>
  );
}
