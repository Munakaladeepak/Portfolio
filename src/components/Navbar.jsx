import { ArrowLeft, Mail, Printer, Terminal } from 'lucide-react';

const HOME_NAV_ITEMS = [
  { id: 'summary', label: 'Summary' },
  { id: 'skills', label: 'Stack' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
];

export default function Navbar({
  currentPage,
  onNavigatePage,
  onOpenContact,
  scrollProgress = 0,
  devMode,
  onToggleDevMode,
}) {
  const handleHomeSectionClick = (sectionId) => {
    if (currentPage !== 'home') {
      onNavigatePage('home', sectionId);
    } else {
      const el = document.getElementById(sectionId);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-4 inset-x-0 z-40 px-4 sm:px-6 no-print">
      <nav className="relative mx-auto max-w-6xl rounded-2xl themed-nav px-4 py-2.5 flex items-center justify-between gap-3 overflow-hidden">
        {/* Reading Progress Line */}
        <div
          className="absolute bottom-0 left-0 h-[2px] bg-[var(--accent-primary)] transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />

        {/* Brand */}
        <button
          type="button"
          onClick={() => onNavigatePage('home', 'summary')}
          className="flex items-center gap-3 group cursor-pointer text-left shrink-0"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-primary)] text-[var(--accent-contrast)] font-display text-xs font-bold tracking-wider shadow-sm">
            MD
          </div>
          <div className="leading-tight hidden sm:block">
            <span className="font-display text-sm font-bold tracking-tight text-[var(--text-primary)] block">
              Munakala Deepak
            </span>
            <span className="font-mono text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
              {devMode ? 'DEV_MODE // AI' : currentPage === 'projects' ? 'Projects Archive' : 'AI & Python Backend'}
            </span>
          </div>
        </button>

        {/* Nav Links */}
        <div className="hidden lg:flex items-center gap-1">
          {currentPage === 'projects' ? (
            <button
              type="button"
              onClick={() => onNavigatePage('home', 'summary')}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-[var(--accent-primary)] hover:bg-[var(--accent-soft)] transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Portfolio</span>
            </button>
          ) : (
            HOME_NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleHomeSectionClick(item.id)}
                className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-[var(--text-muted)] hover:text-[var(--accent-primary)] hover:bg-[var(--accent-soft)] cursor-pointer"
              >
                {item.label}
              </button>
            ))
          )}

          <button
            type="button"
            onClick={() => onNavigatePage('projects')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
              currentPage === 'projects'
                ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold'
                : 'text-[var(--text-muted)] hover:text-[var(--accent-primary)] hover:bg-[var(--accent-soft)]'
            }`}
          >
            Projects (6)
          </button>
        </div>

        {/* Right Controls: DevMode Toggle, PDF, Contact */}
        <div className="flex items-center gap-2 shrink-0">
          {/* DevMode Smooth Toggle Button */}
          <button
            type="button"
            onClick={onToggleDevMode}
            role="switch"
            aria-checked={devMode}
            title="Toggle DevMode"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-inset)] px-3 py-1.5 text-xs font-mono font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
          >
            <Terminal className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
            <span>DevMode</span>
            <span
              className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors duration-500 ${
                devMode ? 'bg-[var(--accent-primary)]' : 'bg-[var(--border-strong)]'
              }`}
            >
              <span
                className={`inline-block h-3 w-3 rounded-full bg-[var(--accent-contrast)] shadow-sm transform transition-transform duration-500 ${
                  devMode ? 'translate-x-3.5' : 'translate-x-0.5'
                }`}
              />
            </span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            title="Print / Save PDF Resume"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-inset)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>PDF</span>
          </button>

          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-3.5 py-1.5 text-xs font-medium text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] shadow-sm cursor-pointer"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Contact</span>
          </button>
        </div>
      </nav>
    </header>
  );
}
