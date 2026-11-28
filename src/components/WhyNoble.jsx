import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import WheelMark from './WheelMark.jsx';
import { Reveal, RevealText, SectionLabel } from './ui/index.jsx';
import { reasons } from '../data/site.js';

const phrases = ['Experience-led', 'Practical', 'People-focused', 'Expertise', 'Continuous Improvement'];

export default function WhyNoble() {
  return (
    <section id="why" className="relative overflow-hidden bg-navy-soft py-24 text-ivory sm:py-32 lg:py-40">
      <div className="bg-noise pointer-events-none opacity-[0.045] mix-blend-overlay absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-20 bottom-[-10rem] text-champagne/[0.05] sm:-left-32 sm:bottom-[-18rem]">
        <WheelMark className="h-[22rem] w-[22rem] sm:h-[32rem] sm:w-[32rem] lg:h-[42rem] lg:w-[42rem]" />
      </div>

      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-8 lg:px-12 xl:px-20 relative">
        <SectionLabel index="05" label="Why ND-NOBLE" tone="gold" />

        <div className="mt-16 grid gap-16 lg:mt-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-28">
          <div className="lg:sticky lg:top-32 lg:h-fit">
            <RevealText
              lines={['The Difference', 'Is Deliberate.']}
              className="font-display font-light leading-[0.94] tracking-[-0.025em] text-[clamp(2.9rem,6vw,6.2rem)]"
            />
            <Reveal as="p" className="mt-8 max-w-md text-base font-light leading-[1.85] text-ivory/65 sm:text-lg" delay={0.08}>
              ND—NOBLE brings together experience, practical insight and a people-first approach to create
              development that is meaningful, relevant and built to make a lasting difference.
            </Reveal>

            <div className="relative mt-14 hidden h-56 w-56 lg:block">
              <WheelMark className="animate-slow-spin absolute inset-0 h-full w-full text-champagne/35" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-display text-4xl italic leading-tight">Why</span>
                <span className="font-display text-xl tracking-[0.16em]">ND—NOBLE</span>
              </div>
            </div>
          </div>

          <div>
            {reasons.map((reason, index) => (
              <motion.article
                key={reason.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.75, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="group flex cursor-default gap-6 border-t border-white/12 py-8 sm:gap-10 sm:py-10"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] sm:text-xs shrink-0 pt-2 text-champagne/70">{reason.number}</span>
                <div className="flex-1">
                  <h3 className="font-display font-light leading-[0.94] tracking-[-0.025em] flex items-center justify-between gap-4 text-[clamp(1.8rem,3vw,3.2rem)] transition-colors duration-500 group-hover:text-champagne-light">
                    {reason.title}
                    <ArrowUpRight
                      size={22}
                      strokeWidth={1.2}
                      className="shrink-0 text-champagne opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </h3>
                  <p className="mt-4 max-w-lg text-base font-light leading-[1.85] text-ivory/60 transition-colors duration-500 group-hover:text-ivory/75">
                    {reason.text}
                  </p>
                </div>
              </motion.article>
            ))}

            <div className="mt-10 border-t border-white/12 pt-10">
              <p className="font-display font-light italic leading-[0.9] tracking-[-0.02em] text-[clamp(1.8rem,3.2vw,3.4rem)] text-champagne-light/90">
                “We don&apos;t just deliver training. We build the conditions for excellence to
                repeat.”
              </p>
            </div>
          </div>
        </div>

        <div className="group relative flex w-full overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] mt-20 border-y border-white/12 py-8 sm:mt-28">
          <div className="flex w-max shrink-0 items-center animate-marquee group-hover:[animation-play-state:paused]">
            {[0, 1].map((copy) => (
              <div className="flex shrink-0 items-center gap-10 pr-10" key={copy} aria-hidden={copy === 1}>
                {phrases.map((phrase) => (
                  <span key={`${copy}-${phrase}`} className="flex items-center gap-10">
                    <span className="font-display text-4xl italic text-ivory/20 sm:text-6xl">{phrase}</span>
                    <span className="h-1.5 w-1.5 rotate-45 bg-champagne/60" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
