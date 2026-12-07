import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers, Sparkles, X } from 'lucide-react';
import { MOCK_PROJECTS, PROJECTS } from '../data/resumeData';
import Tilt3DCard from './Tilt3DCard';

export default function ProjectsSection({
  isFullPage = false,
  onOpenAllProjects,
  onBackHome,
}) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filterMode, setFilterMode] = useState('all');

  const allSixProjects = [...PROJECTS, ...MOCK_PROJECTS];
  const displayedProjects = isFullPage
    ? filterMode === 'live'
      ? PROJECTS
      : filterMode === 'mock'
        ? MOCK_PROJECTS
        : allSixProjects
    : PROJECTS;

  return (
    <section
      id="projects"
      className={`relative px-4 sm:px-6 ${isFullPage ? 'pt-32 pb-24 min-h-screen' : 'py-20'}`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="reveal-section mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            {isFullPage && (
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent-primary)] hover:opacity-80 mb-4 cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Main Portfolio</span>
              </button>
            )}
            <p className="font-mono text-xs tracking-[0.18em] text-[var(--accent-primary)] uppercase mb-2">
              Selected Work {isFullPage ? '· 06 Total' : '· Featured 03'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
              {isFullPage ? 'All AI & Backend Projects' : 'Featured AI & Backend Projects'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 no-print">
            {isFullPage ? (
              <div className="flex items-center gap-2">
                {[
                  { id: 'all', label: 'All (6)' },
                  { id: 'live', label: 'Deployed (3)' },
                  { id: 'mock', label: 'Upcoming (3)' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilterMode(tab.id)}
                    className={`px-3.5 py-1.5 rounded-xl font-mono text-xs border cursor-pointer ${
                      filterMode === tab.id
                        ? 'bg-[var(--accent-primary)] border-[var(--accent-primary)] text-[var(--accent-contrast)]'
                        : 'themed-card text-[var(--text-muted)] hover:text-[var(--accent-primary)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            ) : (
              <button
                type="button"
                onClick={onOpenAllProjects}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-strong)] px-4 py-2 text-xs font-mono font-medium text-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-[var(--accent-contrast)] hover:border-[var(--accent-primary)] cursor-pointer"
              >
                <span>View All 6 Projects</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedProjects.map((project) => (
            <div key={project.id} className="reveal-card h-full">
              <Tilt3DCard
                onClick={() => setSelectedProject(project)}
                className={`h-full group themed-card themed-card-hover rounded-3xl p-6 flex flex-col justify-between cursor-pointer ${
                  project.isMock ? 'border-dashed border-[var(--border-strong)]' : ''
                }`}
              >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`font-mono text-xs rounded-lg px-2.5 py-1 border ${
                      project.isMock
                        ? 'text-[var(--text-muted)] bg-[var(--surface-subtle)] border-[var(--border-strong)]'
                        : 'text-[var(--accent-primary)] bg-[var(--accent-soft)] border-[var(--border-strong)] font-medium'
                    }`}
                  >
                    {project.code}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {project.category}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] mb-3">
                  {project.title}
                </h3>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-5">
                  {project.summary}
                </p>

                <ul className="space-y-2 mb-6">
                  {project.bullets.map((b) => (
                    <li
                      key={b}
                      className="text-xs text-[var(--text-muted)] leading-relaxed flex items-start gap-2"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[var(--accent-primary)] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[var(--border-subtle)] space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-[var(--surface-inset)] border border-[var(--border-subtle)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs font-mono font-medium text-[var(--accent-primary)]">
                  <span className="inline-flex items-center gap-1.5">
                    <Layers className="h-3.5 w-3.5" />
                    {project.isMock ? 'Preview Concept' : 'Inspect Architecture'}
                  </span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </Tilt3DCard>
            </div>
          ))}
        </div>
      </div>

      {/* Architecture Deep-Dive Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm p-4 no-print"
          style={{ backgroundColor: 'var(--modal-backdrop)' }}
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="themed-card rounded-3xl max-w-2xl w-full p-6 sm:p-8 border border-[var(--border-strong)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <span className="font-mono text-xs text-[var(--accent-primary)] uppercase tracking-widest font-medium">
                  {selectedProject.code} // {selectedProject.category}
                </span>
                <h3 className="font-display text-2xl font-bold text-[var(--text-primary)] mt-1">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-xl p-2 bg-[var(--surface-inset)] border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--accent-primary)] hover:border-[var(--border-strong)] cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
              {selectedProject.summary}
            </p>

            <div className="mb-6">
              <p className="font-mono text-xs text-[var(--text-muted)] uppercase tracking-wider mb-3">
                System Pipeline Architecture
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedProject.pipeline.map((node) => (
                  <div
                    key={node.step}
                    className="rounded-2xl bg-[var(--surface-inset)] border border-[var(--border-subtle)] p-4"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-xs font-bold text-[var(--accent-primary)]">
                        {node.step}
                      </span>
                      <span className="font-display text-sm font-bold text-[var(--text-primary)]">
                        {node.name}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                      {node.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-4 border-t border-[var(--border-subtle)]">
              {selectedProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg bg-[var(--surface-subtle)] border border-[var(--border-strong)] px-3 py-1 font-mono text-xs text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
