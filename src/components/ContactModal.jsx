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
      className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm p-4 no-print"
      style={{ backgroundColor: 'var(--modal-backdrop)' }}
      onClick={onClose}
    >
      <div
        className="themed-card rounded-3xl max-w-xl w-full p-6 sm:p-8 border border-[var(--border-strong)] shadow-2xl relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <p className="font-mono text-xs text-[var(--accent-primary)] uppercase tracking-widest font-medium">
              Direct Connection
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mt-1">
              Get in Touch
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-1">
              {PROFILE.availability}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 bg-[var(--surface-inset)] border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--accent-primary)] hover:border-[var(--border-strong)] cursor-pointer"
            aria-label="Close contact popup"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
          <button
            type="button"
            onClick={() => copyValue('email', PROFILE.contact.email)}
            className="text-left rounded-2xl bg-[var(--surface-inset)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] p-4 cursor-pointer group"
          >
            <div className="flex items-center justify-between text-[var(--accent-primary)] mb-2">
              <Mail className="h-4 w-4" />
              {copiedField === 'email' ? (
                <Check className="h-4 w-4 text-[var(--accent-primary)]" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)]" />
              )}
            </div>
            <p className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
              Email (Click to copy)
            </p>
            <p className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] truncate mt-0.5">
              {PROFILE.contact.email}
            </p>
          </button>

          <button
            type="button"
            onClick={() => copyValue('phone', PROFILE.contact.phone)}
            className="text-left rounded-2xl bg-[var(--surface-inset)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] p-4 cursor-pointer group"
          >
            <div className="flex items-center justify-between text-[var(--accent-primary)] mb-2">
              <Phone className="h-4 w-4" />
              {copiedField === 'phone' ? (
                <Check className="h-4 w-4 text-[var(--accent-primary)]" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)]" />
              )}
            </div>
            <p className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
              Phone (Click to copy)
            </p>
            <p className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] mt-0.5">
              {PROFILE.contact.phone}
            </p>
          </button>

          <a
            href={PROFILE.contact.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl bg-[var(--surface-inset)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] p-4 group"
          >
            <div className="flex items-center justify-between text-[var(--accent-primary)] mb-2">
              <GithubIcon className="h-4 w-4" />
              <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)]" />
            </div>
            <p className="font-mono text-[10px] uppercase text-[var(--text-muted)]">GitHub</p>
            <p className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] truncate mt-0.5">
              {PROFILE.contact.githubLabel}
            </p>
          </a>

          <a
            href={PROFILE.contact.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl bg-[var(--surface-inset)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] p-4 group"
          >
            <div className="flex items-center justify-between text-[var(--accent-primary)] mb-2">
              <LinkedinIcon className="h-4 w-4" />
              <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)]" />
            </div>
            <p className="font-mono text-[10px] uppercase text-[var(--text-muted)]">LinkedIn</p>
            <p className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] truncate mt-0.5">
              {PROFILE.contact.linkedinLabel}
            </p>
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--border-subtle)]">
          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            Response time: &lt; 24 hrs
          </span>
          <a
            href={`mailto:${PROFILE.contact.email}?subject=Opportunity%20for%20Munakala%20Deepak`}
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)]"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Send Direct Email</span>
          </a>
        </div>
      </div>
    </div>
  );
}
