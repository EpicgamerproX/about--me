import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({ children, className = '', delay = 0, y = 24 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeaderProps {
  index: string;
  code: string;
  heading: string;
  eyebrow?: string;
}

export function SectionHeader({ index, code, heading, eyebrow }: SectionHeaderProps) {
  return (
    <div className="mb-12 border-b border-[#333333] pb-6 md:mb-16">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#929292]">
        <div className="flex items-center gap-3">
          <span className="inline-block h-1.5 w-1.5 bg-[#72FF00]" aria-hidden="true" />
          <span className="text-[#72FF00]">SEC_{index}</span>
          <span>//</span>
          <span>{code}</span>
        </div>
        {eyebrow && <span className="text-[#929292]">{eyebrow}</span>}
      </div>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="display-tall text-[clamp(2.6rem,7.2vw,6.4rem)] text-[#F1F1F1]"
      >
        {heading}
      </motion.h2>
    </div>
  );
}

export function Crosshair({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none select-none font-mono text-xs leading-none text-[#72FF00]/70 ${className}`}
    >
      +
    </span>
  );
}
