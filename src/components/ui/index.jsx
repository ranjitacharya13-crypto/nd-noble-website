import { useLayoutEffect, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const EASE = [0.22, 1, 0.36, 1];

const wordVariants = {
  hidden: { y: '112%', rotate: 2 },
  visible: { y: '0%', rotate: 0, transition: { duration: 1, ease: EASE } },
};

const charVariants = {
  hidden: { y: '115%', opacity: 0 },
  visible: { y: '0%', opacity: 1, transition: { duration: 0.95, ease: EASE } },
};

/** Editorial line-by-line text reveal. Lines are rendered as masked words. */
export function RevealText({
  lines,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  stagger = 0.045,
  once = true,
}) {
  const reduced = useReducedMotion();
  return (
    <Tag className={className}>
      <span className="sr-only">{lines.join(' ')}</span>
      <motion.span
        aria-hidden="true"
        className="block"
        initial={reduced ? false : 'hidden'}
        whileInView="visible"
        viewport={{ once, amount: 0.25 }}
        variants={{ visible: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      >
        {lines.map((line, lineIndex) => (
          <span className="block overflow-hidden pb-[0.08em]" key={`${line}-${lineIndex}`}>
            {line.split(' ').map((word, wordIndex) => (
              <motion.span
                className="inline-block will-change-transform mr-[0.24em] last:mr-0"
                variants={wordVariants}
                key={`${word}-${wordIndex}`}
              >
                {word}
              </motion.span>
            ))}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

/** Character-level kinetic typography used for the hero headline. */
export function KineticChars({ text, className = '', delay = 0, stagger = 0.022 }) {
  const reduced = useReducedMotion();
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden="true"
        className="inline-block"
        initial={reduced ? false : 'hidden'}
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      >
        {Array.from(text).map((char, index) =>
          char === ' ' ? (
            <span key={`space-${index}`} className="inline-block w-[0.27em]" />
          ) : (
            <span className="inline-block overflow-hidden pb-[0.04em] align-bottom" key={`${char}-${index}`}>
              <motion.span className="inline-block will-change-transform" variants={charVariants}>
                {char}
              </motion.span>
            </span>
          ),
        )}
      </motion.span>
    </span>
  );
}

/**
 * Photographs must remain fully visible (including watermark strip) — no
 * cropping, scaling or parallax. The reveal uses a clip-path mask that ends at
 * full visibility, preserving the original aspect ratio and content.
 */
export function ImageReveal({ src, alt, className = '', delay = 0, width, height }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      data-cursor="view"
      className={`overflow-hidden ${className}`.trim()}
      initial={reduced ? false : { opacity: 0.92, clipPath: 'inset(0 0 18% 0)' }}
      whileInView={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.1, delay, ease: EASE }}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="block h-auto w-full object-contain"
      />
    </motion.div>
  );
}

/** Animated numeric highlight. */
export function Counter({ value, suffix = '', className = '' }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    if (!ref.current) return undefined;
    if (reduced) {
      ref.current.textContent = `${value}${suffix}`;
      return undefined;
    }

    const counter = { current: 0 };
    const tween = gsap.to(counter, {
      current: value,
      duration: 2,
      ease: 'power2.out',
      scrollTrigger: { trigger: ref.current, start: 'top 92%', once: true },
      onUpdate: () => {
        if (ref.current) ref.current.textContent = `${Math.round(counter.current)}${suffix}`;
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [value, suffix, reduced]);

  return (
    <span ref={ref} className={className}>
      0{suffix}
    </span>
  );
}

/** Magnetic-style interactive button / link. */
export function MagneticButton({
  children,
  href,
  onClick,
  variant = 'gold',
  className = '',
  type = 'button',
  ariaLabel,
  disabled = false,
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.45 });
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.45 });
  const reduced = useReducedMotion();

  const handleMove = (event) => {
    if (reduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * 0.2);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.25);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const Component = href ? motion.a : motion.button;

  const base =
    'relative inline-flex max-w-full items-center justify-center gap-3 rounded-none px-6 py-4 text-center font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-500 disabled:cursor-not-allowed disabled:opacity-60 sm:gap-4 sm:px-7 sm:tracking-[0.18em] sm:text-xs';
  const variants = {
    gold: 'bg-champagne text-navy hover:bg-champagne-light',
    outline:
      'border border-champagne/50 text-champagne hover:border-champagne hover:bg-champagne/10',
    dark: 'bg-navy text-ivory hover:bg-navy-soft',
  };

  return (
    <Component
      href={href}
      onClick={onClick}
      type={href ? undefined : type}
      disabled={href ? undefined : disabled}
      aria-label={ariaLabel}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      onBlur={reset}
      style={{ x: springX, y: springY }}
      className={`${base} ${variants[variant] ?? variants.gold} ${className}`}
    >
      <span
        style={{ backgroundColor: variant === 'gold' ? '#C7A46A' : undefined }}
        className="relative z-10 flex items-center gap-4"
      >
        {children}
      </span>
    </Component>
  );
}

export function SectionLabel({ index, label, tone = 'dark', className = '' }) {
  const toneClass = tone === 'gold' ? 'text-champagne' : tone === 'light' ? 'text-ivory/75' : 'text-ink/75';
  return (
    <div className={`flex items-center gap-4 ${toneClass} ${className}`}>
      <span className="font-mono text-[11px] uppercase tracking-[0.22em] sm:text-xs">{index}</span>
      <span className="h-px w-10 bg-current opacity-60" />
      <span className="font-mono text-[11px] uppercase tracking-[0.22em] sm:text-xs">{label}</span>
    </div>
  );
}

export function ArrowLink({ children, href, onClick, tone = 'dark', className = '' }) {
  const toneClass = tone === 'gold' ? 'text-champagne' : tone === 'light' ? 'text-ivory' : 'text-ink';
  return (
    <a
      href={href}
      onClick={onClick}
      className={`group/link relative inline-flex items-center gap-2 pb-1 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:ease-editorial hover:after:origin-left hover:after:scale-x-100 focus-visible:after:origin-left focus-visible:after:scale-x-100 font-mono text-[11px] uppercase tracking-[0.2em] sm:text-xs ${toneClass} ${className}`}
    >
      {children}
      <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" className="transition-transform duration-500 ease-editorial group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
    </a>
  );
}

export function Reveal({
  as = 'div',
  children,
  className = '',
  delay = 0,
  y = 22,
  duration = 0.75,
  once = true,
  amount = 0.2,
  blur = false,
}) {
  const reduced = useReducedMotion();
  const Comp = motion[as] || motion.div;
  return (
    <Comp
      className={className}
      initial={reduced ? false : { opacity: 0, y, filter: blur ? 'blur(6px)' : 'blur(0px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </Comp>
  );
}
