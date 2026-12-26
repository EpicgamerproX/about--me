import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { PORTRAITS, PROFILE } from '../data/portfolio';
import { Crosshair } from './Reveal';

export function HeroSection() {
  const heroPortrait = PORTRAITS[0]; // Liberation Poster
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '-8%']);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label="Hero"
      className="industrial-grid relative flex min-h-svh flex-col justify-between overflow-x-clip border-b border-[#333333] bg-[#080808] pt-20 pb-8 md:pt-24 md:pb-10"
    >
      {/* Ambient technical vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(114,255,0,0.06)_0%,transparent_44%),linear-gradient(to_bottom,rgba(8,8,8,0.15)_0%,rgba(8,8,8,0.72)_100%)]"
      />

      {/* Corner registration crosshairs */}
      <Crosshair className="absolute top-20 left-4 sm:left-8" />
      <Crosshair className="absolute top-20 right-4 sm:right-8" />

      {/* Top metadata telemetry strip */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.05 }}
        className="relative z-20 mx-auto flex w-full max-w-[1480px] flex-wrap items-center justify-between gap-2 px-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#929292] sm:px-6 lg:px-10"
      >
        <div className="flex items-center gap-2.5">
          <span className="inline-block h-1.5 w-1.5 bg-[#72FF00]" aria-hidden="true" />
          <span className="text-[#F1F1F1]">ID // {PROFILE.handle}</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden sm:inline">ECE // FULL-STACK // AI</span>
          <span className="border border-[#333333] bg-[#111111] px-2 py-0.5 text-[#72FF00]">
            ARCHIVE_V2.0
          </span>
        </div>
      </motion.div>

      {/* Main layered editorial stage */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1480px] flex-1 flex-col items-center justify-center px-4 py-4 sm:px-6 lg:px-10">
        {/* Oversized vertically elongated ACHYUT display wordmark behind cutout */}
        <motion.div
          style={{ y: titleY }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none relative flex w-full items-center justify-center select-none"
        >
          <span
            aria-hidden="true"
            className="display-tall w-full text-center text-[clamp(4.4rem,21.5vw,17.5rem)] leading-[0.86] tracking-[-0.025em] text-[#F1F1F1]/95"
            style={{
              transform: 'scaleY(1.08)',
              textShadow: '0 0 80px rgba(0, 0, 0, 0.7)',
            }}
          >
            {PROFILE.shortName}
          </span>
        </motion.div>

        {/* Portrait cutout + neon-green bounding frame layered over the typography */}
        <motion.div
          style={{ y: portraitY }}
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 -mt-[10vw] w-[min(76vw,310px)] sm:-mt-[9vw] sm:w-[min(46vw,320px)] md:-mt-[8.5vw] lg:-mt-[9.5vw] lg:w-[300px] xl:-mt-[9vw] xl:w-[325px]"
        >
          {/* Animated neon-green technical bounding box */}
          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="relative border border-[#72FF00] bg-[#080808]/95 p-2 shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
          >
            {/* Corner bracket ticks */}
            <span aria-hidden="true" className="absolute -top-1.5 -left-1.5 h-3.5 w-3.5 border-t-2 border-l-2 border-[#72FF00]" />
            <span aria-hidden="true" className="absolute -top-1.5 -right-1.5 h-3.5 w-3.5 border-t-2 border-r-2 border-[#72FF00]" />
            <span aria-hidden="true" className="absolute -bottom-1.5 -left-1.5 h-3.5 w-3.5 border-b-2 border-l-2 border-[#72FF00]" />
            <span aria-hidden="true" className="absolute -bottom-1.5 -right-1.5 h-3.5 w-3.5 border-b-2 border-r-2 border-[#72FF00]" />

            {/* Top frame metadata label */}
            <div className="mb-1.5 flex items-center justify-between bg-[#080808] px-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[#72FF00] sm:text-[10px]">
              <span>[SUBJ_01 // {PROFILE.handle}]</span>
              <span className="text-[#F1F1F1]">REC ●</span>
            </div>

            {/* Portrait frame */}
            <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#333333] bg-[#0c0c0c]">
              <div
                aria-hidden="true"
                className="scanlines pointer-events-none absolute inset-0 z-10 opacity-30"
              />
              <motion.img
                style={{ scale: portraitScale }}
                src={heroPortrait.src}
                alt={heroPortrait.alt}
                width={heroPortrait.width}
                height={heroPortrait.height}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-center"
              />
              {/* Bottom subtle gradient mask to integrate into frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#080808]/60 to-transparent"
              />
            </div>

            {/* Bottom frame metadata */}
            <div className="mt-1.5 flex items-center justify-between bg-[#080808] px-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[#929292]">
              <span>SYS: ECE / DEV / AI</span>
              <span className="text-[#72FF00]">FRAME_OK</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Hero Statement, Intro, CTA, and Scroll Indicator */}
      <div className="relative z-20 mx-auto grid w-full max-w-[1480px] grid-cols-1 items-end gap-5 border-t border-[#333333] px-4 pt-5 sm:px-6 md:grid-cols-12 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28 }}
          className="md:col-span-7"
        >
          <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.24em] text-[#72FF00]">
            01 // CORE STATEMENT
          </p>
          <h1 className="display-tall text-[clamp(2rem,4.6vw,3.9rem)] leading-[1.02] text-[#F1F1F1]">
            {PROFILE.tagline}
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#929292] sm:text-base">
            {PROFILE.heroIntro}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.38 }}
          className="flex flex-wrap items-center gap-3 md:col-span-5 md:justify-end"
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-2 border border-[#72FF00] bg-[#72FF00] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#080808] transition-colors hover:bg-[#F1F1F1] hover:border-[#F1F1F1]"
          >
            <span>VIEW WORK</span>
            <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>
          <a
            href="#about"
            className="inline-flex items-center gap-2 border border-[#333333] bg-[#111111] px-5 py-3 font-mono text-xs uppercase tracking-[0.18em] text-[#F1F1F1] transition-colors hover:border-[#72FF00] hover:text-[#72FF00]"
          >
            <span>SCROLL INDEX ↓</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
