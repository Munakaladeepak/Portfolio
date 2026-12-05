import { useEffect, useRef, useState } from 'react';
import { Bot, Send, Sparkles, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/resumeData';

const QUICK_PROMPTS = [
  'Who is Deepak?',
  'AI & ML Skills',
  'Projects',
  'Experience',
  'Contact',
];

function getBotReply(rawInput) {
  const q = rawInput.trim().toLowerCase();

  if (q.includes('skill') || q.includes('stack') || q.includes('python') || q.includes('rag') || q.includes('langchain')) {
    return SKILL_CATEGORIES.slice(0, 4)
      .map((c) => `${c.label}: ${c.skills.join(', ')}`)
      .join('\n\n');
  }

  if (q.includes('project') || q.includes('financegpt') || q.includes('bankruptcy') || q.includes('interview')) {
    return PROJECTS.map((p) => `• ${p.title} (${p.stack.join(', ')})`).join('\n');
  }

  if (q.includes('exp') || q.includes('intern') || q.includes('codetantra') || q.includes('lead')) {
    const exp = EXPERIENCE[0];
    return `${exp.role} at ${exp.company} (${exp.mode}, ${exp.duration}). Led a team building FinanceGPT using Python-based prompt engineering & RAG.`;
  }

  if (q.includes('edu') || q.includes('cgpa') || q.includes('college')) {
    return EDUCATION.map((e) => `• ${e.degree} — ${e.institution} (${e.detail})`).join('\n') +
      `\nCertifications: ${CERTIFICATIONS.map((c) => c.name).join(', ')}`;
  }

  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('hire')) {
    return `Email: ${PROFILE.contact.email}\nPhone: ${PROFILE.contact.phone}\nGitHub: ${PROFILE.contact.githubLabel}`;
  }

  return `${PROFILE.name} is a final-year B.Tech CS student (CGPA 7.91, graduating 2027) specializing in AI & Analytics, Machine Learning, Prompt Engineering, and RAG Applications. Seeking Cognizant GenC Next / GenC.`;
}

export default function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: "Hi! I'm Deepak's AI assistant. Ask me about his RAG projects, skills, or CodeTantra internship.",
    },
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const sendMessage = (text) => {
    const clean = text.trim();
    if (!clean) return;
    const reply = getBotReply(clean);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: clean },
      { role: 'bot', text: reply },
    ]);
    setInput('');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 no-print flex flex-col items-end gap-3">
      {/* Chat Popover */}
      {isOpen && (
        <div className="glass-panel w-[330px] sm:w-[360px] rounded-3xl overflow-hidden border border-amber-400/35 shadow-[0_24px_70px_rgba(0,0,0,0.75)] transition-all duration-300">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-amber-500/15 via-rose-500/10 to-transparent border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <p className="font-display text-xs font-semibold text-white">
                  Deepak AI Assistant
                </p>
                <p className="font-mono text-[10px] text-teal-300 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-400 animate-pulse" />
                  Online · Resume RAG
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1.5 text-stone-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close chat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Quick Chips */}
          <div className="flex flex-wrap gap-1.5 px-3.5 py-2.5 border-b border-white/10 bg-black/25">
            {QUICK_PROMPTS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => sendMessage(chip)}
                className="rounded-full bg-amber-400/10 border border-amber-400/25 px-2.5 py-1 text-[10px] font-mono text-amber-200 hover:bg-amber-400/20 transition-colors cursor-pointer"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Messages */}
          <div className="h-60 overflow-y-auto p-3.5 space-y-2.5 text-xs">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 whitespace-pre-line leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-r from-amber-400 to-rose-400 text-stone-950 font-medium'
                      : 'bg-white/5 border border-white/10 text-stone-200'
                  }`}
                >
                  {msg.role === 'bot' && (
                    <span className="inline-flex items-center gap-1 font-mono text-[9px] text-amber-300 uppercase tracking-wider mb-1 block">
                      <Sparkles className="h-2.5 w-2.5" /> AI Twin
                    </span>
                  )}
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 px-3 py-2.5 border-t border-white/10 bg-black/35"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills..."
              className="flex-1 bg-transparent text-xs text-white placeholder:text-stone-500 focus:outline-none px-1"
            />
            <button
              type="submit"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-amber-400 to-rose-400 text-stone-950 hover:brightness-110 transition-all cursor-pointer"
              aria-label="Send message"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Small Round Hovering Chatbot Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Toggle AI Chatbot"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 via-rose-400 to-teal-400 text-stone-950 shadow-[0_10px_35px_rgba(251,191,36,0.38)] hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer animate-float-bob"
      >
        <span className="absolute inset-0 rounded-full bg-amber-400/40 animate-ping opacity-40 pointer-events-none" />
        {isOpen ? (
          <X className="relative h-6 w-6 stroke-[2.2]" />
        ) : (
          <Bot className="relative h-6 w-6 stroke-[2.2]" />
        )}
      </button>
    </div>
  );
}
