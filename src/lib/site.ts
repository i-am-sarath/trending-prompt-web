/** Single source of truth for the details that appear in metadata and legal pages. */
export const SITE = {
  url: 'https://trendingprompt.org',
  name: 'trendingprompt',
  legalName: 'trendingprompt.org',
  tagline: 'AI prompts, with the picture they made',
  /** Update this to a mailbox you actually read — it appears on Contact and Privacy. */
  email: 'hello@trendingprompt.org',
  /** Shown on the privacy policy as the last review date. */
  policyUpdated: '11 August 2026',
  /** Real person behind the site. Used for About, schema and the editorial policy. */
  owner: {
    name: 'Sarath Ramesh',
    sameAs: ['https://www.linkedin.com/in/i-am-sarath/', 'https://github.com/i-am-sarath'],
  },
  /** Page that explains how example images may be reused (Terms, #images). */
  licenseUrl: 'https://trendingprompt.org/terms/#images',
  /** Page where someone can ask for permission or a different licence. */
  acquireLicenseUrl: 'https://trendingprompt.org/contact/',
  copyrightNotice: '© 2026 trendingprompt.org. Example images are AI-generated; see Terms for reuse.',
} as const;

/** Absolute canonical URL. Directory routes keep a trailing slash; files do not. */
export function absolute(pathname: string): string {
  let path = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const isFile = /\.[a-z0-9]+$/i.test(path);
  if (!isFile && !path.endsWith('/')) path += '/';
  return new URL(path, SITE.url).href;
}

/** schema.org creator for images and prompt pages: the site, with its real founder. */
export const CREATOR = {
  '@type': 'Organization',
  name: SITE.name,
  url: SITE.url,
  founder: { '@type': 'Person', name: SITE.owner.name, sameAs: SITE.owner.sameAs },
} as const;
