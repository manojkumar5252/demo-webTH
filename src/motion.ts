import './motion.css';

const TARGETS =
  'main :is(h1, h2, h3), main section p, main .menu-list li, main .about-art, main .gallery-item';

// reveals elements as they enter the screen, staggered in reading order
const io = new IntersectionObserver(
  (entries) => {
    const seen = entries
      .filter((e) => e.isIntersecting)
      .sort(
        (a, b) =>
          a.boundingClientRect.top - b.boundingClientRect.top ||
          a.boundingClientRect.left - b.boundingClientRect.left
      );
    seen.forEach((e, i) => {
      const el = e.target as HTMLElement;
      el.style.setProperty('--d', Math.min(i, 7) * 90 + 'ms');
      el.classList.add('rv-in');
      io.unobserve(el);
    });
  },
  { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
);

const scan = () => {
  document.querySelectorAll<HTMLElement>(TARGETS).forEach((el) => {
    if (el.dataset.rv || el.closest('.mg, .header')) return;
    el.dataset.rv = '1';
    el.classList.add('rv');
    if (/^H[1-3]$/.test(el.tagName)) el.classList.add('rv-h');
    else if (el.classList.contains('about-art') || el.classList.contains('gallery-item')) el.classList.add('rv-w');
    io.observe(el);
  });
};

document.documentElement.classList.add('rv-on');
new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
scan();
