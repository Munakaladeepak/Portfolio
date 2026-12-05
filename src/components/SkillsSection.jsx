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
            <p className="font-mono text-xs tracking-[0.18em] text-[var(--accent-primary)] uppercase mb-2">
              Technical Capabilities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
              Engineering Stack &amp; Skills
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 no-print">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-1.5 rounded-xl font-mono text-xs border cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[var(--accent-primary)] border-[var(--accent-primary)] text-[var(--accent-contrast)] shadow-sm'
                  : 'themed-card text-[var(--text-muted)] hover:text-[var(--accent-primary)] hover:border-[var(--border-strong)]'
              }`}
            >
              All Domains
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-xl font-mono text-xs border cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[var(--accent-primary)] border-[var(--accent-primary)] text-[var(--accent-contrast)] shadow-sm'
                    : 'themed-card text-[var(--text-muted)] hover:text-[var(--accent-primary)] hover:border-[var(--border-strong)]'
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

            return (
              <div
                key={cat.id}
                className="reveal-card themed-card themed-card-hover rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--surface-subtle)] text-[var(--accent-primary)]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                        {cat.label}
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {String(cat.skills.length).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg bg-[var(--surface-inset)] border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:text-[var(--accent-primary)]"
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
