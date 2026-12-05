import { useEffect, useRef, useState } from 'react';
import { Send, Sparkles, Terminal, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  TERMINAL_PRESETS,
} from '../data/resumeData';

function resolveQuery(rawInput) {
  const q = rawInput.trim().toLowerCase();

  const exactPreset = TERMINAL_PRESETS.find((p) => p.cmd === q);
  if (exactPreset) {
    return { source: exactPreset.source, text: exactPreset.response };
  }

  if (q.includes('skill') || q.includes('stack') || q.includes('python') || q.includes('rag') || q.includes('langchain')) {
    return {
      source: 'resume.md :: Technical Skills',
      text: SKILL_CATEGORIES.map((c) => `${c.label}: ${c.skills.join(', ')}`).join('\n'),
    };
  }

  if (q.includes('project') || q.includes('financegpt') || q.includes('bankruptcy') || q.includes('interview') || q.includes('vapi')) {
    return {
      source: 'resume.md :: Projects',
      text: PROJECTS.map((p) => `• ${p.title} [${p.stack.join(', ')}]\n  ${p.summary}`).join('\n\n'),
    };
  }

  if (q.includes('exp') || q.includes('intern') || q.includes('codetantra') || q.includes('lead')) {
    const exp = EXPERIENCE[0];
    return {
      source: 'resume.md :: Experience',
      text: `${exp.role} at ${exp.company} (${exp.mode}, ${exp.duration}):\n- ${exp.highlights.join('\n- ')}`,
    };
  }

  if (q.includes('edu') || q.includes('cgpa') || q.includes('college') || q.includes('btech') || q.includes('diploma')) {
    return {
      source: 'resume.md :: Education & Certifications',
      text:
        EDUCATION.map((e) => `• ${e.degree} — ${e.institution} (${e.period}) | ${e.detail}`).join('\n') +
        `\nCertifications: ${CERTIFICATIONS.map((c) => c.name).join(', ')}`,
    };
  }

  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('github') || q.includes('linkedin')) {
    return {
      source: 'resume.md :: Contact',
      text: `Email: ${PROFILE.contact.email}\nPhone: ${PROFILE.contact.phone}\nGitHub: ${PROFILE.contact.githubLabel}\nLinkedIn: ${PROFILE.contact.linkedinLabel}\nPortfolio: ${PROFILE.contact.portfolioLabel}`,
    };
  }

  if (q === 'help' || q === '?') {
    return {
      source: 'system :: commands',
      text: 'Try commands: whoami, skills --ai, projects --all, experience, education, contact — or ask any natural question about Munakala Deepak.',
    };
  }

  return {
    source: 'resume.md :: Professional Summary',
    text: `${PROFILE.summary}\n\nTip: Try asking about "skills", "projects", "experience", "education", or "contact".`,
  };
}

export default function AITerminalModal({ isOpen, onClose }) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    {
      role: 'system',
      source: 'RAG_ENGINE // READY',
      text: 'Welcome to Munakala Deepak’s interactive AI Resume Terminal. Click a quick command below or ask a question grounded in resume.md.',
    },
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history, isOpen]);

  if (!isOpen) return null;

  const submitCommand = (cmdText) => {
    const query = cmdText.trim();
    if (!query) return;
    const result = resolveQuery(query);
    setHistory((prev) => [
      ...prev,
      { role: 'user', text: query },
      { role: 'assistant', source: result.source, text: result.text },
    ]);
    setInput('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 no-print"
      onClick={onClose}
    >
      <div
        className="glass-panel rounded-3xl max-w-2xl w-full overflow-hidden border border-cyan-400/40 shadow-[0_0_70px_rgba(34,211,238,0.2)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-slate-950/90 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <Terminal className="h-4 w-4 text-cyan-400" />
            <span className="font-mono text-xs font-semibold text-white">
              DEEPAK_AI_TWIN // RAG_RESUME_CLI
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close terminal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Preset Command Pills */}
        <div className="flex flex-wrap gap-2 px-5 py-3 bg-slate-900/60 border-b border-white/10">
          {TERMINAL_PRESETS.map((preset) => (
            <button
              key={preset.cmd}
              type="button"
              onClick={() => submitCommand(preset.cmd)}
              className="rounded-lg bg-cyan-500/10 border border-cyan-400/30 px-2.5 py-1 font-mono text-[11px] text-cyan-200 hover:bg-cyan-500/20 transition-colors cursor-pointer"
            >
              $ {preset.cmd}
            </button>
          ))}
        </div>

        {/* Output Log */}
        <div className="h-72 overflow-y-auto p-5 space-y-4 font-mono text-xs bg-slate-950/60">
          {history.map((entry, idx) => (
            <div key={idx} className="space-y-1">
              {entry.role === 'user' ? (
                <div className="text-cyan-300">
                  <span className="text-violet-400">recruiter@ai-lab:~$</span> {entry.text}
                </div>
              ) : (
                <div className="rounded-xl bg-slate-900/80 border border-white/10 p-3.5 text-slate-200 whitespace-pre-line leading-relaxed">
                  <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 mb-1.5">
                    <Sparkles className="h-3 w-3" />
                    <span>SOURCE: {entry.source}</span>
                  </div>
                  {entry.text}
                </div>
              )}
            </div>
          ))}
          <div ref={endRef} />
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submitCommand(input);
          }}
          className="flex items-center gap-2 px-4 py-3 bg-slate-950/90 border-t border-white/10"
        >
          <span className="font-mono text-xs text-cyan-400">&gt;</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about FinanceGPT, LangChain, CGPA, CodeTantra..."
            className="flex-1 bg-transparent text-xs font-mono text-white placeholder:text-slate-500 focus:outline-none"
            autoFocus
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-500/20 border border-cyan-400/40 px-3 py-1.5 text-xs font-mono text-cyan-200 hover:bg-cyan-500/30 transition-colors cursor-pointer"
          >
            <span>Run</span>
            <Send className="h-3 w-3" />
          </button>
        </form>
      </div>
    </div>
  );
}
