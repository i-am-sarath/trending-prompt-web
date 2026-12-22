/**
 * Copy and "open in" behavior for every prompt control on the page.
 * One listener, so pack pages, blog embeds and cards all share it.
 */

type Gtag = (command: 'event', name: string, params?: Record<string, string>) => void;

function gtag(): Gtag | undefined {
  const fn = (window as unknown as { gtag?: Gtag }).gtag;
  return typeof fn === 'function' ? fn : undefined;
}

function track(name: string | undefined, slug: string) {
  if (!name) return;
  gtag()?.('event', name, { slug });
}

function slugOf(el: Element): string {
  if (el instanceof HTMLElement && el.dataset.slug) return el.dataset.slug;
  return el.closest<HTMLElement>('[data-prompt-actions]')?.dataset.slug ?? '';
}

function promptText(el: Element): string {
  if (el instanceof HTMLElement && typeof el.dataset.copy === 'string') return el.dataset.copy;
  const source = el.closest('[data-prompt-actions]')?.querySelector<HTMLTextAreaElement>('.prompt-source');
  return source?.value ?? '';
}

function copySync(value: string): boolean {
  try {
    const field = document.createElement('textarea');
    field.value = value;
    field.setAttribute('readonly', '');
    field.setAttribute('aria-hidden', 'true');
    field.style.cssText = 'position:fixed;top:-1000px;left:0;opacity:0';
    document.body.appendChild(field);
    field.focus();
    field.select();
    field.setSelectionRange(0, value.length);
    const ok = document.execCommand('copy');
    field.remove();
    return ok;
  } catch {
    return false;
  }
}

async function writeClipboard(value: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    // Permission can be denied even on https. Fall through.
  }
  return copySync(value);
}

let toastEl: HTMLDivElement | undefined;
let toastTimer = 0;

function showToast(message: string) {
  if (!toastEl) {
    toastEl = document.createElement('div');
    toastEl.className = 'toast';
    toastEl.setAttribute('role', 'status');
    toastEl.setAttribute('aria-live', 'polite');
    document.body.appendChild(toastEl);
  }
  toastEl.textContent = message;
  toastEl.dataset.show = 'true';
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    if (toastEl) delete toastEl.dataset.show;
  }, 3200);
}

function openTab(url: string) {
  const popup = window.open(url, '_blank');
  if (popup) popup.opener = null;
  else window.location.assign(url);
}

function markCopied(btn: HTMLButtonElement, ok: boolean) {
  const label = btn.querySelector<HTMLElement>('.btn__label');
  const idle = btn.dataset.idle || label?.textContent || 'Copy prompt';
  btn.dataset.idle = idle;
  if (label) label.textContent = ok ? 'Copied' : 'Press Ctrl+C';
  btn.dataset.state = ok ? 'done' : 'failed';
  window.clearTimeout(Number(btn.dataset.resetTimer || 0));
  const timer = window.setTimeout(() => {
    if (label) label.textContent = idle;
    delete btn.dataset.state;
  }, 2000);
  btn.dataset.resetTimer = String(timer);
}

async function onCopy(btn: HTMLButtonElement) {
  track(btn.dataset.event || 'copy_prompt', slugOf(btn));
  const text = promptText(btn);
  // Paint the success state in this click. Correct it if the write fails.
  markCopied(btn, true);
  const ok = await writeClipboard(text);
  if (!ok) markCopied(btn, false);
}

function onOpen(link: HTMLAnchorElement, event: MouseEvent) {
  track(link.dataset.event, slugOf(link));
  if (link.dataset.prefill !== 'copy') return;

  const text = promptText(link);
  const url = link.href;
  const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
  if (!modified) event.preventDefault();

  const finish = (ok: boolean) => showToast(ok ? 'Copied, paste it in' : 'Select the prompt, then paste it in');

  if (copySync(text)) {
    finish(true);
    if (!modified) openTab(url);
    return;
  }

  if (!modified) openTab(url);
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => finish(true)).catch(() => finish(false));
  } else {
    finish(false);
  }
}

export function initPromptActions() {
  if (document.documentElement.dataset.promptActions === 'ready') return;
  document.documentElement.dataset.promptActions = 'ready';

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const copyBtn = target.closest<HTMLButtonElement>('.btn--copy');
    if (copyBtn) {
      event.preventDefault();
      event.stopPropagation();
      void onCopy(copyBtn);
      return;
    }

    const open = target.closest<HTMLAnchorElement>('a[data-open]');
    if (open) onOpen(open, event);
  });
}
