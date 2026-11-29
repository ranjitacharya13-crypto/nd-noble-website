import PageShell from '../components/PageShell.jsx';
import PageBreadcrumb from '../components/PageBreadcrumb.jsx';
import WheelMark from '../components/WheelMark.jsx';
import { ImageReveal, MagneticButton, Reveal, SectionLabel } from '../components/ui/index.jsx';
import { insights, programmeBySlug } from '../data/content.js';

export default function InsightPage({ article }) {
  const relatedProgramme = programmeBySlug[article.relatedProgramme];
  const relatedArticles = insights.filter((item) => item.slug !== article.slug).slice(0, 3);

  return (
    <PageShell>
      <article id="top">
        <header className="relative isolate overflow-hidden bg-navy pt-28 text-ivory sm:pt-32 lg:pt-40">
          <div className="bg-noise pointer-events-none absolute inset-0 z-0 opacity-[0.045] mix-blend-overlay" aria-hidden="true" />
          <div className="pointer-events-none absolute -left-32 -top-40 z-0 text-champagne/[0.07]" aria-hidden="true">
            <WheelMark className="h-[38rem] w-[38rem]" />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-[1560px] px-6 pb-16 sm:px-8 lg:px-12 lg:pb-24 xl:px-20">
            <PageBreadcrumb
              items={[
                { label: 'Home', href: '/' },
                { label: 'Insights', href: '/#insights' },
                { label: article.title },
              ]}
            />

            <div className="mt-12 grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-24">
              <div>
                <SectionLabel index="07" label={article.category} tone="gold" />
                <h1 className="mt-8 font-display font-light leading-[0.96] tracking-[-0.025em] text-[clamp(2.8rem,6.6vw,6.4rem)]">
                  {article.title}
                </h1>
                <p className="mt-8 max-w-2xl text-lg font-light leading-[1.85] text-ivory/75 sm:text-xl">
                  {article.excerpt}
                </p>
                <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-ivory/70 sm:text-xs">
                  By {article.author} · Professional experience highlight · {article.context}
                </p>
              </div>
              <div className="mx-auto w-full max-w-[520px] lg:mx-0">
                <ImageReveal
                  src={article.image}
                  alt={article.imageAlt}
                  width={article.imageSize.width}
                  height={article.imageSize.height}
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </header>

        <div className="bg-ivory py-20 text-ink sm:py-28 lg:py-32">
          <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-8 lg:px-12 xl:px-20">
            <div className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
              <div>
                <SectionLabel index="01" label="The perspective" />
                <p className="mt-8 font-mono text-[11px] uppercase leading-[1.8] tracking-[0.18em] text-ink/75 sm:text-xs">
                  {article.label}
                </p>
              </div>

              <div className="grid max-w-3xl gap-6 text-base font-light leading-[1.95] text-ink/70 sm:text-lg">
                {article.intro.map((paragraph) => (
                  <Reveal as="p" key={paragraph}>
                    {paragraph}
                  </Reveal>
                ))}
                <p className="border-l border-champagne-dark/60 pl-6 font-display text-xl italic leading-relaxed text-ink sm:text-2xl">
                  {article.sourceBody}
                </p>
              </div>
            </div>

            <div className="mt-20 grid gap-12 border-t border-ink/12 pt-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
              <div>
                <SectionLabel index="02" label="What the experience highlights" />
                <h2 className="mt-8 font-display font-light leading-[0.96] tracking-[-0.025em] text-[clamp(2rem,3.8vw,3.6rem)]">
                  Ideas worth taking forward.
                </h2>
              </div>
              <div className="grid gap-12">
                {article.sections.map((section, index) => (
                  <section key={section.heading}>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/75 sm:text-xs">
                      {String(index + 1).padStart(2, '0')}
                    </p>
                    <h3 className="mt-4 font-display text-2xl leading-tight text-ink sm:text-3xl">{section.heading}</h3>
                    <div className="mt-5 grid gap-4 text-base font-light leading-[1.9] text-ink/70 sm:text-lg">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </div>

            <div className="mt-20 grid gap-12 border-t border-ink/12 pt-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
              <SectionLabel index="03" label="Key takeaways" />
              <ul className="grid gap-4 sm:grid-cols-2">
                {article.takeaways.map((takeaway) => (
                  <li key={takeaway} className="flex gap-4 border-t border-ink/12 pt-5 text-base font-light leading-[1.8] text-ink/70 sm:text-lg">
                    <span aria-hidden="true" className="mt-3 h-px w-5 shrink-0 bg-champagne-dark/70" />
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <section className="bg-[#F1ECE1] py-20 text-ink sm:py-28 lg:py-32">
          <div className="mx-auto grid w-full max-w-[1560px] gap-12 px-6 sm:px-8 lg:grid-cols-[1fr_1fr] lg:gap-24 lg:px-12 xl:px-20">
            <div>
              <SectionLabel index="04" label="Related expertise" />
              <h2 className="mt-8 font-display font-light leading-[0.96] tracking-[-0.025em] text-[clamp(2rem,4vw,3.8rem)]">
                Continue with a relevant programme.
              </h2>
              <div className="mt-10">
                <a
                  href={`/programmes/${relatedProgramme.slug}/`}
                  className="group/link relative inline-flex items-center gap-2 pb-1 font-mono text-[11px] uppercase tracking-[0.2em] text-ink transition-colors hover:text-champagne-dark sm:text-xs"
                >
                  {relatedProgramme.title}
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
              <p className="mt-6 max-w-xl text-base font-light leading-[1.85] text-ink/65 sm:text-lg">
                {relatedProgramme.short}
              </p>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/75 sm:text-xs">More insights</p>
              <ul className="mt-8 border-t border-ink/12">
                {relatedArticles.map((item) => (
                  <li key={item.slug} className="border-b border-ink/12 py-6">
                    <a href={`/insights/${item.slug}/`} className="group block">
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/75">{item.category}</p>
                      <h3 className="mt-3 font-display text-2xl leading-snug transition-colors duration-500 group-hover:text-champagne-dark sm:text-3xl">
                        {item.title}
                      </h3>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-navy py-20 text-ivory sm:py-28">
          <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-8 lg:px-12 xl:px-20">
            <h2 className="font-display font-light leading-[0.96] tracking-[-0.025em] text-[clamp(2.2rem,4.4vw,4.4rem)]">
              Bring the conversation to your context.
            </h2>
            <div className="mt-10">
              <MagneticButton href="/#contact" variant="gold">
                Start a conversation
              </MagneticButton>
            </div>
          </div>
        </section>
      </article>
    </PageShell>
  );
}
