import { motion, useReducedMotion } from 'framer-motion';
import WheelMark from './WheelMark.jsx';
import { Counter, ImageReveal, Reveal, RevealText, SectionLabel } from './ui/index.jsx';
import { imageSizes, photos, stats } from '../data/site.js';

export default function About() {
  const reduced = useReducedMotion();
  const rise = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  };

  return (
    <section id="about" className="relative overflow-hidden bg-ivory py-24 text-ink sm:py-32 lg:py-44">
      <div className="pointer-events-none absolute -left-40 top-40 text-champagne/[0.06]">
        <WheelMark className="h-[32rem] w-[32rem]" />
      </div>

      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-8 lg:px-12 xl:px-20 relative">
        <SectionLabel index="01" label="About ND-NOBLE" />

        <div className="mt-14 grid items-start gap-16 lg:mt-20 lg:grid-cols-[1.08fr_0.92fr] lg:gap-24">
          <div>
            <RevealText
              lines={['We build the', 'capacity to go']}
              className="font-display font-light leading-[0.94] tracking-[-0.025em] text-[clamp(2.9rem,6.4vw,6.6rem)]"
            />
            <RevealText
              as="span"
              lines={['further.']}
              delay={0.16}
              className="font-display font-light italic leading-[0.9] tracking-[-0.02em] mt-1 block text-[clamp(3.4rem,7.4vw,7.6rem)] text-champagne-dark"
            />

            <Reveal
              className="mt-12 grid max-w-2xl gap-6 text-base font-light leading-[1.85] text-ink/70 sm:text-lg"
              y={24}
              delay={0.05}
            >
              <p>
                ND—NOBLE is an expert pinnacle consultancy focused on empowering individuals and organizations through
                professional training, coaching and learning experiences.
              </p>
              <p>
                Through a combination of practical methodologies, professional expertise and people-centred development,
                ND—NOBLE works to transform potential into capability.
              </p>
              <div className="mt-2 grid gap-6 border-t border-ink/10 pt-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-champagne-dark sm:text-xs">Our Vision</p>
                  <p className="mt-2">To create meaningful development experiences that inspire growth, build confidence and unlock potential.</p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-champagne-dark sm:text-xs">Our Mission</p>
                  <p className="mt-2">To deliver practical, people-centered training and guidance that supports professional excellence, career readiness and lasting transformation.</p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-champagne-dark sm:text-xs">Our Philosophy</p>
                  <p className="mt-2">Excellence begins with the right direction. We listen with intent, design with care and create learning experiences that remain relevant long after the session ends.</p>
                </div>
              </div>
            </Reveal>

            <motion.blockquote
              {...rise}
              className="mt-14 border-l border-champagne-dark/60 pl-6 font-display text-2xl italic leading-snug text-ink sm:text-3xl"
            >
              “Excellence is not a moment. It is a direction practiced consistently.”
              <cite className="mt-4 block font-mono text-[11px] not-italic uppercase tracking-[0.18em] text-ink/50 sm:text-xs">
                The ND—NOBLE Philosophy
              </cite>
            </motion.blockquote>
          </div>

          <motion.div
            initial={reduced ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8 }}
            className="mx-auto w-full max-w-[560px] lg:mx-0 lg:mt-10"
          >
            <div className="flex flex-col gap-8">
              <ImageReveal
                src={photos.workshop}
                alt="ND-NOBLE workshop photograph"
                width={imageSizes.workshop.width}
                height={imageSizes.workshop.height}
                className="w-[86%] self-end sm:w-[82%] lg:w-[88%]"
              />
              <ImageReveal
                src={photos.auditorium}
                alt="ND-NOBLE auditorium programme photograph"
                width={imageSizes.auditorium.width}
                height={imageSizes.auditorium.height}
                className="w-[62%] sm:w-[52%]"
              />
            </div>
            <div className="mt-8 max-w-[15rem] bg-navy px-6 py-5 text-ivory sm:max-w-[16rem]">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] sm:text-xs text-champagne">Our Commitment</span>
              <p className="mt-3 font-display text-xl leading-snug sm:text-2xl">
                Development designed to outlive the session.
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          {...rise}
          className="mt-28 grid grid-cols-2 gap-y-12 border-t border-ink/15 pt-12 sm:mt-36 lg:grid-cols-4 lg:gap-x-10"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="relative lg:border-l lg:border-ink/10 lg:pl-8">
              {stat.eyebrow && (
                <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink/60 sm:text-xs">
                  {stat.eyebrow}
                </p>
              )}
              <div className="flex items-baseline font-display text-5xl leading-none text-ink sm:text-6xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-4 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink/65 sm:text-xs">{stat.label}</p>
              {stat.note && (
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/45 sm:text-[11px]">{stat.note}</p>
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
