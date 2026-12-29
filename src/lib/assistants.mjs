/**
 * How "Open in ChatGPT" and "Open in Gemini" start a chat.
 *
 * Checked December 2026 against public tests (not vendor docs — neither
 * company publishes a stable URL contract):
 *
 * - ChatGPT prefills from `https://chatgpt.com/?q=`. `?prompt=` behaves the
 *   same on current chatgpt.com. Keep the whole URL at or under 2000
 *   characters; longer links get truncated by browsers and link unfurlers.
 * - Gemini's web app ignores `?q=` and `?prompt=`. There is no prefill URL.
 *   Copy the prompt, then open the app so the visitor can paste.
 */

export const CHATGPT_HOME = 'https://chatgpt.com/';
export const GEMINI_APP = 'https://gemini.google.com/app';

/** Full URL we'll actually put in an href. Longer prompts are copied instead. */
export const MAX_PREFILL_URL_LENGTH = 2000;

/** @returns {string | null} A prefill URL, or null when the prompt will not fit. */
export function chatgptPrefillUrl(prompt) {
  const url = `${CHATGPT_HOME}?q=${encodeURIComponent(prompt)}`;
  return url.length <= MAX_PREFILL_URL_LENGTH ? url : null;
}

/** Gemini does not support prefill. Always null so callers copy, then open. */
export function geminiPrefillUrl() {
  return null;
}
