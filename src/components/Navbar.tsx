import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';

export function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [...NAV_ITEMS.map((item) => item.id), 'exploring'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id;
          setActiveSection(id === 'exploring' ? 'beyond' : id);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const handleNavClick = (id: string) => {
    setDrawerOpen(false);
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-[2px] right-0 left-0 z-[100] transition-colors duration-300 ${
          scrolled
            ? 'border-b border-[#333333] bg-[#080808]/95 backdrop-blur-sm'
            : 'border-b border-transparent bg-gradient-to-b from-[#080808]/90 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1480px] items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Identity mark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="group flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[#F1F1F1]"
            aria-label="Achyut R M — Back to top"
          >
            <span className="inline-flex h-6 w-6 items-center justify-center border border-[#72FF00] text-[10px] font-semibold text-[#72FF00] transition-colors group-hover:bg-[#72FF00] group-hover:text-[#080808]">
              A
            </span>
            <span className="font-semibold tracking-[0.22em]">{PROFILE.shortName}</span>
            <span className="hidden text-[10px] text-[#929292] xl:inline">
              // {PROFILE.handle}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:block">
            <ul className="flex items-center gap-1 xl:gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      aria-current={isActive ? 'location' : undefined}
                      className={`group relative flex items-center gap-1.5 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors ${
                        isActive ? 'text-[#72FF00]' : 'text-[#929292] hover:text-[#F1F1F1]'
                      }`}
                    >
                      <span
                        className={`h-1 w-1 transition-opacity ${
                          isActive ? 'bg-[#72FF00] opacity-100' : 'bg-[#F1F1F1] opacity-0 group-hover:opacity-60'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                      {isActive && (
                        <motion.span
                          layoutId="active-nav-underline"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          className="absolute right-3 bottom-1 left-3 h-px bg-[#72FF00]"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Status beacon (desktop) / Drawer trigger (mobile) */}
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 border border-[#333333] bg-[#111111] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#929292] sm:flex lg:hidden xl:flex">
              <span className="h-1.5 w-1.5 animate-pulse bg-[#72FF00]" aria-hidden="true" />
              <span className="text-[#F1F1F1]">LIVE // 2.0</span>
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen((open) => !open)}
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center border border-[#333333] bg-[#111111] text-[#F1F1F1] transition-colors hover:border-[#72FF00] hover:text-[#72FF00] lg:hidden"
            >
              {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[110] flex flex-col justify-between bg-[#080808] px-6 pt-24 pb-8 lg:hidden"
          >
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation menu"
              className="fixed top-4 right-4 inline-flex h-10 w-10 items-center justify-center border border-[#72FF00] bg-[#111111] text-[#72FF00]"
            >
              <X className="h-5 w-5" />
            </button>

            <nav aria-label="Mobile sections">
              <ul className="flex flex-col border-t border-[#333333]">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04, duration: 0.28 }}
                      className="border-b border-[#333333]"
                    >
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item.id);
                        }}
                        className="flex items-baseline justify-between py-4"
                      >
                        <span
                          className={`display-tall text-4xl sm:text-5xl ${
                            isActive ? 'text-[#72FF00]' : 'text-[#F1F1F1]'
                          }`}
                        >
                          {item.label}
                        </span>
                        <span className="font-mono text-xs text-[#929292]">[{item.code}]</span>
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="space-y-2 border-t border-[#333333] pt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#929292]">
              <p className="text-[#72FF00]">{PROFILE.handle}</p>
              <p>{PROFILE.email}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
