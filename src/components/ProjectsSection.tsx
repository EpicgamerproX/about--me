import { useState } from 'react';
import { PROJECTS, type Project } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { ProjectCaseStudy } from './ProjectCaseStudy';
import { Reveal, SectionHeader } from './Reveal';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const archiveProjects = PROJECTS.filter((p) => !p.featured);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative border-b border-[#333333] bg-[#080808] py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10">
        <div id="work-heading">
          <SectionHeader
            index="05"
            code="DEPLOYED_ARCHIVE"
            heading="BUILT. DEPLOYED. INDEPENDENTLY."
            eyebrow={`${PROJECTS.length} LIVE PRODUCTION BUILDS`}
          />
        </div>

        {/* Independent Ownership Statement */}
        <Reveal className="mb-14 border border-[#333333] bg-[#111111] p-6 sm:p-8 md:mb-18 lg:p-10">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#72FF00]">
                // OWNERSHIP MANIFESTO
              </p>
              <p className="display-tall text-[clamp(1.65rem,3.4vw,2.9rem)] leading-[1.08] text-[#F1F1F1]">
                &ldquo;NO TEAMS. NO BORROWED EXECUTION. JUST IDEAS TURNED INTO WORKING
                PRODUCTS.&rdquo;
              </p>
            </div>
            <div className="border-t border-[#333333] pt-4 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <p className="text-sm leading-relaxed text-[#929292]">
                Every project in this archive represents an independently executed build — from
                interface design and implementation to production deployment and final polishing.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Featured Editorial Showcase (01–03) */}
        <div className="mb-16 md:mb-20">
          <div className="mb-6 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-[#929292]">
            <span className="flex items-center gap-2 text-[#F1F1F1]">
              <span className="h-1.5 w-1.5 bg-[#72FF00]" aria-hidden="true" />
              FEATURED RELEASES [01—03]
            </span>
            <span>FULL-WIDTH PLATES</span>
          </div>

          <div className="space-y-8 md:space-y-10">
            {featuredProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                variant="featured"
                index={idx}
                onExplore={setSelectedProject}
              />
            ))}
          </div>
        </div>

        {/* Remaining Editorial Asymmetric Grid (04–09) */}
        <div>
          <div className="mb-6 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-[#929292]">
            <span className="flex items-center gap-2 text-[#F1F1F1]">
              <span className="h-1.5 w-1.5 bg-[#72FF00]" aria-hidden="true" />
              FULL ARCHIVE INDEX [04—09]
            </span>
            <span>SOLO BUILDS</span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {archiveProjects.map((project, idx) => (
              <div
                key={project.id}
                className={idx === 2 || idx === 5 ? 'md:translate-y-0 lg:mt-6' : ''}
              >
                <ProjectCard
                  project={project}
                  variant="archive"
                  index={idx}
                  onExplore={setSelectedProject}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Dedicated Project Case Study Overlay */}
      <ProjectCaseStudy
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(proj) => setSelectedProject(proj)}
        allProjects={PROJECTS}
      />
    </section>
  );
}
