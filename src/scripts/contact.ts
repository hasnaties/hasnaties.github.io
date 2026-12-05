/**
 * Contact form: validate on blur, spinner while sending, POST to Web3Forms,
 * success message replaces the form (announced via a live region).
 * Without JS the form still posts to Web3Forms directly.
 */
import { track } from './analytics';

const form = document.querySelector<HTMLFormElement>('[data-contact-form]');

if (form) {
  form.noValidate = true;
  const success = form.parentElement!.querySelector<HTMLElement>('[data-form-success]')!;
  const formError = form.querySelector<HTMLElement>('[data-form-error]')!;
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]')!;
  const spinner = form.querySelector<HTMLElement>('[data-spinner]')!;
  const submitLabel = form.querySelector<HTMLElement>('[data-submit-label]')!;

  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const rules: Record<string, (v: string) => string> = {
    name: (v) => (v.trim() ? '' : 'Please enter your name.'),
    email: (v) =>
      !v.trim() ? 'Please enter your email.' : EMAIL.test(v.trim()) ? '' : 'Please enter a valid email address.',
    message: (v) => (v.trim() ? '' : 'Please write a short message.'),
  };

  const validate = (field: HTMLInputElement | HTMLTextAreaElement) => {
    const rule = rules[field.name];
    if (!rule) return true;
    const msg = rule(field.value);
    const err = document.getElementById(`${field.id}-error`)!;
    err.textContent = msg;
    err.hidden = !msg;
    if (msg) {
      field.setAttribute('aria-invalid', 'true');
      field.setAttribute('aria-describedby', err.id);
    } else {
      field.removeAttribute('aria-invalid');
      field.removeAttribute('aria-describedby');
    }
    return !msg;
  };

  const fields = [...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input[name], textarea[name]')].filter(
    (f) => f.name in rules,
  );
  fields.forEach((f) => {
    f.addEventListener('blur', () => validate(f));
    // Clear an error as soon as it is fixed
    f.addEventListener('input', () => f.hasAttribute('aria-invalid') && validate(f));
  });

  const setSending = (on: boolean) => {
    submit.disabled = on;
    spinner.hidden = !on;
    submitLabel.textContent = on ? 'Sending…' : 'Send';
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    formError.hidden = true;

    const invalid = fields.filter((f) => !validate(f));
    if (invalid.length) {
      invalid[0].focus();
      return;
    }

    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const intent = data.intent === 'project' ? 'project' : 'hiring';

    const done = () => {
      form.remove();
      success.innerHTML = '';
      const h = document.createElement('p');
      h.className = 'h4';
      h.textContent = 'Thanks, your message is on its way.';
      const p = document.createElement('p');
      p.className = 'meta';
      p.textContent = "I'll reply by email.";
      success.append(h, p);
      success.tabIndex = -1;
      success.focus();
    };

    // Honeypot ticked: a bot. Pretend success, send nothing.
    if (data.botcheck) {
      done();
      return;
    }

    setSending(true);
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, subject: `${data.subject} (${intent})` }),
      });
      const json = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (!res.ok || json.success === false) throw new Error(`status ${res.status}`);
      track('contact_submit', { intent });
      done();
    } catch {
      setSending(false);
      formError.textContent =
        'Sorry, the message could not be sent. Please try again, or use the email link.';
      formError.hidden = false;
    }
  });
}
