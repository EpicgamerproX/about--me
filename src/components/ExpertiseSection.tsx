import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { EXPERTISE_DOMAINS } from '../data/portfolio';
import { SectionHeader } from './Reveal';

export function ExpertiseSection() {
  const [expandedIds, setExpandedIds] = useState<string[]>(['full-stack']);

  const toggleDomain = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="relative border-b border-[#333333] bg-[#111111] py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10">
        <div id="expertise-heading">
          <SectionHeader
            index="03"
            code="CAPABILITY_MATRIX"
            heading="SYSTEMS I BUILD."
            eyebrow="06 EXPANDABLE DOMAINS"
          />
        </div>

        <div className="border-t border-[#333333]">
          {EXPERTISE_DOMAINS.map((domain) => {
            const isOpen = expandedIds.includes(domain.id);
            const panelId = `expertise-panel-${domain.id}`;
            const triggerId = `expertise-trigger-${domain.id}`;

            return (
              <div
                key={domain.id}
                className={`group relative border-b border-[#333333] transition-colors ${
                  isOpen ? 'bg-[#080808]' : 'hover:bg-[#1A1A1A]/55'
                }`}
              >
                {/* Neon-green left indicator bar */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-y-0 left-0 w-[3px] transition-all duration-300 ${
                    isOpen ? 'bg-[#72FF00] opacity-100' : 'bg-[#72FF00] opacity-0 group-hover:opacity-60'
                  }`}
                />

                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleDomain(domain.id)}
                    className="grid w-full grid-cols-12 items-center gap-3 px-4 py-6 text-left sm:px-6 sm:py-7 md:gap-6"
                  >
                    <span className="col-span-2 font-mono text-xs uppercase tracking-[0.18em] text-[#72FF00] sm:col-span-2 md:col-span-1">
                      {domain.number}
                    </span>

                    <div className="col-span-8 md:col-span-5">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#929292]">
                        {domain.code}
                      </span>
                      <span className="display-tall mt-1 block text-2xl text-[#F1F1F1] transition-colors group-hover:text-[#72FF00] sm:text-3xl lg:text-4xl">
                        {domain.title}
                      </span>
                    </div>

                    <p className="hidden text-sm leading-relaxed text-[#929292] md:col-span-5 md:block">
                      {domain.summary}
                    </p>

                    <span
                      className={`col-span-2 flex justify-end md:col-span-1 ${
                        isOpen ? 'text-[#72FF00]' : 'text-[#929292] group-hover:text-[#F1F1F1]'
                      }`}
                    >
                      <span className="inline-flex h-9 w-9 items-center justify-center border border-[#333333] bg-[#111111] transition-colors group-hover:border-[#72FF00]">
                        {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 gap-8 border-t border-[#333333]/80 px-4 py-7 sm:px-6 md:grid-cols-12 md:gap-6 md:py-8">
                        <div className="md:col-span-1" />

                        <div className="space-y-4 md:col-span-5">
                          <p className="text-sm leading-relaxed text-[#F1F1F1]/90 md:hidden">
                            {domain.summary}
                          </p>
                          <p className="text-sm leading-relaxed text-[#929292] sm:text-[15px]">
                            {domain.details}
                          </p>
                          <div>
                            <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#72FF00]">
                              // ASSOCIATED STACK
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {domain.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className="border border-[#333333] bg-[#111111] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#F1F1F1]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="md:col-span-6">
                          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#72FF00]">
                            // FOCUS AREAS
                          </p>
                          <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            {domain.focusAreas.map((item, i) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 border border-[#333333] bg-[#111111] p-3 text-xs leading-relaxed text-[#F1F1F1]/90"
                              >
                                <span className="font-mono text-[10px] text-[#72FF00]">
                                  0{i + 1}
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
