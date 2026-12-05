/**
 * Diagram player: Play/Pause (flow dots, 1.6 s loop, paused off-screen) and
 * Step through (one node + its edges per step). Under reduced motion the
 * diagram stays static; Step through still works without transitions.
 */
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

document.querySelectorAll<HTMLElement>('[data-diagram]').forEach((fig) => {
  const svg = fig.querySelector<SVGSVGElement>('svg')!;
  const playBtn = fig.querySelector<HTMLButtonElement>('[data-play]')!;
  const playIcon = fig.querySelector<HTMLElement>('[data-play-icon]')!;
  const stepBtn = fig.querySelector<HTMLButtonElement>('[data-step-btn]')!;
  const status = fig.querySelector<HTMLElement>('[data-step-status]')!;
  const items = [...fig.querySelectorAll<HTMLLIElement>('[data-step]')];
  const parts = [...svg.querySelectorAll<SVGElement>('[data-steps]')];
  const total = Number(fig.dataset.total);

  let wanted = !reduce.matches; // user intent: playing
  let onScreen = false;
  let step = 0;

  svg.pauseAnimations();

  const apply = () => {
    const playing = wanted && onScreen && !reduce.matches;
    svg.classList.toggle('is-motion', wanted && !reduce.matches);
    if (playing) svg.unpauseAnimations();
    else svg.pauseAnimations();
    playBtn.hidden = reduce.matches;
    playBtn.setAttribute('aria-pressed', String(wanted && !reduce.matches));
    playIcon.textContent = wanted ? '❚❚' : '▶';
  };

  playBtn.addEventListener('click', () => {
    wanted = !wanted;
    apply();
  });

  const setStep = (n: number) => {
    step = n;
    svg.classList.toggle('is-stepping', n > 0);
    parts.forEach((p) => {
      const steps = (p.dataset.steps ?? '').split(' ').map(Number);
      p.classList.toggle('is-active', n > 0 && steps.includes(n));
    });
    items.forEach((li) => {
      if (Number(li.dataset.step) === n) li.setAttribute('aria-current', 'step');
      else li.removeAttribute('aria-current');
    });
    const labels = items.filter((li) => Number(li.dataset.step) === n).map((li) => li.dataset.label);
    status.textContent = n > 0 ? `Step ${n} of ${total}: ${labels.join(' / ')}` : '';
    stepBtn.textContent = n === 0 ? 'Step through' : n === total ? 'Reset' : 'Next step';
  };

  stepBtn.addEventListener('click', () => setStep(step >= total ? 0 : step + 1));

  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    apply();
  }).observe(fig);

  reduce.addEventListener('change', () => {
    if (reduce.matches) wanted = false;
    apply();
  });

  apply();
});
