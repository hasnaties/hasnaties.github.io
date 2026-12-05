/**
 * Umami custom events. Umami loads with `defer` (only when a website ID is set),
 * so calls are queued until `window.umami` exists, then dropped after ~10 s.
 * Click events on links use data-umami-event attributes and need no JS here.
 */
type Umami = { track: (event: string, data?: Record<string, string>) => void };
const getUmami = () => (window as unknown as { umami?: Umami }).umami;

const queue: Array<[string, Record<string, string> | undefined]> = [];
let timer: number | undefined;
let tries = 0;

function flush() {
  const u = getUmami();
  if (u) {
    while (queue.length) u.track(...queue.shift()!);
    timer = undefined;
    return;
  }
  if (++tries > 40) {
    queue.length = 0; // analytics not configured or blocked: give up quietly
    timer = undefined;
    return;
  }
  timer = window.setTimeout(flush, 250);
}

export function track(event: string, data?: Record<string, string>) {
  queue.push([event, data]);
  if (timer === undefined) flush();
}

// Page-view events: case_study_view / win_view with the page slug
document.querySelectorAll<HTMLElement>('[data-view-event]').forEach((el) => {
  track(el.dataset.viewEvent!, { slug: el.dataset.slug ?? location.pathname });
});
