import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import WheelMark from './WheelMark.jsx';
import { RevealText, SectionLabel } from './ui/index.jsx';
import { approachSteps } from '../data/site.js';

gsap.registerPlugin(ScrollTrigger);

export default function Approach() {
  const [active, setActive] = useState(0);
  const stepRefs = useRef([]);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return undefined;
    const triggers = stepRefs.current
      .filter(Boolean)
      .map((node, index) =>
        ScrollTrigger.create({
          trigger: node,
          start: 'top 58%',
          end: 'bottom 58%',
          onEnter: () => setActive(index),
          onEnterBack: () => setActive(index),
        }),
      );
    return () => triggers.forEach((trigger) => trigger.kill());
  }, [reduced]);

  const current = approachSteps[active];

  return (
    <section id="approach" className="relative overflow-hidden bg-navy py-24 text-ivory sm:py-32 lg:py-44">
      <div className="bg-noise pointer-events-none opacity-[0.045] mix-blend-overlay absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute right-[-14%] top-1/3 text-champagne/[0.05]">
        <WheelMark className="h-[45rem] w-[45rem]" />
      </div>

      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-8 lg:px-12 xl:px-20 relative">
        <SectionLabel index="04" label="Our Approach" tone="gold" />

        <div className="mt-16 grid gap-16 lg:mt-20 lg:grid-cols-[0.82fr_1.18fr] lg:gap-28">
          <div className="lg:sticky lg:top-32 lg:h-fit">
            <RevealText
              lines={['A Deliberate Path', 'from Insight', 'to Impact.']}
              className="font-display font-light leading-[0.94] tracking-[-0.025em] text-[clamp(2.8rem,5.6vw,5.8rem)]"
              stagger={0.06}
            />
            <p className="mt-8 max-w-md text-base font-light leading-[1.85] text-ivory/65 sm:text-lg">
              Every engagement follows a clear, connected journey. We move with intention — from
              understanding the real question to building capability that lasts.
            </p>

            <div className="mt-14 flex items-start gap-8 border-t border-white/15 pt-10">
              <div className="relative h-40 w-px shrink-0 bg-white/15 sm:h-48">
                <motion.div
                  className="absolute inset-x-0 top-0 bg-champagne"
                  animate={{ height: `${((active + 1) / approachSteps.length) * 100}%` }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>

              <div className="min-w-0">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.number}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.45 }}
                  >
                    <span className="font-display text-6xl leading-none text-champagne sm:text-7xl">
                      {current.number}
                    </span>
                    <h3 className="mt-3 font-display text-3xl italic sm:text-4xl">{current.title}</h3>
                    <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/55 sm:text-xs">
                      {current.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-10 flex gap-2" aria-hidden="true">
              {approachSteps.map((step, index) => (
                <motion.span
                  key={step.number}
                  className="h-px flex-1 bg-white/20"
                  animate={{ backgroundColor: index <= active ? '#C7A46A' : 'rgba(255,255,255,0.2)' }}
                  transition={{ duration: 0.4 }}
                />
              ))}
            </div>
          </div>

          <div className="relative">
            <span className="absolute bottom-0 left-[7px] top-0 w-px bg-white/12 lg:left-[11px]" aria-hidden="true" />
            {approachSteps.map((step, index) => (
              <article
                key={step.number}
                ref={(node) => {
                  stepRefs.current[index] = node;
                }}
                onMouseEnter={() => setActive(index)}
                tabIndex={0}
                onFocus={() => setActive(index)}
                className={`group relative border-t border-white/12 py-10 pl-10 outline-none transition-colors duration-500 sm:py-12 sm:pl-14 ${
                  active === index ? 'text-ivory' : 'text-ivory/45'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-12 h-[15px] w-[15px] rounded-full border transition-all duration-500 sm:top-14 sm:h-[23px] sm:w-[23px] ${
                    active === index
                      ? 'border-champagne bg-champagne shadow-[0_0_0_6px_rgba(199,164,106,0.12)]'
                      : 'border-white/30 bg-navy'
                  }`}
                />

                <div className="flex items-baseline gap-4 sm:gap-8">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] sm:text-xs text-champagne/80">{step.number}</span>
                  <h3
                    className={`font-display font-light leading-[0.94] tracking-[-0.025em] transition-all duration-500 ${
                      active === index
                        ? 'text-[clamp(2.4rem,4.4vw,4.4rem)]'
                        : 'text-[clamp(2.1rem,3.8vw,3.8rem)]'
                    }`}
                  >
                    {step.title}
                  </h3>
                </div>

                <motion.div
                  animate={{ opacity: active === index ? 1 : 0.45, height: active === index ? 'auto' : 0 }}
                  transition={{ duration: 0.5 }}
                  className="overflow-hidden pl-[3.1rem] sm:pl-[6.4rem]"
                >
                  <p className="max-w-xl pb-2 pt-5 text-base font-light leading-[1.85] text-ivory/70">
                    {step.text}
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-champagne/70 sm:text-xs">
                    {step.detail}
                  </p>
                </motion.div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
