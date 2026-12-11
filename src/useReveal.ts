import { useEffect } from 'react';

const SEL = [
  'main section:not(.hero):not(.page-hero) .wrap > *',
  '.pick-grid > *', '.gallery-grid > *', '.partner-grid > *', '.stat-row > *',
  '.menu-panel > *', '.about > *', '#about > *', '#about .about-art', '#about .about-copy > *', '#about .check-list li', '.two-col > *', '.form-wrap > *',
].join(',');

export default function useReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const el = e.target as HTMLElement;
        if (e.isIntersecting) el.classList.add('in');
        else el.classList.remove('in');            // reset when out of view so it replays
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' });

    const scan = () => {
      const counts = new Map<Element, number>();
      document.querySelectorAll<HTMLElement>(SEL).forEach((el) => {
        if (el.dataset.rv) return;
        if (el.closest('.hero, .page-hero, .splash, .header, .footer')) return;
        if (el.querySelector(SEL)) return;
        el.dataset.rv = '1';
        const parent = el.parentElement as Element;
        const i = counts.get(parent) ?? 0;
        counts.set(parent, i + 1);
        el.style.setProperty('--d', Math.min(i, 5) * 110 + 'ms');
        el.classList.add('reveal');
        if (el.matches('#about > :nth-child(1), .about > :nth-child(1), .menu-panel > :nth-child(1), .two-col > :nth-child(1), .form-wrap > :nth-child(1)')) el.classList.add('from-left');
        if (el.matches('#about > :nth-child(2), .about > :nth-child(2), .menu-panel > :nth-child(2), .two-col > :nth-child(2), .form-wrap > :nth-child(2)')) el.classList.add('from-right');
        io.observe(el);
      });
    };

    let timer = 0;
    const run = (delay: number) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(function wait() {
        if (document.querySelector('.splash')) { timer = window.setTimeout(wait, 200); return; }
        scan();
      }, delay);
    };
    run(300);
    const onHash = () => run(450);
    window.addEventListener('hashchange', onHash);
    const root = document.getElementById('root');
    const mo = new MutationObserver(() => run(200));
    if (root) mo.observe(root, { childList: true, subtree: true });

    return () => { io.disconnect(); mo.disconnect(); window.clearTimeout(timer); window.removeEventListener('hashchange', onHash); };
  }, []);
}