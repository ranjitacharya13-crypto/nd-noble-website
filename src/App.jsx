import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ScrollProvider } from './context/ScrollProvider.jsx';
import { lenisRef } from './context/scrollStore.js';
import WheelMark from './components/WheelMark.jsx';
import CustomCursor from './components/CustomCursor.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Services from './components/Services.jsx';
import Programmes from './components/Programmes.jsx';
import CertificateSection from './components/CertificateSection.jsx';
import Approach from './components/Approach.jsx';
import News from './components/News.jsx';
import Founder from './components/Founder.jsx';
import Partners from './components/Partners.jsx';
import WhyNoble from './components/WhyNoble.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import ProgrammePage from './pages/ProgrammePage.jsx';
import InsightPage from './pages/InsightPage.jsx';
import { resolveRoute } from './data/routes.js';

gsap.registerPlugin(ScrollTrigger);

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[80] h-[2px] origin-left bg-champagne"
    />
  );
}

function IntroCurtain() {
  const [visible, setVisible] = useState(
    () => typeof window === 'undefined' || !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    if (!visible) return undefined;
    const timer = window.setTimeout(() => setVisible(false), 300);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-navy-deep text-ivory"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, rotate: -25 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <WheelMark className="h-24 w-24 text-champagne" />
          </motion.div>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.6 }}
            className="mt-6 font-display text-2xl tracking-[0.28em]"
          >
            ND—NOBLE
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Site() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return undefined;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.3,
    });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh).catch(() => {});
    return () => window.removeEventListener('load', refresh);
  }, []);

  return (
    <>
      <CustomCursor />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-champagne focus:px-5 focus:py-3 focus:text-navy"
      >
        Skip to main content
      </a>
      <ScrollProgress />
      <IntroCurtain />
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Programmes />
        <CertificateSection />
        <Approach />
        <WhyNoble />
        <Founder />
        <News />
        <Partners />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default function App({ route: routeProp }) {
  const route =
    routeProp ??
    resolveRoute(typeof window === 'undefined' ? '/' : window.location.pathname);

  let page = <Site />;
  if (route.type === 'programme') page = <ProgrammePage programme={route.data} />;
  if (route.type === 'insight') page = <InsightPage article={route.data} />;

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProvider>
        {page}
      </ScrollProvider>
    </MotionConfig>
  );
}
