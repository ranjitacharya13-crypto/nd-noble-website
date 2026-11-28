import { useEffect, useRef } from 'react';

const INTERACTIVE = 'a, button, [role="button"], summary, label[for], select';
const TEXT = 'input, textarea, [contenteditable="true"]';
const VIEWABLE = '[data-cursor="view"], .cursor-view';
const DISCOVER = '[data-cursor="discover"], .cursor-discover';
const EXPLORE = '[data-cursor="explore"], .cursor-explore';

function cursorLabel(el) {
  if (!el || el.closest(TEXT)) return null;
  if (el.closest(DISCOVER)) return 'DISCOVER';
  if (el.closest(EXPLORE)) return 'EXPLORE';
  if (el.closest(VIEWABLE)) return 'VIEW';
  if (el.closest(INTERACTIVE)) {
    const target = el.closest(INTERACTIVE);
    const text = (target.getAttribute('aria-label') || target.textContent || '').toLowerCase();
    if (text.includes('explore') || text.includes('enquire') || target.classList.contains('cursor-explore')) return 'EXPLORE';
    if (text.includes('read') || text.includes('view') || text.includes('discover')) return 'VIEW';
  }
  return null;
}

function cursorMode(el) {
  if (!el) return 'default';
  if (el.closest(TEXT)) return 'text';
  if (el.closest(DISCOVER) || el.closest(VIEWABLE) || el.closest(EXPLORE)) return 'media';
  if (el.closest(INTERACTIVE)) return 'interactive';
  return 'default';
}

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return undefined;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return undefined;

    document.documentElement.classList.add('has-custom-cursor');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let dotX = mouseX;
    let dotY = mouseY;
    let raf = 0;
    let visible = false;
    let mode = 'default';
    let currentLabel = '';

    const render = () => {
      // Smooth interpolation: dot follows closely, ring trails elegantly
      dotX += (mouseX - dotX) * 0.35;
      dotY += (mouseY - dotY) * 0.35;
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;

      dot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      label.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(render);
    };

    const show = () => {
      if (visible) return;
      visible = true;
      dot.style.opacity = '1';
      ring.style.opacity = '1';
    };

    const hide = () => {
      visible = false;
      dot.style.opacity = '0';
      ring.style.opacity = '0';
      label.style.opacity = '0';
    };

    const setMode = (nextMode, nextLabel = '') => {
      if (mode === nextMode && currentLabel === nextLabel) return;
      mode = nextMode;
      currentLabel = nextLabel;
      dot.dataset.mode = nextMode;
      ring.dataset.mode = nextMode;
      label.dataset.mode = nextMode;
      label.textContent = nextLabel;
      label.style.opacity = nextLabel ? '1' : '0';
    };

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        dotX = ringX = mouseX;
        dotY = ringY = mouseY;
      }
      show();
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const nextMode = cursorMode(el);
      setMode(nextMode, cursorLabel(el));
    };

    const onOver = (e) => {
      const el = e.target instanceof Element ? e.target : null;
      setMode(cursorMode(el), cursorLabel(el));
    };

    const onDown = () => {
      dot.dataset.pressed = 'true';
      ring.dataset.pressed = 'true';
    };

    const onUp = () => {
      delete dot.dataset.pressed;
      delete ring.dataset.pressed;
    };

    const onLeave = () => hide();
    const onEnter = () => show();

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerover', onOver, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    window.addEventListener('blur', hide);

    raf = requestAnimationFrame(render);

    const onChange = () => {
      if (!finePointer.matches || reducedMotion.matches) {
        cleanup();
      }
    };
    finePointer.addEventListener('change', onChange);
    reducedMotion.addEventListener('change', onChange);

    function cleanup() {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onOver);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      window.removeEventListener('blur', hide);
      finePointer.removeEventListener('change', onChange);
      reducedMotion.removeEventListener('change', onChange);
      document.documentElement.classList.remove('has-custom-cursor');
    }

    return cleanup;
  }, []);

  return (
    <div className="custom-cursor-root" aria-hidden="true">
      <div ref={ringRef} className="custom-cursor-ring" />
      <div ref={dotRef} className="custom-cursor-dot" />
      <div ref={labelRef} className="custom-cursor-label" />
    </div>
  );
}
