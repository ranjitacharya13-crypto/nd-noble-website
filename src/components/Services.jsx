import { motion } from 'framer-motion';
import { ArrowLink, ImageReveal, Reveal, RevealText, SectionLabel } from './ui/index.jsx';
import { services } from '../data/site.js';
import { useScrollTo } from '../context/scrollStore.js';

function ServiceRow({ service, index }) {
  const scrollTo = useScrollTo();
  const isReversed = index === 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative grid gap-12 border-t border-ink/12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-20 lg:py-24"
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-4 font-display text-[7rem] leading-none text-ink/[0.035] sm:top-6 sm:text-[13rem] lg:text-[18rem] xl:text-[22rem] ${
          isReversed ? 'right-2 sm:right-4 lg:right-[42%]' : 'right-2 sm:right-4'
        }`}
      >
        {service.number}
      </span>

      <div className={`relative z-10 ${isReversed ? 'lg:order-2 lg:pl-10' : 'lg:pr-10'}`}>
        <div className="flex items-center gap-5">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] sm:text-xs text-champagne-dark">Service {service.number}</span>
          <span className="h-px w-10 bg-ink/25" />
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] sm:text-xs text-ink/50">{service.kicker}</span>
        </div>

        <RevealText
          lines={service.displayLines}
          className="font-display font-light leading-[0.94] tracking-[-0.025em] mt-8 text-[clamp(3rem,6.2vw,6.4rem)]"
          stagger={0.06}
        />

        <p className="mt-6 font-display text-2xl italic text-ink/60 sm:text-3xl">{service.lead}</p>
        <Reveal as="p" className="mt-7 max-w-lg text-base font-light leading-[1.85] text-ink/70 sm:text-lg" delay={0.08}>
          {service.description}
        </Reveal>

        <motion.div
          className="mt-9 flex flex-wrap gap-2"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ visible: { transition: { staggerChildren: 0.05, delayChildren: 0.12 } } }}
        >
          {service.topics.map((topic) => (
            <motion.span
              key={topic}
              variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.45 } } }}
              className="border border-ink/15 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink/60 transition-colors duration-500 group-hover:border-champagne-dark/50 group-hover:text-ink/80"
            >
              {topic}
            </motion.span>
          ))}
        </motion.div>

        <div className="mt-10">
          <ArrowLink
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              scrollTo('#contact');
            }}
          >
            Enquire about this programme
          </ArrowLink>
          {service.programmeSlug && (
            <div className="mt-5">
              <ArrowLink href={`/programmes/${service.programmeSlug}/`}>
                View programme details
              </ArrowLink>
            </div>
          )}
        </div>
      </div>

      <div className={`relative ${isReversed ? 'lg:order-1' : ''}`}>
        <div className={`mx-auto flex w-full max-w-[620px] flex-col gap-8 ${isReversed ? 'lg:mr-0' : 'lg:ml-auto'}`}>
          <ImageReveal
            src={service.imagePrimary}
            alt={service.altPrimary}
            width={service.primarySize?.width}
            height={service.primarySize?.height}
            className="w-full"
          />
          <ImageReveal
            src={service.imageSecondary}
            alt={service.altSecondary}
            width={service.secondarySize?.width}
            height={service.secondarySize?.height}
            className="w-[78%] self-start"
          />

          <div className="flex w-fit max-w-full items-center gap-3 bg-navy px-5 py-4 text-ivory">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] sm:text-xs text-champagne">ND—NOBLE</span>
            <span className="h-px w-6 bg-white/25" />
            <span className="font-display text-lg italic sm:text-xl">Practise with purpose</span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Services() {
  return (
    <section id="expertise" className="relative bg-[#F1ECE1] py-24 text-ink sm:py-32 lg:py-40">
      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-8 lg:px-12 xl:px-20">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <SectionLabel index="02" label="Our Services" />
            <RevealText
              lines={['Distinct disciplines.', 'One standard of excellence.']}
              className="font-display font-light leading-[0.94] tracking-[-0.025em] mt-10 max-w-4xl text-[clamp(2.4rem,5.2vw,5.4rem)]"
              stagger={0.035}
            />
          </div>
          <p className="max-w-xs text-base font-light leading-[1.75] text-ink/60 sm:text-lg">
            Three complementary pathways — designed to develop capability where it matters most.
          </p>
        </div>

        <div className="mt-16 lg:mt-24">
          {services.map((service, index) => (
            <ServiceRow key={service.number} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
