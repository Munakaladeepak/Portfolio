import { ArrowLeft, Cpu, Mail, Printer } from 'lucide-react';

const HOME_NAV_ITEMS = [
  { id: 'summary', code: '01', label: 'Summary' },
  { id: 'skills', code: '02', label: 'Stack' },
  { id: 'experience', code: '03', label: 'Experience' },
  { id: 'education', code: '05', label: 'Education' },
];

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
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/15 border border-amber-400/35 text-amber-300 group-hover:border-amber-300 transition-colors">
            <Cpu className="h-4 w-4" />
            <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-teal-400 shadow-[0_0_8px_#2dd4bf]" />
          </div>
          <div className="leading-tight">
            <span className="font-display text-sm font-semibold tracking-wide text-white block">
              DEEPAK.AI
            </span>
            <span className="font-mono text-[10px] tracking-widest text-amber-400/85 uppercase">
              {currentPage === 'projects' ? 'LAB // PROJECTS' : 'SYS.ONLINE'}
            </span>
          </div>
        </button>

        <div className="hidden md:flex items-center gap-1">
          {currentPage === 'projects' ? (
            <button
              type="button"
              onClick={() => onNavigatePage('home', 'summary')}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-amber-200 hover:bg-white/5 transition-colors flex items-center gap-1.5 cursor-pointer"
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
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-stone-300 hover:text-amber-300 hover:bg-white/5 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <span className="font-mono text-[10px] text-amber-400/75">{item.code}</span>
                <span>{item.label}</span>
              </button>
            ))
          )}

          <button
            type="button"
            onClick={() => onNavigatePage('projects')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer ${
              currentPage === 'projects'
                ? 'bg-amber-400/15 text-amber-200 border border-amber-400/35'
                : 'text-stone-300 hover:text-amber-300 hover:bg-white/5'
            }`}
          >
            <span className="font-mono text-[10px] text-rose-400/85">04</span>
            <span>Projects (6)</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            title="Print / Save PDF Resume"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-stone-200 hover:border-amber-400/40 hover:text-amber-200 transition-colors cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>PDF</span>
          </button>

          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400/20 to-rose-500/20 border border-amber-400/45 px-3.5 py-1.5 text-xs font-mono font-medium text-amber-200 hover:from-amber-400/30 hover:to-rose-500/30 hover:border-amber-300 transition-all shadow-[0_0_20px_rgba(251,191,36,0.16)] cursor-pointer"
          >
            <Mail className="h-3.5 w-3.5 text-amber-300" />
            <span>Contact</span>
          </button>
        </div>
      </nav>
    </header>
  );
}
