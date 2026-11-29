import { motion } from 'framer-motion';
import WheelMark from './WheelMark.jsx';
import { navLinks, services } from '../data/site.js';
import { useScrollTo } from '../context/scrollStore.js';

export default function Footer({ home = true }) {
  const scrollTo = useScrollTo();

  const goTo = (event, id) => {
    event.preventDefault();
    scrollTo(`#${id}`);
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-navy-deep pb-10 pt-16 text-ivory sm:pt-20">
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap font-display text-[22vw] leading-none text-white/[0.025] sm:-bottom-24 sm:text-[18vw]">
        ND—NOBLE
      </div>

      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-8 lg:px-12 xl:px-20 relative">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_0.9fr] lg:gap-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            <a
              href={home ? '#top' : '/'}
              onClick={home ? (event) => goTo(event, 'top') : undefined}
              className="inline-flex items-center gap-4"
              aria-label={home ? 'ND—NOBLE An Expert Pinnacle Consultancy — back to top' : 'ND—NOBLE — home'}
            >
              <WheelMark className="h-12 w-12 text-champagne" />
              <span className="flex flex-col">
                <span className="font-display text-3xl tracking-[0.12em]">ND—NOBLE</span>
                {' '}
                <span className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-champagne/75 sm:text-[11px]">
                  An Expert Pinnacle Consultancy
                </span>
              </span>
            </a>
            <p className="mt-7 max-w-sm text-sm font-light leading-[1.85] text-ivory/55 sm:text-base">
              Empowering individuals, students, educators and organizations through professional training, career
              development, corporate learning and transformative experiences.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] sm:text-xs text-champagne/70">Navigate</p>
            <ul className="mt-6 space-y-3">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={home ? `#${link.id}` : `/#${link.id}`}
                    onClick={home ? (event) => goTo(event, link.id) : undefined}
                    className="text-sm font-light text-ivory/65 transition-colors hover:text-champagne sm:text-base"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] sm:text-xs text-champagne/70">Expertise</p>
            <ul className="mt-6 space-y-3">
              {services.map((service) => {
                const href =
                  service.title === 'Corporate Life Skills'
                    ? '/programmes/corporate-life-skills/'
                    : service.title === 'Outbound & Adventure'
                      ? '/programmes/outbound-and-adventure-training/'
                      : home
                        ? '#expertise'
                        : '/#expertise';
                return (
                  <li key={service.number}>
                    <a
                      href={href}
                      onClick={href.startsWith('#') ? (event) => goTo(event, 'expertise') : undefined}
                      className="text-sm font-light text-ivory/65 transition-colors hover:text-champagne sm:text-base"
                    >
                      {service.title}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8, delay: 0.2 }} className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/45 sm:flex-row sm:items-center sm:justify-between sm:text-xs">
          <p>© 2026 ND—NOBLE. All rights reserved.</p>
          <p>Excellence begins with the right direction.</p>
          <a
            href={home ? '#top' : '/'}
            onClick={home ? (event) => goTo(event, 'top') : undefined}
            className="transition-colors hover:text-champagne"
          >
            Back to top ↑
          </a>
        </motion.div>
      </div>
    </footer>
  );
}
