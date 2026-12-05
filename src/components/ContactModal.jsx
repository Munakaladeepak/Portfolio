import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail, Phone, Send, X } from 'lucide-react';
import { PROFILE } from '../data/resumeData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

export default function ContactModal({ isOpen, onClose }) {
  const [copiedField, setCopiedField] = useState(null);

  if (!isOpen) return null;

  const copyValue = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 no-print"
      onClick={onClose}
    >
      <div
        className="glass-panel rounded-3xl max-w-xl w-full p-6 sm:p-8 border border-amber-400/40 shadow-[0_0_70px_rgba(251,191,36,0.18)] relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-rose-500/15 blur-[80px]" />

        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <p className="font-mono text-xs text-amber-400 uppercase tracking-widest">
              Direct Connection
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
              Get in Touch
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 mt-1">
              Open to AI &amp; Analytics, ML, and LLM/RAG roles ({PROFILE.availability}).
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 bg-white/5 border border-white/10 text-stone-300 hover:text-white hover:border-amber-400/45 transition-colors cursor-pointer"
            aria-label="Close contact popup"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
          {/* Email */}
          <button
            type="button"
            onClick={() => copyValue('email', PROFILE.contact.email)}
            className="text-left rounded-2xl bg-black/45 border border-white/10 hover:border-amber-400/50 p-4 transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between text-amber-400 mb-2">
              <Mail className="h-4 w-4" />
              {copiedField === 'email' ? (
                <Check className="h-4 w-4 text-teal-400" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-stone-500 group-hover:text-amber-300" />
              )}
            </div>
            <p className="font-mono text-[10px] uppercase text-stone-400">
              Email (Click to copy)
            </p>
            <p className="text-xs sm:text-sm font-medium text-white truncate mt-0.5">
              {PROFILE.contact.email}
            </p>
          </button>

          {/* Phone */}
          <button
            type="button"
            onClick={() => copyValue('phone', PROFILE.contact.phone)}
            className="text-left rounded-2xl bg-black/45 border border-white/10 hover:border-amber-400/50 p-4 transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between text-rose-400 mb-2">
              <Phone className="h-4 w-4" />
              {copiedField === 'phone' ? (
                <Check className="h-4 w-4 text-teal-400" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-stone-500 group-hover:text-rose-300" />
              )}
            </div>
            <p className="font-mono text-[10px] uppercase text-stone-400">
              Phone (Click to copy)
            </p>
            <p className="text-xs sm:text-sm font-medium text-white mt-0.5">
              {PROFILE.contact.phone}
            </p>
          </button>

          {/* GitHub */}
          <a
            href={PROFILE.contact.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl bg-black/45 border border-white/10 hover:border-amber-400/50 p-4 transition-all group"
          >
            <div className="flex items-center justify-between text-teal-400 mb-2">
              <GithubIcon className="h-4 w-4" />
              <ExternalLink className="h-3.5 w-3.5 text-stone-500 group-hover:text-amber-300" />
            </div>
            <p className="font-mono text-[10px] uppercase text-stone-400">GitHub</p>
            <p className="text-xs sm:text-sm font-medium text-white truncate mt-0.5">
              {PROFILE.contact.githubLabel}
            </p>
          </a>

          {/* LinkedIn */}
          <a
            href={PROFILE.contact.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl bg-black/45 border border-white/10 hover:border-amber-400/50 p-4 transition-all group"
          >
            <div className="flex items-center justify-between text-amber-300 mb-2">
              <LinkedinIcon className="h-4 w-4" />
              <ExternalLink className="h-3.5 w-3.5 text-stone-500 group-hover:text-amber-300" />
            </div>
            <p className="font-mono text-[10px] uppercase text-stone-400">LinkedIn</p>
            <p className="text-xs sm:text-sm font-medium text-white truncate mt-0.5">
              {PROFILE.contact.linkedinLabel}
            </p>
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
          <span className="font-mono text-[11px] text-stone-400">
            Response time: &lt; 24 hrs
          </span>
          <a
            href={`mailto:${PROFILE.contact.email}?subject=Opportunity%20for%20Munakala%20Deepak`}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-rose-400 px-4 py-2.5 text-xs font-semibold text-stone-950 hover:brightness-110 transition-all"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Send Direct Email</span>
          </a>
        </div>
      </div>
    </div>
  );
}
