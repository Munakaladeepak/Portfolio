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

  if (q.includes('exp') || q.includes('intern') || q.includes('codetantra') || q.includes('dev')) {
    const exp = EXPERIENCE[0];
    return `${exp.role} at ${exp.company} (${exp.mode}, ${exp.duration}). Built FinanceGPT using Python-based prompt engineering, RAG dataset curation, and backend integration.`;
  }

  if (q.includes('edu') || q.includes('cgpa') || q.includes('college')) {
    return EDUCATION.map((e) => `• ${e.degree} — ${e.institution} (${e.detail})`).join('\n') +
      `\nCertifications: ${CERTIFICATIONS.map((c) => c.name).join(', ')}`;
  }

  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('hire')) {
    return `Email: ${PROFILE.contact.email}\nPhone: ${PROFILE.contact.phone}\nGitHub: ${PROFILE.contact.githubLabel}`;
  }

  return `${PROFILE.name} is a final-year B.Tech CS student (CGPA 7.91, graduating 2027) seeking internships and AI Engineer / Python Backend Engineer roles.`;
}

export default function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: "Hi! I'm Deepak's AI assistant. Ask me about his RAG projects, Python backend skills, or CodeTantra internship.",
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
      {isOpen && (
        <div className="themed-card w-[330px] sm:w-[360px] rounded-3xl overflow-hidden border border-[var(--border-strong)] shadow-2xl">
          <div className="flex items-center justify-between px-4 py-3 bg-[var(--accent-primary)] text-[var(--accent-contrast)]">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 border border-white/25">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <p className="font-display text-xs font-bold">
                  Deepak Assistant
                </p>
                <p className="font-mono text-[10px] opacity-85 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
                  Online · Resume Q&amp;A
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1.5 opacity-80 hover:opacity-100 hover:bg-white/15 cursor-pointer"
              aria-label="Close chat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5 px-3.5 py-2.5 border-b border-[var(--border-subtle)] bg-[var(--surface-inset)]">
            {QUICK_PROMPTS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => sendMessage(chip)}
                className="rounded-full bg-[var(--surface-subtle)] border border-[var(--border-strong)] px-2.5 py-1 text-[10px] font-mono text-[var(--text-primary)] hover:bg-[var(--accent-primary)] hover:text-[var(--accent-contrast)] hover:border-[var(--accent-primary)] cursor-pointer"
              >
                {chip}
              </button>
            ))}
          </div>

          <div className="h-60 overflow-y-auto p-3.5 space-y-2.5 text-xs bg-[var(--surface-card)]">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 whitespace-pre-line leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)] font-medium'
                      : 'bg-[var(--surface-inset)] border border-[var(--border-subtle)] text-[var(--text-primary)]'
                  }`}
                >
                  {msg.role === 'bot' && (
                    <span className="inline-flex items-center gap-1 font-mono text-[9px] text-[var(--accent-primary)] uppercase tracking-wider mb-1 block font-semibold">
                      <Sparkles className="h-2.5 w-2.5" /> Assistant
                    </span>
                  )}
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 px-3 py-2.5 border-t border-[var(--border-subtle)] bg-[var(--surface-inset)]"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills..."
              className="flex-1 bg-transparent text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none px-1"
            />
            <button
              type="submit"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent-primary)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] cursor-pointer"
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
        style={{ boxShadow: 'var(--accent-glow)' }}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent-primary)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] hover:scale-110 active:scale-95 transition-transform duration-300 cursor-pointer animate-gentle-float"
      >
        {isOpen ? (
          <X className="relative h-6 w-6 stroke-[2.2]" />
        ) : (
          <Bot className="relative h-6 w-6 stroke-[2.2]" />
        )}
      </button>
    </div>
  );
}
