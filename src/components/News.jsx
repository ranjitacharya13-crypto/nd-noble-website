import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { ImageReveal, Reveal, RevealText, SectionLabel } from './ui/index.jsx';
import { news } from '../data/site.js';
import { lenisRef } from '../context/scrollStore.js';

function ArticleCard({ article, featured = false, compact = false, onOpen }) {
  return (
    <article className={`group ${featured ? '' : 'border-t border-ink/12'}`}>
      <a
        href={`/insights/${article.slug}/`}
        onClick={(event) => {
          if (onOpen) {
            event.preventDefault();
            onOpen(article);
          }
        }}
        className="block w-full text-left"
      >
        <ImageReveal
          src={article.image}
          alt={article.alt}
          width={article.imageSize?.width}
          height={article.imageSize?.height}
          className="w-full"
        />

        <div className={`${featured ? 'mt-8' : 'mt-5'}`}>
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/55 sm:text-xs">
            <span className="text-champagne-dark">{article.category}</span>
            <span className="h-px w-5 bg-ink/25" />
            <span>{article.date}</span>
            <span className="h-px w-5 bg-ink/25" />
            <span>{article.readTime}</span>
          </div>

          <h3
            className={`font-display font-light leading-[0.94] tracking-[-0.025em] mt-4 transition-colors duration-500 group-hover:text-champagne-dark ${
              featured
                ? 'text-[clamp(2rem,3.6vw,3.6rem)]'
                : compact
                  ? 'text-[clamp(1.35rem,1.7vw,1.8rem)]'
                  : 'text-[clamp(1.5rem,2vw,2.2rem)]'
            }`}
          >
            {article.title}
          </h3>

          {featured && (
            <p className="mt-4 max-w-xl text-base font-light leading-[1.85] text-ink/65 sm:text-lg">{article.excerpt}</p>
          )}

          <span className="relative inline-flex items-center gap-2 pb-1 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:ease-editorial hover:after:origin-left hover:after:scale-x-100 focus-visible:after:origin-left focus-visible:after:scale-x-100 font-mono text-[11px] uppercase tracking-[0.2em] sm:text-xs mt-5 text-ink/60 group-hover:text-champagne-dark">
            Read More
            <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
          </span>
        </div>
      </a>
    </article>
  );
}

function ArticleModal({ article, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    lenisRef.current?.stop();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      lenisRef.current?.start();
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-deep/80 p-4 backdrop-blur-md sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="article-dialog-title"
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        onClick={(event) => event.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto bg-ivory shadow-2xl"
      >
        <div className="flex justify-end bg-navy px-4 py-3">
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close article preview"
            className="inline-flex h-10 w-10 items-center justify-center text-ivory transition-colors hover:text-champagne"
          >
            <X size={19} strokeWidth={1.5} />
          </button>
        </div>

        <div className="w-full bg-navy-muted">
          <ImageReveal
          src={article.image}
          alt={article.alt}
          width={article.imageSize?.width}
          height={article.imageSize?.height}
          className="w-full"
        />
        </div>

        <div className="p-7 sm:p-12">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/55 sm:text-xs">
            <span className="text-champagne-dark">{article.category}</span>
            <span className="h-px w-5 bg-ink/25" />
            <span>{article.date}</span>
            <span className="h-px w-5 bg-ink/25" />
            <span>{article.readTime}</span>
          </div>

          <h2 id="article-dialog-title" className="font-display font-light leading-[0.94] tracking-[-0.025em] mt-6 text-[clamp(2.2rem,4vw,4rem)]">
            {article.title}
          </h2>
          <p className="mt-6 font-display text-xl italic text-ink/65 sm:text-2xl">{article.excerpt}</p>
          <p className="mt-6 text-base font-light leading-[1.9] text-ink/70 sm:text-lg">{article.body}</p>

          <div className="mt-8 border-t border-ink/12 pt-6">
            <p className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-ink/45 sm:text-xs">
              ND—NOBLE · Professional experience highlight
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function News() {
  const [selected, setSelected] = useState(null);
  const featured = news[0];
  const sidebar = news.slice(1, 3);
  const lower = news.slice(3, 6);

  return (
    <section id="insights" className="bg-ivory py-24 text-ink sm:py-32 lg:py-40">
      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-8 lg:px-12 xl:px-20">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <SectionLabel index="07" label="Latest News & Insights" />
            <RevealText
              lines={['Ideas worth', 'taking forward.']}
              className="font-display font-light leading-[0.94] tracking-[-0.025em] mt-10 text-[clamp(2.6rem,5.6vw,5.8rem)]"
            />
          </div>
          <Reveal as="p" className="max-w-xs text-base font-light leading-[1.75] text-ink/60 sm:text-lg" delay={0.05}>
            Perspectives on learning, leadership, technology and the people question.
          </Reveal>
        </div>

        <div className="mt-16 grid gap-14 lg:mt-24 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <ArticleCard article={featured} featured onOpen={setSelected} />
          <div className="flex flex-col justify-between gap-12">
            {sidebar.map((article) => (
              <ArticleCard key={article.id} article={article} compact onOpen={setSelected} />
            ))}
          </div>
        </div>

        <div className="mt-20 grid gap-10 border-t border-ink/12 pt-12 sm:grid-cols-2 lg:mt-28 lg:grid-cols-3">
          {lower.map((article) => (
            <ArticleCard key={article.id} article={article} onOpen={setSelected} />
          ))}
        </div>

        <p className="mt-14 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/45 sm:text-xs">
          Highlights from ND—NOBLE professional experiences and engagements.
        </p>
      </div>

      <AnimatePresence>
        {selected && <ArticleModal article={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
