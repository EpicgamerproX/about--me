import { motion } from 'framer-motion';
import { BEYOND_TECH } from '../data/portfolio';
import { Reveal, SectionHeader } from './Reveal';

export function BeyondTechSection() {
  return (
    <section
      id="beyond"
      aria-labelledby="beyond-heading"
      className="relative overflow-x-clip border-b border-[#333333] bg-[#111111] py-20 md:py-28 lg:py-32"
    >
      {/* Subtle oversized background index watermark */}
      <span
        aria-hidden="true"
        className="display-tall pointer-events-none absolute -right-10 bottom-6 select-none text-[clamp(7rem,22vw,20rem)] leading-none text-[#F1F1F1]/[0.025]"
      >
        HUMAN
      </span>

      <div className="relative z-10 mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10">
        <div id="beyond-heading">
          <SectionHeader
            index="06"
            code="OFF_TERMINAL_PROFILE"
            heading="THE HUMAN VARIABLE."
            eyebrow="PRESENCE / IRON / MEDIA / R&D"
          />
        </div>

        {/* Asymmetric editorial magazine grid */}
        <div className="grid grid-cols-1 gap-px border border-[#333333] bg-[#333333] md:grid-cols-12">
          {BEYOND_TECH.map((item, idx) => {
            const spanClass =
              idx === 0
                ? 'md:col-span-7 bg-[#080808]'
                : idx === 1
                  ? 'md:col-span-5 bg-[#111111]'
                  : idx === 2
                    ? 'md:col-span-5 bg-[#111111]'
                    : 'md:col-span-7 bg-[#080808]';

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.6, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative flex flex-col justify-between p-6 transition-colors hover:bg-[#1A1A1A]/75 sm:p-8 lg:p-10 ${spanClass}`}
              >
                <div>
                  <div className="mb-8 flex items-start justify-between gap-4">
                    <span className="display-tall text-5xl leading-none text-[#72FF00] sm:text-6xl">
                      {item.number}
                    </span>
                    <span className="border border-[#333333] bg-[#080808] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#929292] group-hover:border-[#72FF00] group-hover:text-[#72FF00]">
                      {item.code}
                    </span>
                  </div>

                  <h3 className="display-tall text-[clamp(2rem,4vw,3.4rem)] text-[#F1F1F1]">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-[#72FF00]">
                    {item.subtitle}
                  </p>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#929292] sm:text-base">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-2 border-t border-[#333333] pt-4">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F1F1F1]/80"
                    >
                      [{tag}]
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* High-impact editorial quote strip */}
        <Reveal delay={0.1} className="mt-10 flex flex-col justify-between gap-4 border-l-2 border-[#72FF00] pl-5 sm:flex-row sm:items-end">
          <p className="max-w-3xl text-base font-medium text-[#F1F1F1] sm:text-lg">
            Technical range builds the product. Stage presence, discipline, and taste make people
            remember who built it.
          </p>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#929292]">
            // ON1_NARCISSISTIC_HB
          </span>
        </Reveal>
      </div>
    </section>
  );
}
