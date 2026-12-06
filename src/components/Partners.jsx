import { useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Reveal, RevealText, SectionLabel } from './ui/index.jsx';
import { partners } from '../data/site.js';

const PARTNER_LABEL_CLASS =
  'flex min-h-[3rem] w-full items-center justify-center px-2 text-center font-sans text-[10px] font-semibold uppercase leading-[1.45] tracking-[0.18em] text-ink/55 sm:min-h-[3.25rem] sm:text-[11px]';

function PartnerLogo({ partner, interactive = true, className = '' }) {
  const logo = partner.logo ? (
    <img
      src={partner.logo}
      alt={`${partner.name} logo`}
      width={partner.logoSize?.width}
      height={partner.logoSize?.height}
      loading="lazy"
      className={`h-full w-auto max-h-full max-w-full object-contain ${className}`.trim()}
    />
  ) : (
    <span className="flex h-full w-full items-center justify-center px-2 text-center font-display text-[1.6rem] leading-none tracking-[0.01em] text-ink/75 sm:text-[1.8rem]">
      {partner.name}
    </span>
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
    <span className="block w-full text-center font-sans text-[11px] font-medium uppercase leading-[1.7] tracking-[0.14em] text-ink/60 sm:text-[11px]">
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
  const content = partner.logo ? (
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
  ) : (
    <span
      aria-hidden={duplicate || undefined}
      className="text-center font-display text-xl leading-none tracking-[0.01em] text-ink/60 sm:text-2xl"
    >
      {partner.name}
    </span>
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
          className="flex h-full w-full items-center justify-center opacity-70 transition-opacity duration-300 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-champagne-dark/50"
        >
          {content}
        </a>
      ) : (
        <span className="flex h-full w-full items-center justify-center opacity-70">{content}</span>
      )}
    </div>
  );
}

function PartnerCard({ partner, className = '' }) {
  return (
    <div
      className={`group flex h-full min-h-[13.5rem] flex-col items-center justify-start bg-[#F8F5EF] px-5 py-7 text-center transition-colors duration-300 hover:bg-white sm:min-h-[14.5rem] sm:px-6 sm:py-8 ${className}`.trim()}
    >
      <span className={`${PARTNER_LABEL_CLASS} transition-colors duration-300 group-hover:text-champagne-dark`}>
        {partner.label || '\u00A0'}
      </span>

      <span className="mt-6 flex h-[5.25rem] w-full max-w-[11.5rem] items-center justify-center sm:h-[5.75rem] sm:max-w-[12rem]">
        <PartnerLogo partner={partner} />
      </span>

      <span className="mt-6 flex min-h-[2.75rem] w-full items-start justify-center px-1">
        <PartnerName partner={partner} />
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
    <section id="partners" className="overflow-hidden bg-[#F6F2EA] py-24 text-ink sm:py-32">
      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-8 lg:px-12 xl:px-20">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <SectionLabel index="08" label="Our Partners" />
            <RevealText
              lines={['In good company.']}
              className="mt-10 font-display text-[clamp(2.7rem,5.6vw,5.8rem)] font-light leading-[0.94] tracking-[-0.025em]"
            />
          </div>
          <Reveal as="p" className="max-w-sm text-base font-light leading-[1.75] text-ink/60 sm:text-lg" delay={0.05}>
            Collaborations that extend what thoughtful development can achieve.
          </Reveal>
        </div>
      </div>

      <div
        ref={viewportRef}
        className="group relative mt-12 w-full overflow-hidden border-y border-ink/10 bg-[#F6F2EA] [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)] sm:mt-14"
      >
        <div
          className="flex w-max items-center py-7 motion-reduce:animate-none animate-marquee group-hover:[animation-play-state:paused] sm:py-8 lg:py-9"
          style={{ '--marquee-duration': `${duration}s` }}
        >
          {[0, 1].map((copy) => renderGroup(copy))}
        </div>
      </div>

      <div className="mx-auto mt-14 w-full max-w-[1560px] px-6 sm:mt-16 sm:px-8 lg:px-12 xl:px-20">
        <div className="overflow-hidden border border-ink/10 bg-[#F8F5EF]">
          <div className="grid grid-cols-1 divide-y divide-ink/10 sm:grid-cols-2 sm:divide-y-0 md:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-y-0">
            {partners.map((partner, index) => {
              const tabletBorder =
                index % 2 === 0 ? 'sm:border-r sm:border-ink/10 lg:border-r-0' : '';
              const mdBorder =
                index % 3 !== 2 ? 'md:border-r md:border-ink/10 lg:border-r-0' : 'md:border-r-0 lg:border-r-0';

              return (
                <motion.div
                  key={partner.name}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className={`min-w-0 ${tabletBorder} ${mdBorder}`.trim()}
                >
                  <PartnerCard partner={partner} />
                </motion.div>
              );
            })}
          </div>
        </div>

        <p className="mt-8 font-sans text-[11px] uppercase leading-relaxed tracking-[0.16em] text-ink/45 sm:text-xs">
          Collaborations built on trust, shared values and a commitment to excellence.
        </p>
      </div>
    </section>
  );
}
