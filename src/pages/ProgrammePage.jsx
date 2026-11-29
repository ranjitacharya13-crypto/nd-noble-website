import PageShell from '../components/PageShell.jsx';
import PageBreadcrumb from '../components/PageBreadcrumb.jsx';
import WheelMark from '../components/WheelMark.jsx';
import { ImageReveal, MagneticButton, Reveal, SectionLabel } from '../components/ui/index.jsx';
import { approachCopy, programmeBySlug } from '../data/content.js';

function ListBlock({ title, items, tone = 'dark' }) {
  const isDark = tone === 'light';
  return (
    <div>
      <h3 className={`font-display text-2xl sm:text-3xl ${isDark ? 'text-ivory' : 'text-ink'}`}>{title}</h3>
      <ul className={`mt-5 grid gap-3 border-t pt-5 ${isDark ? 'border-white/15 text-ivory/70' : 'border-ink/12 text-ink/70'}`}>
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-base font-light leading-[1.8]">
            <span aria-hidden="true" className="mt-3 h-px w-4 shrink-0 bg-champagne-dark/70" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ProgrammePage({ programme }) {
  const related = programme.related.map((slug) => programmeBySlug[slug]).filter(Boolean);

  return (
    <PageShell>
      <section id="top" className="relative isolate overflow-hidden bg-navy pt-28 text-ivory sm:pt-32 lg:pt-40">
        <div className="bg-noise pointer-events-none absolute inset-0 z-0 opacity-[0.045] mix-blend-overlay" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-32 -top-40 z-0 text-champagne/[0.07]" aria-hidden="true">
          <WheelMark className="h-[36rem] w-[36rem]" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1560px] px-6 pb-20 sm:px-8 lg:px-12 lg:pb-28 xl:px-20">
          <PageBreadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Programmes', href: '/#expertise' },
              { label: programme.title },
            ]}
          />

          <div className="mt-12 grid gap-14 lg:mt-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-24 lg:items-center">
            <div>
              <SectionLabel index={programme.number} label={programme.eyebrow} tone="gold" />
              <h1 className="mt-8 font-display font-light leading-[0.94] tracking-[-0.025em] text-[clamp(2.8rem,7vw,7rem)]">
                {programme.title}
              </h1>
              <p className="mt-8 max-w-2xl text-lg font-light leading-[1.85] text-ivory/75 sm:text-xl">
                {programme.short}
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <MagneticButton href="/#contact" variant="gold">
                  {programme.enquiryCta ?? 'Enquire about this programme'}
                </MagneticButton>
                <a
                  href="/#expertise"
                  className="font-mono text-[11px] uppercase tracking-[0.2em] text-ivory/65 transition-colors hover:text-champagne sm:text-xs"
                >
                  ← Back to all expertise
                </a>
              </div>
            </div>

            <div className="mx-auto w-full max-w-[560px] lg:mx-0">
              <ImageReveal
                src={programme.image.src}
                alt={programme.image.alt}
                width={programme.image.size.width}
                height={programme.image.size.height}
                className="w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20 text-ink sm:py-28 lg:py-32">
        <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-8 lg:px-12 xl:px-20">
          <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
            <div>
              <SectionLabel index="01" label="Programme overview" />
              <h2 className="mt-8 font-display font-light leading-[0.96] tracking-[-0.025em] text-[clamp(2.2rem,4.4vw,4.4rem)]">
                Purposeful development, shaped around real context.
              </h2>
            </div>
            <div className="grid gap-6 text-base font-light leading-[1.9] text-ink/70 sm:text-lg">
              {programme.intro.map((paragraph) => (
                <Reveal as="p" key={paragraph}>
                  {paragraph}
                </Reveal>
              ))}
              <p className="border-t border-ink/12 pt-6 font-mono text-[11px] uppercase leading-[1.8] tracking-[0.16em] text-ink/75 sm:text-xs">
                ND—NOBLE begins by understanding people, goals and context before shaping the learning path.
              </p>
            </div>
          </div>

          <div className="mt-20 grid gap-12 border-t border-ink/12 pt-14 sm:grid-cols-2 lg:mt-28 lg:gap-20">
            <ListBlock title="What this programme focuses on" items={programme.focus} />
            <ListBlock title="Who it is relevant for" items={programme.audiences} />
          </div>

          <div className="mt-20 grid gap-12 border-t border-ink/12 pt-14 sm:grid-cols-2 lg:mt-24 lg:gap-20">
            <ListBlock title="Development areas" items={programme.outcomes} />
            <ListBlock title="Example use cases" items={programme.useCases} />
          </div>

          <div className="mt-20 grid gap-12 border-t border-ink/12 pt-14 sm:grid-cols-2 lg:mt-20 lg:gap-20">
            <ListBlock title="Practical benefits" items={programme.benefits} />
            <div>
              <h3 className="font-display text-2xl sm:text-3xl text-ink">Before you enquire</h3>
              <p className="mt-5 border-t border-ink/12 pt-5 text-base font-light leading-[1.8] text-ink/70">
                {programme.enquiryPrompt}
              </p>
              <a
                href="/#contact"
                className="mt-6 inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-champagne-dark transition-colors hover:text-ink sm:text-xs"
              >
                Share your context ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F1ECE1] py-20 text-ink sm:py-28 lg:py-32">
        <div className="mx-auto grid w-full max-w-[1560px] gap-12 px-6 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24 lg:px-12 xl:px-20">
          <div>
            <SectionLabel index="02" label="Related evidence" />
            <h2 className="mt-8 font-display font-light leading-[0.96] tracking-[-0.025em] text-[clamp(2.2rem,4.2vw,4rem)]">
              Grounded in published experience.
            </h2>
            <Reveal as="p" className="mt-8 max-w-xl text-base font-light leading-[1.9] text-ink/70 sm:text-lg">
              {programme.example.text}
            </Reveal>
            <div className="mt-8">
              <a
                href={programme.example.href}
                target={programme.example.external ? '_blank' : undefined}
                rel={programme.example.external ? 'noopener noreferrer' : undefined}
                className="group/link relative inline-flex items-center gap-2 pb-1 font-mono text-[11px] uppercase tracking-[0.2em] text-ink transition-colors hover:text-champagne-dark sm:text-xs"
              >
                {programme.example.title}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="border-t border-ink/12 pt-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/75 sm:text-xs">Our five-step approach</p>
            <ol className="mt-8 grid gap-6">
              {approachCopy.map((step) => (
                <li key={step.number} className="flex gap-6 border-b border-ink/10 pb-6">
                  <span className="font-mono text-[11px] text-ink/75 sm:text-xs">{step.number}</span>
                  <div>
                    <h3 className="font-display text-2xl text-ink sm:text-3xl">{step.title}</h3>
                    <p className="mt-2 text-base font-light leading-[1.8] text-ink/65">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20 text-ink sm:py-28 lg:py-32">
        <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-8 lg:px-12 xl:px-20">
          <SectionLabel index="03" label="Common questions" />
          <h2 className="mt-8 font-display font-light leading-[0.96] tracking-[-0.025em] text-[clamp(2.2rem,4.2vw,4rem)]">
            Clear answers before you enquire.
          </h2>
          <div className="mt-14 grid gap-12 border-t border-ink/12 pt-12 lg:grid-cols-3 lg:gap-10">
            {programme.faqs.map((faq) => (
              <article key={faq.question}>
                <h3 className="font-display text-2xl leading-snug text-ink sm:text-[1.7rem]">{faq.question}</h3>
                <p className="mt-4 text-base font-light leading-[1.85] text-ink/70">{faq.answer}</p>
              </article>
            ))}
            <article>
              <h3 className="font-display text-2xl leading-snug text-ink sm:text-[1.7rem]">What should we share when we enquire?</h3>
              <p className="mt-4 text-base font-light leading-[1.85] text-ink/70">
                ND—NOBLE will ask about the people involved, their goals and the context before shaping the learning path. Sharing the group, the situations they face and what you want them to do differently helps define appropriate objectives.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-navy py-20 text-ivory sm:py-28 lg:py-32">
        <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-8 lg:px-12 xl:px-20">
          <SectionLabel index="04" label="Continue exploring" tone="gold" />
          <h2 className="mt-8 font-display font-light leading-[0.96] tracking-[-0.025em] text-[clamp(2.2rem,4.2vw,4rem)]">
            Related programmes.
          </h2>
          <div className="mt-14 grid gap-10 border-t border-white/15 pt-10 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <a key={item.slug} href={`/programmes/${item.slug}/`} className="group block">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-champagne">{item.number}</p>
                <h3 className="mt-4 font-display text-2xl leading-snug transition-colors duration-500 group-hover:text-champagne sm:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-4 text-base font-light leading-[1.8] text-ivory/70">{item.short}</p>
                <span className="mt-5 inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-champagne">
                  View programme ↗
                </span>
              </a>
            ))}
          </div>
          <div className="mt-16 border-t border-white/15 pt-10">
            <MagneticButton href="/#contact" variant="outline">
              Start a conversation
            </MagneticButton>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
