import { useEffect, useLayoutEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import WheelMark from './WheelMark.jsx';
import { KineticChars, MagneticButton } from './ui/index.jsx';
import { useScrollTo } from '../context/scrollStore.js';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const contentRef = useRef(null);
  const reduced = useReducedMotion();
  const scrollTo = useScrollTo();

  // Keep the muted background video running even if the browser pauses it
  // while the tab is backgrounded or after a source reload.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    const resume = () => {
      if (document.hidden) return;
      const playback = video.play();
      playback?.catch(() => {});
    };

    resume();
    video.addEventListener('canplay', resume);
    video.addEventListener('pause', resume);
    document.addEventListener('visibilitychange', resume);

    return () => {
      video.removeEventListener('canplay', resume);
      video.removeEventListener('pause', resume);
      document.removeEventListener('visibilitychange', resume);
    };
  }, []);

  useLayoutEffect(() => {
    if (reduced) return undefined;
    const ctx = gsap.context(() => {
      gsap.to(contentRef.current, {
        yPercent: 9,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-navy text-ivory"
    >
      <video
        ref={videoRef}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
        src="/videos/noble-background.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
      />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-navy-deep/45" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-[22%] -top-[28%] z-[1] h-[120vw] w-[120vw] rounded-full bg-[radial-gradient(circle,rgba(199,164,106,0.13),transparent_62%)] lg:-right-[12%] lg:top-[-35%] lg:h-[90vw] lg:w-[90vw]"
        aria-hidden="true"
      />
      <div className="bg-grid-lines bg-lines pointer-events-none absolute inset-0 z-[1] opacity-70" aria-hidden="true" />
      <div className="bg-noise pointer-events-none absolute inset-0 z-[1] opacity-[0.045] mix-blend-overlay" aria-hidden="true" />

      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-8 lg:px-12 xl:px-20 relative z-10 flex flex-1 flex-col justify-center pb-24 pt-28 sm:pb-24 lg:pb-16 lg:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex items-center gap-4 text-champagne lg:mb-12"
        >
          <WheelMark className="h-7 w-7" />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] sm:text-xs">An Expert Pinnacle Consultancy</span>
        </motion.div>

        <div ref={contentRef}>
          <h1 className="max-w-full">
            <KineticChars
              text="Excellence"
              className="font-display font-light leading-[0.94] tracking-[-0.025em] block text-[clamp(2.7rem,11.5vw,11.5rem)] text-ivory sm:whitespace-nowrap"
              delay={0.45}
              stagger={0.045}
            />
            <KineticChars
              text="Begins With"
              className="font-display font-light italic leading-[0.9] tracking-[-0.02em] block text-[clamp(2.35rem,8.8vw,8.6rem)] text-champagne sm:whitespace-nowrap sm:pl-[6vw]"
              delay={0.7}
              stagger={0.04}
            />
            <KineticChars
              text="the Right Direction."
              className="font-display font-light leading-[0.94] tracking-[-0.025em] block text-[clamp(1.8rem,6.8vw,6.6rem)] text-ivory/90 sm:whitespace-nowrap"
              delay={0.95}
              stagger={0.028}
            />
          </h1>

          <div className="mt-12 flex flex-col gap-10 lg:mt-12 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <motion.p
                initial={{ opacity: 1, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 1.45, ease: [0.22, 1, 0.36, 1] }}
                className="text-base font-light leading-[1.85] text-ivory/75 sm:text-lg"
              >
                Empowering individuals and organizations through professional training, coaching and transformative
                learning experiences.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
                className="mt-4 text-sm font-light leading-[1.8] text-ivory/60 sm:text-base"
              >
                ND—NOBLE brings together professional experience, practical learning and a people-focused approach to
                create meaningful development experiences.
              </motion.p>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <MagneticButton
                href="#expertise"
                onClick={(event) => {
                  event.preventDefault();
                  scrollTo('#expertise');
                }}
                variant="gold"
              >
                Explore Our Expertise
                <span aria-hidden="true">↗</span>
              </MagneticButton>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.75 }}
          className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/15 pt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-ivory/55 sm:gap-x-12 sm:text-xs lg:mt-14"
        >
          <span>Training</span>
          <span className="h-1 w-1 rounded-full bg-champagne/70" />
          <span>Coaching</span>
          <span className="h-1 w-1 rounded-full bg-champagne/70" />
          <span>Learning &amp; Development</span>
          <span className="ml-auto hidden lg:inline">ND—NOBLE · 2026</span>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 [writing-mode:vertical-rl] lg:block">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] sm:text-xs text-ivory/45">Advocating excellence since the first conversation</span>
      </div>

      <button
        type="button"
        onClick={() => scrollTo('#about')}
        className="absolute bottom-7 right-6 z-20 hidden items-center gap-4 text-ivory/60 transition-colors hover:text-champagne sm:flex lg:right-12"
        aria-label="Scroll to about section"
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] sm:text-xs">Scroll</span>
        <span className="relative block h-14 w-px overflow-hidden bg-white/20">
          <span className="animate-scroll-cue absolute inset-x-0 top-0 block h-6 bg-champagne" />
        </span>
      </button>
    </section>
  );
}
