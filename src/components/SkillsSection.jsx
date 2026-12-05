import { useState } from 'react';
import {
  BrainCircuit,
  Code2,
  Database,
  Layout,
  Server,
  Users,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/resumeData';

const CATEGORY_ICONS = {
  'ai-ml': BrainCircuit,
  programming: Code2,
  data: Database,
  backend: Server,
  frontend: Layout,
  professional: Users,
};

const ACCENT_MAP = {
  cyan: 'border-cyan-400/30 text-cyan-300 bg-cyan-500/10',
  violet: 'border-violet-400/30 text-violet-300 bg-violet-500/10',
  emerald: 'border-emerald-400/30 text-emerald-300 bg-emerald-500/10',
  sky: 'border-sky-400/30 text-sky-300 bg-sky-500/10',
  fuchsia: 'border-fuchsia-400/30 text-fuchsia-300 bg-fuchsia-500/10',
  amber: 'border-amber-400/30 text-amber-300 bg-amber-500/10',
};

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selectedCategory);

  return (
    <section id="skills" className="relative py-20 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="reveal-section flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-cyan-400 uppercase mb-2">
              02 // Technical Capabilities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Neural Stack &amp; Engineering Matrix
            </h2>
          </div>

          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap gap-2 no-print">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-1.5 rounded-xl font-mono text-xs border transition-all cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-cyan-400/20 border-cyan-400 text-cyan-200 shadow-[0_0_16px_rgba(34,211,238,0.2)]'
                  : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
              }`}
            >
              All Domains
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-xl font-mono text-xs border transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-cyan-400/20 border-cyan-400 text-cyan-200 shadow-[0_0_16px_rgba(34,211,238,0.2)]'
                    : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleCategories.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id] || BrainCircuit;
            const badgeStyle = ACCENT_MAP[cat.accent] || ACCENT_MAP.cyan;

            return (
              <div
                key={cat.id}
                className="reveal-card glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border ${badgeStyle}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {cat.label}
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-slate-500">
                      {String(cat.skills.length).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg bg-slate-950/70 border border-white/8 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-400/40 hover:text-cyan-200 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
