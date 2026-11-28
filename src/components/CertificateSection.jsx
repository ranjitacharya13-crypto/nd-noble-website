import { motion } from 'framer-motion';
import { Award, BadgeCheck, GraduationCap } from 'lucide-react';
import WheelMark from './WheelMark.jsx';
import { Reveal, SectionLabel } from './ui/index.jsx';

const highlights = [
  {
    number: '01',
    icon: Award,
    title: 'Certificate of Completion',
    text: 'Receive a certificate after successfully completing an ND—NOBLE programme.',
  },
  {
    number: '02',
    icon: BadgeCheck,
    title: 'Recognition of Learning',
    text: 'Showcase the knowledge and skills gained through your learning journey.',
  },
  {
    number: '03',
    icon: GraduationCap,
    title: 'Professional Development',
    text: "Take another step towards your personal and professional growth.",
  },
];

function CertificateVisual() {
  return (
    <Reveal
      as="div"
      className="relative mx-auto w-full max-w-[30rem] lg:mx-0 lg:max-w-none"
      y={24}
      delay={0.1}
    >
      <div className="relative overflow-hidden border border-champagne/25 bg-navy-deep/70 p-5 shadow-[0_30px_80px_rgba(0,0,0,0.28)] sm:p-7">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(199,164,106,0.14),transparent_55%)]" aria-hidden="true" />
        <div className="absolute inset-3 border border-champagne/20" aria-hidden="true" />
        <div className="absolute inset-5 border border-champagne/10" aria-hidden="true" />

        <div className="relative border border-champagne/30 bg-[#F7F3EA] px-6 py-10 text-center text-ink sm:px-10 sm:py-12">
          <div className="absolute left-4 top-4 h-10 w-10 border-l border-t border-champagne-dark/50" aria-hidden="true" />
          <div className="absolute right-4 top-4 h-10 w-10 border-r border-t border-champagne-dark/50" aria-hidden="true" />
          <div className="absolute bottom-4 left-4 h-10 w-10 border-b border-l border-champagne-dark/50" aria-hidden="true" />
          <div className="absolute bottom-4 right-4 h-10 w-10 border-b border-r border-champagne-dark/50" aria-hidden="true" />

          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-champagne-dark sm:text-xs">ND—NOBLE</p>
          <p className="mt-5 font-display text-[clamp(2rem,4vw,3.2rem)] leading-[0.95] tracking-[-0.02em] text-navy">
            Certificate
            <span className="block italic text-champagne-dark">of Completion</span>
          </p>
          <div className="mx-auto mt-6 h-px w-20 bg-champagne-dark/40" aria-hidden="true" />
          <p className="mx-auto mt-6 max-w-[22rem] font-sans text-sm font-light leading-[1.8] text-ink/70 sm:text-base">
            Presented in recognition of learning, participation, and commitment to professional growth.
          </p>

          <div className="mt-10 flex items-end justify-between gap-6">
            <div className="text-left">
              <div className="h-px w-24 bg-ink/20 sm:w-32" aria-hidden="true" />
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/45 sm:text-[11px]">Participant</p>
            </div>
            <div className="relative flex h-20 w-20 shrink-0 items-center justify-center sm:h-24 sm:w-24">
              <div className="absolute inset-0 rounded-full border border-champagne-dark/40" aria-hidden="true" />
              <div className="absolute inset-2 rounded-full border border-champagne-dark/25" aria-hidden="true" />
              <WheelMark className="h-12 w-12 text-champagne-dark/80 sm:h-14 sm:w-14" />
            </div>
            <div className="text-right">
              <div className="ml-auto h-px w-24 bg-ink/20 sm:w-32" aria-hidden="true" />
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/45 sm:text-[11px]">ND—NOBLE</p>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function CertificateSection() {
  return (
    <section id="certification" className="relative overflow-hidden bg-navy py-24 text-ivory sm:py-32 lg:py-40">
      <div className="bg-noise pointer-events-none absolute inset-0 opacity-[0.045] mix-blend-overlay" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(199,164,106,0.14),transparent_58%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 top-16 text-champagne/[0.05] sm:-right-16 sm:top-10">
        <WheelMark className="h-[18rem] w-[18rem] sm:h-[26rem] sm:w-[26rem] lg:h-[34rem] lg:w-[34rem]" />
      </div>

      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-8 lg:px-12 xl:px-20 relative">
        <SectionLabel index="04" label="OUR CERTIFICATION" tone="gold" />

        <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 xl:gap-20">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-4xl font-display font-light leading-[0.95] tracking-[-0.025em] text-[clamp(2.7rem,5.9vw,6.3rem)]"
            >
              Learn What Matters.{' '}
              <span className="italic text-champagne">Get Certified</span>{' '}
              for What&apos;s Next.
            </motion.h2>

            <Reveal
              as="p"
              className="mt-8 max-w-2xl text-base font-light leading-[1.9] text-ivory/72 sm:text-lg"
              delay={0.08}
            >
              Every learning journey deserves recognition. At ND—NOBLE, participants who successfully complete our
              programmes receive a Certificate of Completion, acknowledging their learning, participation, and commitment
              to professional growth.
            </Reveal>

            <div className="mt-12 space-y-0 border-t border-white/12">
              {highlights.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.article
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.65, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="group grid gap-4 border-b border-white/12 py-7 transition-colors duration-500 hover:border-champagne/25 sm:grid-cols-[auto_auto_1fr] sm:gap-6"
                  >
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-champagne/75 sm:pt-1 sm:text-xs">{item.number}</span>
                    <span className="inline-flex h-11 w-11 items-center justify-center border border-champagne/30 bg-champagne/[0.08] text-champagne transition-colors duration-500 group-hover:bg-champagne/[0.14]">
                      <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-2xl leading-tight text-ivory sm:text-[2rem]">{item.title}</h3>
                      <p className="mt-3 max-w-xl text-base font-light leading-[1.85] text-ivory/62 transition-colors duration-500 group-hover:text-ivory/75">{item.text}</p>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>

          <div className="lg:pt-8">
            <CertificateVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
