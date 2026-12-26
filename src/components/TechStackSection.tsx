import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Code2,
  Cpu,
  Database,
  Globe,
  Palette,
  Rocket,
  Sparkles,
  Terminal,
} from 'lucide-react';
import {
  TECH_CATEGORIES,
  TECH_STACK,
  type TechCategory,
  type TechItem,
} from '../data/portfolio';
import { SectionHeader } from './Reveal';

const CATEGORY_ICON: Record<Exclude<TechCategory, 'ALL'>, typeof Code2> = {
  'Programming Languages': Code2,
  'Web Development': Globe,
  'Databases & Cloud': Database,
  'Artificial Intelligence & Data': Sparkles,
  'Automation & Systems': Terminal,
  Hardware: Cpu,
  'Design & Media': Palette,
  'Development & Deployment': Rocket,
};

export function TechStackSection() {
  const [selectedCategory, setSelectedCategory] = useState<TechCategory>('ALL');
  const [activeTool, setActiveTool] = useState<TechItem>(TECH_STACK[2]); // Python default readout

  const filteredTools =
    selectedCategory === 'ALL'
      ? TECH_STACK
      : TECH_STACK.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="industrial-grid relative border-b border-[#333333] bg-[#080808] py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10">
        <div id="stack-heading">
          <SectionHeader
            index="04"
            code="TECHNOLOGY_INVENTORY"
            heading="TOOLS OF THE TRADE."
            eyebrow={`${TECH_STACK.length} INDEXED TECHNOLOGIES`}
          />
        </div>

        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Filter technologies by category"
          className="mb-8 flex flex-wrap gap-2"
        >
          {TECH_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            const count =
              category === 'ALL'
                ? TECH_STACK.length
                : TECH_STACK.filter((t) => t.category === category).length;

            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex items-center gap-2 border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors sm:text-[11px] ${
                  active
                    ? 'border-[#72FF00] bg-[#72FF00] font-semibold text-[#080808]'
                    : 'border-[#333333] bg-[#111111] text-[#929292] hover:border-[#72FF00] hover:text-[#F1F1F1]'
                }`}
              >
                <span>{category}</span>
                <span className={active ? 'text-[#080808]/75' : 'text-[#72FF00]'}>
                  [{count}]
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Tool Readout Console */}
        <div className="mb-8 grid grid-cols-1 items-center gap-4 border border-[#333333] bg-[#111111] p-4 sm:grid-cols-12 sm:p-5">
          <div className="sm:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#72FF00]">
              // ACTIVE_SPEC [{activeTool.code}]
            </p>
            <p className="display-tall mt-1 text-2xl text-[#F1F1F1] sm:text-3xl">
              {activeTool.name}
            </p>
          </div>
          <div className="border-t border-[#333333] pt-3 sm:col-span-8 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#929292]">
              CATEGORY: <span className="text-[#F1F1F1]">{activeTool.category}</span>
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#F1F1F1]/90">
              {activeTool.description}
            </p>
          </div>
        </div>

        {/* Interactive Technology Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 gap-px border border-[#333333] bg-[#333333] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredTools.map((tool) => {
              const Icon = CATEGORY_ICON[tool.category];
              const isSelected = activeTool.name === tool.name;

              return (
                <motion.button
                  layout
                  key={tool.name}
                  type="button"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22 }}
                  onMouseEnter={() => setActiveTool(tool)}
                  onFocus={() => setActiveTool(tool)}
                  onClick={() => setActiveTool(tool)}
                  className={`group flex min-h-[116px] flex-col justify-between p-4 text-left transition-colors ${
                    isSelected
                      ? 'bg-[#1A1A1A] ring-1 ring-inset ring-[#72FF00]'
                      : 'bg-[#080808] hover:bg-[#111111]'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-[#929292] group-hover:text-[#72FF00]">
                      {tool.code}
                    </span>
                    <Icon
                      className={`h-4 w-4 transition-transform duration-300 group-hover:scale-110 ${
                        isSelected ? 'text-[#72FF00]' : 'text-[#929292] group-hover:text-[#72FF00]'
                      }`}
                    />
                  </div>
                  <div className="mt-4">
                    <span className="block text-sm font-semibold tracking-tight text-[#F1F1F1] sm:text-base">
                      {tool.name}
                    </span>
                    <span className="mt-1 block truncate font-mono text-[9px] uppercase tracking-[0.14em] text-[#929292]">
                      {tool.category}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
