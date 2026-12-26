import { useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import { BEYOND_TECH, PORTRAITS } from '../data/portfolio';
import { PortraitLightbox } from './PortraitLightbox';
import { Reveal, SectionHeader } from './Reveal';

export function BeyondTechSection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const featuredPlates = [
    { portrait: PORTRAITS[2], index: 2 }, // ASCII Glitch Guitarist
    { portrait: PORTRAITS[3], index: 3 }, // Scarface Monochrome
  ];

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

        {/* Visual Editorial Archive — Showcasing all 4 supplied portraits */}
        <Reveal delay={0.08} className="mt-16 md:mt-20">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#333333] pb-4 font-mono text-[11px] uppercase tracking-[0.2em]">
            <span className="flex items-center gap-2 text-[#F1F1F1]">
              <span className="h-1.5 w-1.5 bg-[#72FF00]" aria-hidden="true" />
              VISUAL ARCHIVE // PERSONAL PLATES
            </span>
            <span className="text-[#929292]">04 PLATES — CLICK TO INSPECT</span>
          </div>

          {/* Primary Featured Diptych: ASCII Glitch Guitarist & Scarface Monochrome */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {featuredPlates.map(({ portrait, index }, pos) => (
              <motion.button
                key={portrait.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{ duration: 0.65, delay: pos * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex flex-col border border-[#333333] bg-[#080808] p-3 text-left transition-colors hover:border-[#72FF00] sm:p-4"
                aria-label={`Inspect ${portrait.title} fullscreen`}
              >
                <span aria-hidden="true" className="absolute -top-px -left-px h-3.5 w-3.5 border-t-2 border-l-2 border-[#72FF00] opacity-0 transition-opacity group-hover:opacity-100" />
                <span aria-hidden="true" className="absolute -right-px -bottom-px h-3.5 w-3.5 border-r-2 border-b-2 border-[#72FF00] opacity-0 transition-opacity group-hover:opacity-100" />

                <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
                  <span className="text-[#72FF00]">{portrait.code} // {portrait.tag}</span>
                  <Maximize2 className="h-3.5 w-3.5 text-[#929292] transition-colors group-hover:text-[#72FF00]" />
                </div>

                <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#333333] bg-[#050505]">
                  <img
                    src={portrait.src}
                    alt={portrait.alt}
                    width={portrait.width}
                    height={portrait.height}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: portrait.objectPosition }}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-3 flex items-baseline justify-between gap-3">
                  <span className="display-tall text-xl text-[#F1F1F1] transition-colors group-hover:text-[#72FF00] sm:text-2xl">
                    {portrait.title}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#929292]">
                    OPEN →
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#929292]">
                  {portrait.caption}
                </p>
              </motion.button>
            ))}
          </div>

          {/* Complete 4-Plate Contact Sheet */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {PORTRAITS.map((portrait, idx) => (
              <button
                key={portrait.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`View ${portrait.code} ${portrait.title}`}
                className="group relative border border-[#333333] bg-[#080808] p-2 text-left transition-colors hover:border-[#72FF00]"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#333333] bg-[#050505]">
                  <img
                    src={portrait.src}
                    alt={portrait.alt}
                    width={portrait.width}
                    height={portrait.height}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: portrait.objectPosition }}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-2 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em]">
                  <span className="text-[#72FF00]">{portrait.code}</span>
                  <span className="truncate pl-2 text-[#929292] group-hover:text-[#F1F1F1]">
                    {portrait.title}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </Reveal>

        {/* High-impact editorial quote strip */}
        <Reveal delay={0.1} className="mt-12 flex flex-col justify-between gap-4 border-l-2 border-[#72FF00] pl-5 sm:flex-row sm:items-end">
          <p className="max-w-3xl text-base font-medium text-[#F1F1F1] sm:text-lg">
            Technical range builds the product. Stage presence, discipline, and taste make people
            remember who built it.
          </p>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#929292]">
            // ON1_NARCISSISTIC_HB
          </span>
        </Reveal>
      </div>

      <PortraitLightbox
        portraits={PORTRAITS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelect={setLightboxIndex}
      />
    </section>
  );
}
