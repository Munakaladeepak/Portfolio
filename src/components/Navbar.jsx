import { Cpu, Printer, Terminal } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'summary', code: '01', label: 'Summary' },
  { id: 'skills', code: '02', label: 'Stack' },
  { id: 'experience', code: '03', label: 'Experience' },
  { id: 'projects', code: '04', label: 'Projects' },
  { id: 'education', code: '05', label: 'Education' },
  { id: 'contact', code: '06', label: 'Contact' },
];

export default function Navbar({ onOpenTerminal }) {
  return (
    <header className="fixed top-4 inset-x-0 z-40 px-4 sm:px-6 no-print">
      <nav className="mx-auto max-w-6xl glass-panel rounded-2xl px-4 py-2.5 flex items-center justify-between gap-4">
        <a href="#summary" className="flex items-center gap-2.5 group">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 group-hover:border-cyan-300 transition-colors">
            <Cpu className="h-4 w-4" />
            <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          </div>
          <div className="leading-tight">
            <span className="font-display text-sm font-semibold tracking-wide text-white block">
              DEEPAK.AI
            </span>
            <span className="font-mono text-[10px] tracking-widest text-cyan-400/80 uppercase">
              SYS.ONLINE
            </span>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-cyan-300 hover:bg-white/5 transition-colors flex items-center gap-1.5"
            >
              <span className="font-mono text-[10px] text-cyan-400/70">{item.code}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            title="Print / Save PDF Resume"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-400/40 hover:text-cyan-200 transition-colors cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>PDF</span>
          </button>

          <button
            type="button"
            onClick={onOpenTerminal}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500/20 to-violet-500/20 border border-cyan-400/40 px-3.5 py-1.5 text-xs font-mono font-medium text-cyan-200 hover:from-cyan-500/30 hover:to-violet-500/30 hover:border-cyan-300 transition-all shadow-[0_0_20px_rgba(34,211,238,0.15)] cursor-pointer"
          >
            <Terminal className="h-3.5 w-3.5 text-cyan-300" />
            <span>AI_TERMINAL</span>
            <kbd className="hidden lg:inline-block rounded bg-slate-950/70 px-1.5 py-0.5 text-[10px] text-slate-400 border border-white/10">
              ⌘K
            </kbd>
          </button>
        </div>
      </nav>
    </header>
  );
}
