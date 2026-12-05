import { ArrowLeft, Mail, Printer } from 'lucide-react';

const HOME_NAV_ITEMS = [
  { id: 'summary', label: 'Summary' },
  { id: 'skills', label: 'Stack' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
];

function BrandEmblem() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5 text-teal-300"
      aria-hidden="true"
    >
      <path
        d="M12 2.5L20.5 7.5V16.5L12 21.5L3.5 16.5V7.5L12 2.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M12 7L16.5 12L12 17L7.5 12L12 7Z"
        fill="currentColor"
        fillOpacity="0.28"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="1.6" fill="#818cf8" />
    </svg>
  );
}

export default function Navbar({ currentPage, onNavigatePage, onOpenContact }) {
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
      <nav className="mx-auto max-w-6xl glass-panel rounded-2xl px-4 py-2.5 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigatePage('home', 'summary')}
          className="flex items-center gap-2.5 group cursor-pointer text-left"
        >
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-teal-500/10 border border-teal-400/35 group-hover:border-teal-300 transition-colors">
            <BrandEmblem />
            <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-teal-400 shadow-[0_0_8px_#2dd4bf]" />
          </div>
          <div className="leading-tight">
            <span className="font-display text-sm font-semibold tracking-wide text-white block">
              DEEPAK.AI
            </span>
            <span className="font-mono text-[10px] tracking-widest text-teal-300/85 uppercase">
              {currentPage === 'projects' ? 'Projects Lab' : 'AI Engineer'}
            </span>
          </div>
        </button>

        <div className="hidden md:flex items-center gap-1">
          {currentPage === 'projects' ? (
            <button
              type="button"
              onClick={() => onNavigatePage('home', 'summary')}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-teal-200 hover:bg-white/5 transition-colors flex items-center gap-1.5 cursor-pointer"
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
                className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-teal-300 hover:bg-white/5 transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))
          )}

          <button
            type="button"
            onClick={() => onNavigatePage('projects')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              currentPage === 'projects'
                ? 'bg-teal-400/15 text-teal-200 border border-teal-400/35'
                : 'text-slate-300 hover:text-teal-300 hover:bg-white/5'
            }`}
          >
            Projects (6)
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            title="Print / Save PDF Resume"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-teal-400/40 hover:text-teal-200 transition-colors cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>PDF</span>
          </button>

          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-400/20 to-indigo-500/20 border border-teal-400/40 px-3.5 py-1.5 text-xs font-mono font-medium text-teal-200 hover:from-teal-400/30 hover:to-indigo-500/30 hover:border-teal-300 transition-all shadow-[0_0_20px_rgba(45,212,191,0.14)] cursor-pointer"
          >
            <Mail className="h-3.5 w-3.5 text-teal-300" />
            <span>Contact</span>
          </button>
        </div>
      </nav>
    </header>
  );
}
