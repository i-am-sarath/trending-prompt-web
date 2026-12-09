/**
 * Checks the ChatGPT / Gemini link rules and that embed slugs match the
 * image manifest. Run with: node scripts/check-prompt-actions.mjs
 */
import { readFileSync } from 'node:fs';
import { chatgptPrefillUrl, geminiPrefillUrl, MAX_PREFILL_URL_LENGTH } from '../src/lib/assistants.mjs';
import { promptActionsHtml, promptEmbedHtml } from '../src/lib/prompt-markup.mjs';
import { loadPromptRecords } from '../src/lib/remark-prompt-embed.mjs';

const failures = [];
const check = (cond, message) => {
  if (!cond) failures.push(message);
};

const short = 'A short portrait prompt.';
const shortUrl = chatgptPrefillUrl(short);
check(shortUrl?.startsWith('https://chatgpt.com/?q='), 'short prompts use chatgpt.com/?q=');
check(shortUrl?.includes(encodeURIComponent(short)), 'the prompt is URL-encoded');
check(geminiPrefillUrl() === null, 'Gemini has no prefill URL');

const long = 'x'.repeat(MAX_PREFILL_URL_LENGTH);
check(chatgptPrefillUrl(long) === null, 'over-long prompts are not put in a URL');

const tricky = 'Keep the face & <hands>, then stop.';
const trickyHtml = promptActionsHtml({ prompt: tricky, slug: 'demo' });
check(trickyHtml.includes('data-prefill="url"'), 'a short prompt prefills ChatGPT');
check(trickyHtml.includes('data-prefill="copy"'), 'Gemini always copies first');
check(trickyHtml.includes('Open in ChatGPT'), 'ChatGPT button is labelled');
check(trickyHtml.includes('Open in Gemini'), 'Gemini button is labelled');
check(trickyHtml.includes('Copy prompt'), 'copy button is labelled');
check(!trickyHtml.includes('<hands>'), 'prompt HTML is escaped');
check(trickyHtml.includes('&lt;hands&gt;'), 'angle brackets are escaped');
check(trickyHtml.includes('https://gemini.google.com/app'), 'Gemini opens the app');

const longHtml = promptActionsHtml({ prompt: long, slug: 'demo' });
check(longHtml.includes('data-open="chatgpt" data-event="open_in_chatgpt" data-prefill="copy"'), 'long ChatGPT links copy first');
check(!longHtml.includes('chatgpt.com/?q='), 'long prompts are not stuffed into the href');

const records = loadPromptRecords();
const media = JSON.parse(readFileSync(new URL('../src/generated/media.json', import.meta.url), 'utf8'));
for (const slug of Object.keys(media)) {
  const record = records.get(slug);
  check(Boolean(record?.prompt), `media slug ${slug} resolves to a prompt`);
}
check(records.size >= 25, `expected at least 25 prompts, found ${records.size}`);

const yearbook = records.get('90s-yearbook-portrait');
const embed = promptEmbedHtml(yearbook);
check(embed.includes('data-prompt-actions'), 'embed includes the action controls');
check(embed.includes('/prompts/90s-yearbook-portrait/'), 'embed links to the prompt page');
check(embed.includes('data-prefill="copy"'), 'the yearbook prompt is too long to prefill');

if (failures.length) {
  console.error(failures.map((line) => `- ${line}`).join('\n'));
  process.exit(1);
}
console.log(`prompt actions ok (${records.size} prompts, prefill limit ${MAX_PREFILL_URL_LENGTH})`);
