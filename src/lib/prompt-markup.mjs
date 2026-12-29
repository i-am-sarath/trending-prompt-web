import { CHATGPT_HOME, GEMINI_APP, chatgptPrefillUrl } from './assistants.mjs';

/** Escape text for HTML element content and attributes. */
export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const COPY_ICON = `<svg class="btn__icon" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="5.25" y="5.25" width="9" height="9" rx="1.6" stroke="currentColor" stroke-width="1.4"/><path d="M10.75 2.75H3.4c-.36 0-.65.29-.65.65v7.35" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`;

const OPEN_ICON = `<svg class="btn__icon" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6.25 3.75H3.75v8.5h8.5V9.75" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.75 3.75H12.25V7.25" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M12.1 3.9 7.4 8.6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`;

/**
 * Copy / ChatGPT / Gemini controls. The prompt lives in a textarea so the
 * click handler can read it back decoded. Behavior is in prompt-actions.ts.
 *
 * @param {{ prompt: string, slug: string }} opts
 */
export function promptActionsHtml({ prompt, slug }) {
  const prefill = chatgptPrefillUrl(prompt);
  const chatgptHref = prefill ?? CHATGPT_HOME;
  const chatgptMode = prefill ? 'url' : 'copy';
  const safeSlug = escapeHtml(slug);

  return `<div class="prompt-actions" role="group" aria-label="Use this prompt" data-prompt-actions data-slug="${safeSlug}">
<textarea class="prompt-source" hidden readonly tabindex="-1" aria-hidden="true">${escapeHtml(prompt)}</textarea>
<button class="btn btn--copy" type="button" data-event="copy_prompt">
  ${COPY_ICON}
  <span class="btn__label" aria-live="polite">Copy prompt</span>
</button>
<a class="btn btn--ghost btn--open" href="${escapeHtml(chatgptHref)}" target="_blank" rel="noopener noreferrer" data-open="chatgpt" data-event="open_in_chatgpt" data-prefill="${chatgptMode}">
  ${OPEN_ICON}
  Open in ChatGPT<span class="sr-only"> (opens in a new tab)</span>
</a>
<a class="btn btn--ghost btn--open" href="${escapeHtml(GEMINI_APP)}" target="_blank" rel="noopener noreferrer" data-open="gemini" data-event="open_in_gemini" data-prefill="copy">
  ${OPEN_ICON}
  Open in Gemini<span class="sr-only"> (opens in a new tab)</span>
</a>
</div>`;
}

/**
 * Blog-post card for one published prompt. Authors write `{{prompt:slug}}`
 * on its own line; the remark plugin swaps that paragraph for this HTML.
 *
 * @param {{ slug: string, title: string, description: string, prompt: string }} prompt
 */
export function promptEmbedHtml(prompt) {
  const href = `/prompts/${prompt.slug}/`;
  const title = escapeHtml(prompt.title);
  const description = escapeHtml(prompt.description);
  const image = `/media/${prompt.slug}.jpg`;
  return `<aside class="embed" aria-label="${title}">
<a class="embed__media" href="${escapeHtml(href)}"><img src="${escapeHtml(image)}" alt="${title} example output" width="800" height="1000" loading="lazy" decoding="async" /></a>
<h3 class="embed__title"><a href="${escapeHtml(href)}">${title}</a></h3>
<p class="embed__dek">${description}</p>
<pre class="embed__prompt">${escapeHtml(prompt.prompt)}</pre>
${promptActionsHtml(prompt)}
</aside>`;
}
