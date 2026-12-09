import manifest from '../generated/media.json';

export type MediaRecord = {
  width: number;
  height: number;
  pin: boolean;
  pinWidth?: number;
  pinHeight?: number;
  /** Set when the prompt supplies its own pinImage instead of the generated crop. */
  pinImage?: string;
  /** Set when the prompt supplies a beforeImage. The pack page reads the path. */
  beforeImage?: string;
  beforeWidth?: number;
  beforeHeight?: number;
};

const media = manifest as Record<string, MediaRecord>;

export function mediaRecord(slug: string): MediaRecord | undefined {
  return media[slug];
}

export function mediaUrl(slug: string): string {
  return `/media/${slug}.jpg`;
}

export function pinUrl(slug: string): string {
  return `/pins/${slug}.jpg`;
}
