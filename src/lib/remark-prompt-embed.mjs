/**
 * Build-time only. Imported from astro.config.mjs. Do not import this from a
 * page or component — it reads the filesystem, which the Cloudflare worker
 * bundle cannot include.
 *
 * A paragraph whose only text is `{{prompt:url-slug}}` becomes a prompt card.
 */
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import GithubSlugger from 'github-slugger';
import { promptEmbedHtml } from './prompt-markup.mjs';

const SHORTCODE = /^\{\{prompt:([^}\s]+)\}\}$/;

function fileSlug(filename) {
  return new GithubSlugger().slug(filename.replace(/\.md$/, ''));
}

export function loadPromptRecords() {
  const dir = path.join(process.cwd(), 'src/content/prompts');
  const records = new Map();
  for (const file of readdirSync(dir)) {
    if (!file.endsWith('.md')) continue;
    const parsed = matter(readFileSync(path.join(dir, file), 'utf8'));
    const slug = fileSlug(file);
    records.set(slug, {
      slug,
      title: String(parsed.data.title ?? ''),
      description: String(parsed.data.description ?? ''),
      prompt: String(parsed.data.prompt ?? ''),
      draft: parsed.data.draft === true,
    });
  }
  return records;
}

function walk(node, visit, parent = null, index = null) {
  visit(node, parent, index);
  if (!node.children) return;
  for (let i = 0; i < node.children.length; i += 1) {
    walk(node.children[i], visit, node, i);
  }
}

export function promptShortcode() {
  return (tree, file) => {
    const prompts = loadPromptRecords();
    walk(tree, (node, parent, index) => {
      if (!parent || index == null || node.type !== 'paragraph') return;
      if (node.children?.length !== 1 || node.children[0].type !== 'text') return;
      const match = node.children[0].value.trim().match(SHORTCODE);
      if (!match) return;
      const slug = match[1];
      const prompt = prompts.get(slug);
      const where = file?.path ? path.basename(file.path) : 'a markdown file';
      if (!prompt || prompt.draft || !prompt.prompt) {
        throw new Error(
          `${where} embeds {{prompt:${slug}}}, which is not a published prompt. Use the URL slug from /prompts/<slug>/.`
        );
      }
      parent.children[index] = { type: 'html', value: promptEmbedHtml(prompt) };
    });
  };
}
