import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  X,
} from 'lucide-react';
import type { Project } from '../data/projects';
import { ProjectPreview } from './ProjectPreview';

interface ProjectCaseStudyProps {
  project: Project | null;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
  allProjects: Project[];
}

export function ProjectCaseStudy({
  project,
  onClose,
  onSelectProject,
  allProjects,
}: ProjectCaseStudyProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    scrollRef.current?.scrollTo({ top: 0 });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const currentIndex = project ? allProjects.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIndex >= 0
      ? allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length]
      : null;
  const nextProject =
    currentIndex >= 0 ? allProjects[(currentIndex + 1) % allProjects.length] : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[130] flex items-end justify-center bg-[#080808]/90 backdrop-blur-sm md:items-center md:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-[94vh] w-full max-w-[1180px] flex-col border border-[#333333] bg-[#080808] md:h-[90vh]"
          >
            {/* Top Case Study Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-[#333333] bg-[#111111] px-4 py-3 sm:px-6">
              <div className="flex min-w-0 items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
                <span className="inline-block h-1.5 w-1.5 shrink-0 bg-[#72FF00]" aria-hidden="true" />
                <span className="text-[#72FF00]">CASE_STUDY // {project.id}</span>
                <span className="hidden truncate text-[#929292] sm:inline">
                  {project.category}
                </span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex items-center gap-2 border border-[#333333] bg-[#080808] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F1F1F1] transition-colors hover:border-[#72FF00] hover:text-[#72FF00]"
              >
                <span>CLOSE</span>
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-6 sm:px-8 sm:py-8">
              {/* Header */}
              <div className="mb-8 flex flex-col justify-between gap-6 border-b border-[#333333] pb-6 md:flex-row md:items-end">
                <div>
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#929292]">
                    {project.ownership}
                  </p>
                  <h2
                    id="case-study-title"
                    className="display-tall text-[clamp(2.4rem,6vw,5rem)] text-[#F1F1F1]"
                  >
                    {project.title}
                  </h2>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#72FF00] bg-[#72FF00] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#080808] transition-colors hover:border-[#F1F1F1] hover:bg-[#F1F1F1]"
                  >
                    <span>VISIT LIVE</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-[#333333] bg-[#111111] px-4 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#F1F1F1] transition-colors hover:border-[#72FF00] hover:text-[#72FF00]"
                    >
                      <Code2 className="h-4 w-4" />
                      <span>SOURCE CODE</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 border border-[#333333] bg-[#111111] px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#929292]">
                      <Code2 className="h-3.5 w-3.5" />
                      <span>REPO // UNLINKED</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Interactive Preview Plate */}
              <div className="mb-10">
                <ProjectPreview
                  project={project}
                  priority
                  allowInteractiveToggle
                  aspectClass="aspect-[16/10]"
                />
              </div>

              {/* Structured Case Study Content */}
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="space-y-8 lg:col-span-7">
                  <div>
                    <h3 className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#72FF00]">
                      01 // OVERVIEW
                    </h3>
                    <p className="text-base leading-relaxed text-[#F1F1F1]/95">
                      {project.overview}
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#72FF00]">
                      02 // OBJECTIVE
                    </h3>
                    <p className="text-sm leading-relaxed text-[#929292] sm:text-base">
                      {project.objective}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="border border-[#333333] bg-[#111111] p-4">
                      <h3 className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#72FF00]">
                        03 // DESIGN APPROACH
                      </h3>
                      <p className="text-sm leading-relaxed text-[#929292]">
                        {project.designApproach}
                      </p>
                    </div>
                    <div className="border border-[#333333] bg-[#111111] p-4">
                      <h3 className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#72FF00]">
                        04 // DEVELOPMENT APPROACH
                      </h3>
                      <p className="text-sm leading-relaxed text-[#929292]">
                        {project.developmentApproach}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Column: Verified Features & Tech */}
                <div className="space-y-6 lg:col-span-5">
                  <div className="border border-[#333333] bg-[#111111] p-5">
                    <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#72FF00]">
                      05 // VERIFIED FEATURES
                    </h3>
                    <ul className="space-y-3">
                      {project.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm leading-snug text-[#F1F1F1]/90"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#72FF00]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border border-[#333333] bg-[#111111] p-5">
                    <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#72FF00]">
                      06 // TECHNOLOGIES &amp; ATTRIBUTES
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#333333] bg-[#080808] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#F1F1F1]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <dl className="grid grid-cols-2 gap-px border border-[#333333] bg-[#333333] font-mono text-[10px] uppercase tracking-[0.16em]">
                    <div className="bg-[#111111] p-3">
                      <dt className="text-[#929292]">STATUS</dt>
                      <dd className="mt-1 text-[#72FF00]">◆ {project.status}</dd>
                    </div>
                    <div className="bg-[#111111] p-3">
                      <dt className="text-[#929292]">EXECUTION</dt>
                      <dd className="mt-1 text-[#F1F1F1]">INDEPENDENT</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>

            {/* Footer Prev/Next Navigation */}
            <div className="grid grid-cols-2 border-t border-[#333333] bg-[#111111]">
              {prevProject && (
                <button
                  type="button"
                  onClick={() => onSelectProject(prevProject)}
                  className="flex items-center gap-3 border-r border-[#333333] px-4 py-4 text-left transition-colors hover:bg-[#1A1A1A] sm:px-6"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0 text-[#72FF00]" />
                  <div className="min-w-0">
                    <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-[#929292]">
                      PREV // {prevProject.id}
                    </span>
                    <span className="block truncate font-mono text-xs text-[#F1F1F1]">
                      {prevProject.title}
                    </span>
                  </div>
                </button>
              )}
              {nextProject && (
                <button
                  type="button"
                  onClick={() => onSelectProject(nextProject)}
                  className="flex items-center justify-end gap-3 px-4 py-4 text-right transition-colors hover:bg-[#1A1A1A] sm:px-6"
                >
                  <div className="min-w-0">
                    <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-[#929292]">
                      NEXT // {nextProject.id}
                    </span>
                    <span className="block truncate font-mono text-xs text-[#F1F1F1]">
                      {nextProject.title}
                    </span>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#72FF00]" />
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
