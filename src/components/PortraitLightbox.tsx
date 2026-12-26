import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { PortraitAsset } from '../data/portfolio';

interface PortraitLightboxProps {
  portraits: PortraitAsset[];
  activeIndex: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
}

export function PortraitLightbox({
  portraits,
  activeIndex,
  onClose,
  onSelect,
}: PortraitLightboxProps) {
  const isOpen = activeIndex !== null;
  const current = activeIndex !== null ? portraits[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSelect((activeIndex + 1) % portraits.length);
      if (e.key === 'ArrowLeft') onSelect((activeIndex - 1 + portraits.length) % portraits.length);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, activeIndex, portraits.length, onClose, onSelect]);

  return (
    <AnimatePresence>
      {current && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Viewing ${current.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[140] flex items-center justify-center bg-[#080808]/95 p-4 backdrop-blur-sm sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-4xl flex-col border border-[#333333] bg-[#080808]"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-[#333333] bg-[#111111] px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em]">
              <div className="flex items-center gap-2.5 text-[#F1F1F1]">
                <span className="h-1.5 w-1.5 bg-[#72FF00]" aria-hidden="true" />
                <span className="text-[#72FF00]">{current.code}</span>
                <span>//</span>
                <span className="truncate">{current.title}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close portrait viewer"
                className="inline-flex items-center gap-1.5 border border-[#333333] bg-[#080808] px-2.5 py-1 text-[#F1F1F1] transition-colors hover:border-[#72FF00] hover:text-[#72FF00]"
              >
                <span>CLOSE</span>
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Image Stage */}
            <div className="relative flex min-h-0 flex-1 items-center justify-center bg-[#050505] p-3 sm:p-6">
              <img
                src={current.src}
                alt={current.alt}
                className="max-h-[66vh] w-auto max-w-full border border-[#333333] object-contain"
              />

              <button
                type="button"
                onClick={() => onSelect((activeIndex - 1 + portraits.length) % portraits.length)}
                aria-label="Previous portrait"
                className="absolute left-3 inline-flex h-10 w-10 items-center justify-center border border-[#333333] bg-[#080808]/90 text-[#F1F1F1] transition-colors hover:border-[#72FF00] hover:text-[#72FF00] sm:left-5"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => onSelect((activeIndex + 1) % portraits.length)}
                aria-label="Next portrait"
                className="absolute right-3 inline-flex h-10 w-10 items-center justify-center border border-[#333333] bg-[#080808]/90 text-[#F1F1F1] transition-colors hover:border-[#72FF00] hover:text-[#72FF00] sm:right-5"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Caption Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#333333] bg-[#111111] px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#929292]">
              <p className="text-[#F1F1F1] normal-case font-sans text-xs tracking-normal">
                {current.caption}
              </p>
              <span className="text-[#72FF00]">
                {String(activeIndex + 1).padStart(2, '0')} / {String(portraits.length).padStart(2, '0')}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
