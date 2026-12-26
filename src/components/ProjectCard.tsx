import { motion } from 'framer-motion';
import { ArrowUpRight, Layers } from 'lucide-react';
import type { Project } from '../data/projects';
import { ProjectPreview } from './ProjectPreview';

interface ProjectCardProps {
  project: Project;
  variant: 'featured' | 'archive';
  onExplore: (project: Project) => void;
  index?: number;
}

export function ProjectCard({ project, variant, onExplore, index = 0 }: ProjectCardProps) {
  const isFeatured = variant === 'featured';

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay: isFeatured ? 0 : (index % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative border border-[#333333] bg-[#111111] transition-colors duration-300 hover:border-[#72FF00] ${
        isFeatured ? 'p-4 sm:p-6 lg:p-8' : 'flex h-full flex-col p-4 sm:p-5'
      }`}
    >
      {/* Active corner bracket indicator */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px -left-px h-3.5 w-3.5 border-t-2 border-l-2 border-[#72FF00] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-px -bottom-px h-3.5 w-3.5 border-r-2 border-b-2 border-[#72FF00] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {isFeatured ? (
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Preview Plate */}
          <div className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
            <ProjectPreview project={project} priority={index === 0} />
          </div>

          {/* Editorial Content */}
          <div className={`flex flex-col justify-between gap-5 lg:col-span-5 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
            <div>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.2em]">
                <span className="text-[#72FF00]">
                  PRJ_{project.id} // {project.category}
                </span>
                <span className="border border-[#333333] bg-[#080808] px-2 py-0.5 text-[#F1F1F1]">
                  ◆ {project.status}
                </span>
              </div>

              <h3 className="display-tall text-[clamp(2.2rem,4.4vw,4rem)] text-[#F1F1F1] transition-colors group-hover:text-[#72FF00]">
                {project.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-[#929292] sm:text-base">
                {project.shortDescription}
              </p>

              {/* Solo attribution */}
              <p className="mt-4 border-l-2 border-[#72FF00] pl-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F1F1F1]/90">
                {project.ownership}
              </p>

              {/* Tech labels */}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[#333333] bg-[#080808] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#929292]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onExplore(project)}
                className="inline-flex items-center gap-2 border border-[#72FF00] bg-[#72FF00] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#080808] transition-colors hover:border-[#F1F1F1] hover:bg-[#F1F1F1]"
              >
                <Layers className="h-3.5 w-3.5" />
                <span>EXPLORE PROJECT</span>
              </button>

              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#333333] bg-[#080808] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F1F1F1] transition-colors hover:border-[#72FF00] hover:text-[#72FF00]"
              >
                <span>VISIT LIVE</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Archive Card Header */}
          <div className="mb-3 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
            <span className="text-[#72FF00]">
              PRJ_{project.id} // {project.category}
            </span>
            <span className="text-[#929292]">◆ {project.status}</span>
          </div>

          <ProjectPreview project={project} />

          <div className="mt-5 flex flex-1 flex-col justify-between gap-4">
            <div>
              <h3 className="display-tall text-2xl text-[#F1F1F1] transition-colors group-hover:text-[#72FF00] sm:text-3xl">
                {project.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#929292]">
                {project.shortDescription}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="border border-[#333333] bg-[#080808] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#929292]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-3 border-t border-[#333333] pt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#929292]">
                SOLO BUILD // <span className="text-[#F1F1F1]">ACHYUT R M</span>
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onExplore(project)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 border border-[#72FF00] bg-[#72FF00] px-3 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#080808] transition-colors hover:border-[#F1F1F1] hover:bg-[#F1F1F1]"
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>EXPLORE</span>
                </button>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 border border-[#333333] bg-[#080808] px-3 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F1F1F1] transition-colors hover:border-[#72FF00] hover:text-[#72FF00]"
                >
                  <span>VISIT LIVE</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </motion.article>
  );
}
