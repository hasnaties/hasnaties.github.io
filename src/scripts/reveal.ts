/**
 * Scroll reveal: cards and section blocks fade/slide in once, at 15% visible,
 * with a 60 ms stagger among siblings. The `js-reveal` class is set inline in
 * <head> only when motion is allowed, so content never hides without JS.
 */
const root = document.documentElement;

if (root.classList.contains('js-reveal')) {
  const items = document.querySelectorAll<HTMLElement>('[data-reveal]');

  // Stagger index among revealable siblings in the same parent
  const groups = new Map<Element, number>();
  items.forEach((el) => {
    const parent = el.parentElement ?? document.body;
    const i = groups.get(parent) ?? 0;
    el.style.setProperty('--reveal-i', String(i));
    groups.set(parent, i + 1);
  });

  const show = (el: Element) => {
    el.classList.add('is-visible');
    io.unobserve(el);
  };

  const io = new IntersectionObserver(
    (entries) => {
      let hit = false;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        show(entry.target);
        hit = true;
      }
      // Fast scrolls or jumps (e.g. to #contact) can skip items: reveal anything already passed
      if (hit) {
        items.forEach((el) => {
          if (!el.classList.contains('is-visible') && el.getBoundingClientRect().bottom < 0) show(el);
        });
      }
    },
    { threshold: 0.15 },
  );
  items.forEach((el) => io.observe(el));

  // Safety net if observer callbacks are throttled: reveal anything that has entered the viewport
  let ticking = false;
  const sweep = () => {
    ticking = false;
    let pending = 0;
    items.forEach((el) => {
      if (el.classList.contains('is-visible')) return;
      if (el.getBoundingClientRect().top < window.innerHeight) show(el);
      else pending++;
    });
    if (!pending) window.removeEventListener('scroll', onScroll);
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(sweep);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
}
