import { motion } from 'framer-motion';
import { Reveal, RevealText, SectionLabel } from './ui/index.jsx';
import { programmes } from '../data/content.js';

export default function Programmes() {
  return (
    <section className="relative bg-[#F1ECE1] py-20 text-ink sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-8 lg:px-12 xl:px-20">
        <SectionLabel index="03" label="Our Expertise" />
        <RevealText
          lines={['Programs Designed', 'for Meaningful Growth.']}
          className="font-display font-light leading-[0.94] tracking-[-0.025em] mt-10 max-w-4xl text-[clamp(2.2rem,4.8vw,4.8rem)]"
          stagger={0.035}
        />
        <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {programmes.map((item, index) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: index * 0.03, ease: [0.22, 1, 0.36, 1] }}
              className="group border-t border-ink/12 pt-6"
            >
              <a href={`/programmes/${item.slug}/`} className="block focus-visible:outline-offset-8">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] sm:text-xs text-champagne-dark">{item.number}</span>
                <h3 className="mt-4 font-display text-2xl leading-tight text-ink transition-colors duration-500 group-hover:text-champagne-dark sm:text-[1.7rem]">{item.title}</h3>
                <Reveal as="p" className="mt-4 text-base font-light leading-[1.85] text-ink/70" delay={0.04} y={14} duration={0.6}>
                  {item.short}
                </Reveal>
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
