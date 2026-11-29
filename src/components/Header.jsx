import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import WheelMark from './WheelMark.jsx';
import { MagneticButton } from './ui/index.jsx';
import { navLinks } from '../data/site.js';
import { lenisRef, useScrollTo } from '../context/scrollStore.js';

export default function Header({ home = true }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const scrollTo = useScrollTo();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.body.style.overflow = 'hidden';
    lenisRef.current?.stop();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      lenisRef.current?.start();
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const goTo = (event, id) => {
    event.preventDefault();
    setOpen(false);
    scrollTo(`#${id}`);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-editorial ${
          scrolled
            ? 'border-b border-white/10 bg-navy-deep/90 py-3 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent py-4 sm:py-5 lg:py-7'
        }`}
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
      >
        <div className="mx-auto w-full max-w-[1560px] px-4 sm:px-8 lg:px-12 xl:px-20 flex items-center justify-between gap-4 sm:gap-6">
          <a
            href={home ? '#top' : '/'}
            onClick={home ? (event) => goTo(event, 'top') : undefined}
            className="group flex items-center gap-3 text-ivory"
            aria-label={home ? 'ND—NOBLE Pinnacle Consultancy — back to top' : 'ND—NOBLE — home'}
          >
            <WheelMark className="h-9 w-9 text-champagne transition-transform duration-700 group-hover:rotate-90 sm:h-10 sm:w-10" />
            <span className="flex flex-col leading-none">
              <span className="font-display text-xl tracking-[0.14em] sm:text-2xl">ND—NOBLE</span>
              {' '}
              <span className="mt-1 font-mono text-[11px] uppercase tracking-[0.22em] text-champagne/80 sm:text-[11px]">
                Pinnacle Consultancy
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={home ? `#${link.id}` : `/#${link.id}`}
                onClick={home ? (event) => goTo(event, link.id) : undefined}
                className="group relative font-mono text-[11px] uppercase tracking-[0.18em] text-ivory/70 transition-colors hover:text-ivory sm:text-xs"
              >
                {link.label}
                <span className="absolute -bottom-2 left-0 h-px w-0 bg-champagne transition-all duration-500 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <MagneticButton
              href={home ? '#contact' : '/#contact'}
              onClick={home ? (event) => goTo(event, 'contact') : undefined}
              variant="outline"
              className="px-6 py-3"
            >
              Let&apos;s Talk
            </MagneticButton>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex h-11 w-11 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-champagne hover:text-champagne lg:hidden"
            aria-label="Open navigation menu"
            aria-expanded={open}
          >
            <Menu size={20} strokeWidth={1.4} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-navy-deep text-ivory lg:hidden"
            style={{ paddingTop: 'env(safe-area-inset-top)', paddingBottom: 'env(safe-area-inset-bottom)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <div className="bg-noise pointer-events-none opacity-[0.045] mix-blend-overlay absolute inset-0" />
            <div className="relative flex items-center justify-between px-6 py-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] sm:text-xs text-champagne">ND—NOBLE / MENU</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center border border-ivory/25 text-ivory"
                aria-label="Close navigation menu"
              >
                <X size={20} strokeWidth={1.4} />
              </button>
            </div>

            <nav className="relative flex flex-1 flex-col justify-center gap-2 px-6 pb-12 sm:pb-16" aria-label="Mobile navigation">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.id}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + index * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  <a
                    href={home ? `#${link.id}` : `/#${link.id}`}
                    onClick={home ? (event) => goTo(event, link.id) : undefined}
                    className="flex items-baseline gap-5 border-b border-white/10 py-4"
                  >
                    <span className="font-mono text-[11px] uppercase tracking-[0.22em] sm:text-xs text-champagne/70">0{index + 1}</span>
                    <span className="font-display text-4xl font-light sm:text-5xl">{link.label}</span>
                  </a>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42, duration: 0.6 }}
                className="mt-10"
              >
                <MagneticButton
                  href={home ? '#contact' : '/#contact'}
                  onClick={home ? (event) => goTo(event, 'contact') : undefined}
                  variant="gold"
                >
                  Start a Conversation
                </MagneticButton>
              </motion.div>
            </nav>

            <div className="relative flex items-center justify-between border-t border-white/10 px-6 py-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] sm:text-xs text-ivory/45">Excellence begins with direction</span>
              <WheelMark className="h-8 w-8 text-champagne/60" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
