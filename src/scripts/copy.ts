/**
 * Copy buttons: any element with [data-copy]. Shows its [data-copy-done] text
 * for 2 s, announces it in the nearest [data-copy-status] live region, and
 * fires an Umami event when [data-copy-event] is set.
 */
type Umami = { track: (event: string, data?: Record<string, string>) => void };

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for browsers without the async clipboard API
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.append(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  }
}

document.addEventListener('click', async (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-copy]');
  if (!btn) return;
  const ok = await copyText(btn.dataset.copy ?? '');
  if (!ok) return;

  const label = btn.dataset.copyLabel ?? btn.textContent ?? '';
  btn.dataset.copyLabel = label;
  const done = btn.dataset.copyDone ?? 'Copied';
  btn.textContent = done;
  const status = btn.parentElement?.querySelector<HTMLElement>('[data-copy-status]');
  if (status) status.textContent = done;
  setTimeout(() => {
    btn.textContent = label;
    if (status) status.textContent = '';
  }, 2000);

  const event = btn.dataset.copyEvent;
  const umami = (window as unknown as { umami?: Umami }).umami;
  if (event && umami) {
    const data: Record<string, string> = btn.dataset.copySlug
      ? { slug: btn.dataset.copySlug }
      : { location: location.pathname };
    umami.track(event, data);
  }
});
