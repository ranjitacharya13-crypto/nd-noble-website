import { useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Reveal, RevealText, SectionLabel } from './ui/index.jsx';
import { partners } from '../data/site.js';

const PARTNER_LABEL_CLASS =
  'flex min-h-[3rem] w-full items-center justify-center px-2 text-center font-partner-label text-[11px] font-semibold uppercase leading-[1.4] tracking-[0.1em] text-[#55514A] sm:min-h-[3.25rem] sm:text-xs sm:tracking-[0.12em] lg:text-[11px] xl:text-xs';

function PartnerLogo({ partner, interactive = true, className = '' }) {
  const logo = (
    <img
      src={partner.logo}
      alt={`${partner.name} logo`}
      width={partner.logoSize?.width}
      height={partner.logoSize?.height}
      loading="lazy"
      className={`h-full w-auto max-h-full max-w-full object-contain ${className}`.trim()}
    />
  );

  if (!interactive || !partner.url) return logo;

  return (
    <a
      href={partner.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${partner.name} ${partner.linkLabel || 'website'} (opens in a new tab)`}
      className="flex h-full w-full items-center justify-center"
    >
      {logo}
    </a>
  );
}

function PartnerName({ partner, interactive = true }) {
  const name = (
    <span className="block w-full font-mono text-center text-[11px] uppercase leading-relaxed tracking-[0.12em] text-ink/50 sm:text-xs">
      {partner.name}
    </span>
  );

  if (!interactive || !partner.url) return name;

  return (
    <a
      href={partner.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${partner.name} ${partner.linkLabel || 'website'} (opens in a new tab)`}
      className="inline-flex w-full items-center justify-center"
    >
      {name}
    </a>
  );
}

function MarqueeLogo({ partner, duplicate = false }) {
  const logo = (
    <img
      src={partner.logo}
      alt={duplicate ? '' : `${partner.name} logo`}
      aria-hidden={duplicate || undefined}
      width={partner.logoSize?.width}
      height={partner.logoSize?.height}
      loading="lazy"
      draggable="false"
      className="h-10 w-auto max-h-10 max-w-[8.5rem] object-contain sm:h-12 sm:max-h-12 sm:max-w-[10rem] lg:h-14 lg:max-h-14 lg:max-w-[11.5rem]"
    />
  );

  return (
    <div
      aria-hidden={duplicate || undefined}
      className="flex w-[11rem] shrink-0 items-center justify-center px-4 sm:w-[13rem] sm:px-5 lg:w-[15rem] lg:px-6"
    >
      {partner.url && !duplicate ? (
        <a
          href={partner.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${partner.name} ${partner.linkLabel || 'website'} (opens in a new tab)`}
          className="flex h-full w-full items-center justify-center opacity-75 transition-opacity duration-300 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-champagne-dark/50"
        >
          {logo}
        </a>
      ) : (
        <span className="flex h-full w-full items-center justify-center opacity-75">{logo}</span>
      )}
    </div>
  );
}

function PartnerCard({ partner, className = '' }) {
  return (
    <div
      className={`group flex h-full min-h-[12.5rem] flex-col items-center bg-ivory px-4 py-6 text-center transition-colors duration-500 hover:bg-white sm:min-h-[13.5rem] sm:px-5 sm:py-7 lg:min-h-[14.5rem] lg:px-4 xl:px-5 ${className}`.trim()}
    >
      <span className={`${PARTNER_LABEL_CLASS} transition-colors duration-500 group-hover:text-champagne-dark`}>
        {partner.label || '\u00A0'}
      </span>

      <span className="mt-5 flex h-[4.75rem] w-full max-w-[10.5rem] items-center justify-center sm:h-[5rem] sm:max-w-[11rem] lg:h-[5.25rem] lg:max-w-[10rem] xl:max-w-[11.5rem]">
        {partner.logo ? (
          <PartnerLogo partner={partner} />
        ) : (
          <PartnerName partner={partner} />
        )}
      </span>

      <span className="mt-5 flex min-h-[2.5rem] w-full items-center justify-center px-1 font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-ink/50 sm:text-[11px]">
        {partner.name}
      </span>
    </div>
  );
}

export default function Partners() {
  const viewportRef = useRef(null);
  const sequenceRef = useRef(null);
  const [repeats, setRepeats] = useState(2);
  const [duration, setDuration] = useState(28);

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const sequence = sequenceRef.current;
    if (!viewport || !sequence) return undefined;

    const update = () => {
      const sequenceWidth = sequence.scrollWidth;
      const viewportWidth = viewport.clientWidth;
      if (!sequenceWidth || !viewportWidth) return;

      const nextRepeats = Math.max(2, Math.ceil(viewportWidth / sequenceWidth) + 1);
      setRepeats((prev) => (prev === nextRepeats ? prev : nextRepeats));
      setDuration(Math.max(20, Math.round((sequenceWidth * nextRepeats) / 55)));
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(viewport);
    observer.observe(sequence);
    window.addEventListener('resize', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  const renderGroup = (copy) => (
    <div
      key={`marquee-group-${copy}`}
      aria-hidden={copy !== 0 || undefined}
      className="flex shrink-0 items-center"
    >
      {Array.from({ length: repeats }, (_, repeat) => (
        <div
          key={`marquee-group-${copy}-seq-${repeat}`}
          ref={copy === 0 && repeat === 0 ? sequenceRef : undefined}
          className="flex shrink-0 items-center"
        >
          {partners.map((partner, index) => (
            <MarqueeLogo
              key={`marquee-group-${copy}-seq-${repeat}-${partner.name}-${index}`}
              partner={partner}
              duplicate={copy !== 0}
            />
          ))}
        </div>
      ))}
    </div>
  );

  return (
    <section id="partners" className="overflow-hidden bg-[#EFEAE0] py-24 text-ink sm:py-32">
      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-8 lg:px-12 xl:px-20">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <SectionLabel index="08" label="Our Partners" />
            <RevealText
              lines={['In good company.']}
              className="font-display font-light leading-[0.94] tracking-[-0.025em] mt-10 text-[clamp(2.7rem,5.6vw,5.8rem)]"
            />
          </div>
          <Reveal as="p" className="max-w-sm text-base font-light leading-[1.75] text-ink/60 sm:text-lg" delay={0.05}>
            Collaborations that extend what thoughtful development can achieve.
          </Reveal>
        </div>
      </div>

      <div
        ref={viewportRef}
        className="group relative mt-12 w-full overflow-hidden border-y border-ink/10 bg-[#EFEAE0] [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)] sm:mt-14"
      >
        <div
          className="flex w-max items-center py-7 motion-reduce:animate-none animate-marquee group-hover:[animation-play-state:paused] sm:py-8 lg:py-9"
          style={{ '--marquee-duration': `${duration}s` }}
        >
          {[0, 1].map((copy) => renderGroup(copy))}
        </div>
      </div>

      <div className="mx-auto mt-14 w-full max-w-[1560px] px-6 sm:mt-16 sm:px-8 lg:px-12 xl:px-20">
        <div className="border border-ink/10 bg-ink/10 p-px">
          <div className="grid grid-cols-1 gap-px sm:grid-cols-6 lg:grid-cols-5">
            {partners.map((partner, index) => {
              const responsivePlacement =
                index === 3 ? 'sm:col-span-3 lg:col-span-1' :
                index === 4 ? 'sm:col-span-3 lg:col-span-1' :
                'sm:col-span-2 lg:col-span-1';

              return (
                <motion.div
                  key={partner.name}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className={responsivePlacement}
                >
                  <PartnerCard partner={partner} />
                </motion.div>
              );
            })}
          </div>
        </div>

        <p className="mt-8 font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-ink/45 sm:text-xs">
          Collaborations built on trust, shared values and a commitment to excellence.
        </p>
      </div>
    </section>
  );
}
