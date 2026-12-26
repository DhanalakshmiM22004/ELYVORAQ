import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import './scroll.css';
// Blocks that fade and slide in as they scroll into view, on every page (including content that loads later)
const SEL = 'main h1, main h2, main h3, main p, main form, main table, main article, main aside, main .card, main .grid > *, main .space-y-3 > *, main .space-y-4 > *, main .space-y-5 > *, main .space-y-8 > *, main section > div > div:not(.grid):not([class*="space-y"]), footer .grid > *';
const SKIP = '.fixed, header, [data-hero], [data-skeleton], [data-rv]';   // data-rv: the parent already animates
export default function ScrollEffects() {
  const { pathname, hash } = useLocation(), [p, setP] = useState(0), [top, setTop] = useState(false);
  useEffect(() => { if (!hash) window.scrollTo({ top: 0, behavior: 'instant' }); }, [pathname]);
  useEffect(() => {
    if (!('IntersectionObserver' in window) || !Element.prototype.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Web Animations do not clash with the hover transitions on cards and buttons
    const io = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach((e, i) => {
      const el = e.target; io.unobserve(el); el.dataset.rv = 'done';
      el.animate([{ opacity: 0, translate: '0 36px' }, { opacity: 1, translate: '0 0' }], { duration: 800, delay: Math.min(i, 6) * 90, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'backwards' });
    }), { rootMargin: '0px 0px -8% 0px' });
    const scan = () => document.querySelectorAll(SEL).forEach(el => {
      if (el.closest(SKIP) || el.querySelector('[data-rv], [data-skeleton]')) return;
      el.dataset.rv = 'wait'; io.observe(el);
    });
    scan(); const mo = new MutationObserver(scan); mo.observe(document.getElementById('root'), { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); document.querySelectorAll('[data-rv]').forEach(el => delete el.dataset.rv); };
  }, []);
  useEffect(() => {
    const f = () => { const h = document.documentElement; setP(h.scrollTop / ((h.scrollHeight - h.clientHeight) || 1)); setTop(h.scrollTop > 600); };
    f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f);
  }, [pathname]);
  return (<>
    <div className="fixed left-0 top-0 z-[60] h-[3px] w-full origin-left bg-gradient-to-r from-gold to-goldh" style={{ transform: `scaleX(${p})` }} />
    {top && <button onClick={() => scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" className="fixed bottom-6 right-6 z-[60] h-12 w-12 rounded-full bg-gold text-xl font-bold text-ink shadow-soft transition hover:-translate-y-1 hover:bg-goldh">↑</button>}
  </>);
}
