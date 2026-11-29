import { motion, useReducedMotion } from 'framer-motion';
import WheelMark from './WheelMark.jsx';
import { ImageReveal, Reveal, RevealText, SectionLabel } from './ui/index.jsx';
import { imageSizes, photos } from '../data/site.js';

const highlights = [
  'L&D Consultant',
  'Corporate Trainer',
  'Soft Skills Coach',
  'Mentor',
  'Motivational Speaker',
];

const qualifications = [
  'Executive MBA, Project Management — Kuvvempu University',
  'DECE, Electronics & Communication — Christ the King Institute of Technology',
  'AI Tools Workshop — Be10x',
];

export default function Founder() {
  const reduced = useReducedMotion();
  const rise = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  };

  return (
    <section id="founder" className="relative overflow-hidden bg-ivory py-24 text-ink sm:py-32 lg:py-40">
      <div className="pointer-events-none absolute -right-28 top-24 text-champagne/[0.05]">
        <WheelMark className="h-[28rem] w-[28rem]" />
      </div>

      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-8 lg:px-12 xl:px-20 relative">
        <SectionLabel index="06" label="Founder Profile" />

        <div className="mt-14 grid items-start gap-16 lg:mt-20 lg:grid-cols-[0.92fr_1.08fr] lg:gap-24">
          <motion.div
            initial={reduced ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8 }}
            className="mx-auto w-full max-w-[560px] lg:mx-0"
          >
            <div className="flex flex-col gap-8">
              <ImageReveal
                src={photos.training}
                alt="Nelson Dcruz professional training photograph"
                width={imageSizes.training.width}
                height={imageSizes.training.height}
                className="w-[86%] sm:w-[82%] lg:w-[88%]"
              />
              <ImageReveal
                src={photos.classroom}
                alt="ND-NOBLE learning session photograph"
                width={imageSizes.classroom.width}
                height={imageSizes.classroom.height}
                className="w-[62%] self-end sm:w-[52%]"
              />
            </div>
            <div className="mt-8 max-w-[16rem] bg-navy px-6 py-5 text-ivory">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] sm:text-xs text-champagne">Founder</span>
              <p className="mt-3 font-display text-xl leading-snug sm:text-2xl">Nelson Dcruz</p>
            </div>
          </motion.div>

          <div>
            <RevealText
              lines={['Guided by Experience.', 'Driven by Excellence.']}
              className="font-display font-light leading-[0.94] tracking-[-0.025em] text-[clamp(2.8rem,5.8vw,6rem)]"
            />

            <motion.div {...rise} className="mt-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-champagne-dark sm:text-xs">
                Nelson Dcruz
              </p>
              <p className="mt-4 font-display text-2xl italic leading-snug text-ink/75 sm:text-3xl">
                Learning &amp; Development Consultant | Corporate Trainer | Soft Skills Coach | Mentor | Motivational Speaker
              </p>
            </motion.div>

            <div className="mt-10 grid max-w-2xl gap-6 text-base font-light leading-[1.85] text-ink/70 sm:text-lg">
              <Reveal as="p" y={20} delay={0.05}>
                Nelson Dcruz brings over 30 years of professional experience across marketing, customer care, operations,
                training and development, project management, liaison and consultancy. His career spans IT/ITES, learning
                and development, recruitment, HR, and community-focused initiatives.
              </Reveal>
              <Reveal as="p" y={20} delay={0.12}>
                As the founder behind ND—NOBLE, he works with students, educators and corporate professionals to enhance
                communication, soft skills, professional readiness and personal growth. His approach combines practical
                experience, people-centered guidance and a commitment to meaningful development.
              </Reveal>
            </div>

            <motion.div {...rise} className="mt-10 flex flex-wrap gap-2">
              {highlights.map((item) => (
                <span
                  key={item}
                  className="border border-ink/15 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink/60 sm:text-[11px]"
                >
                  {item}
                </span>
              ))}
            </motion.div>

            <motion.div {...rise} className="mt-12 border-t border-ink/12 pt-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] sm:text-xs text-ink/50">Qualifications &amp; Credentials</p>
              <ul className="mt-5 space-y-3">
                {qualifications.map((item) => (
                  <li key={item} className="flex gap-4 text-base font-light leading-relaxed text-ink/70">
                    <span className="mt-2 h-px w-5 shrink-0 bg-champagne-dark/70" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
