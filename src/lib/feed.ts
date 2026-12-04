// Reads the RSS feed of gsaravanan.com. Kept free of "@/" imports so `node --test` can load it.

export const FEED_URL = 'https://gsaravanan.com/feed.xml';
const POST_URL_PREFIX = 'https://gsaravanan.com/posts/';
const REVALIDATE_SECONDS = 3600;
const TIMEOUT_MS = 5000;

export interface BlogPost {
  title: string;
  description: string;
  link: string;
  category: string;
  tags: string[];
  /** ISO 8601. Absent for the curated fallback posts. */
  date?: string;
}

const TOPIC_LABELS: Record<string, string> = {
  'ai-cloud': 'AI Cloud',
  'ai-engineering': 'AI Engineering',
  'ai-sdlc': 'AI-SDLC',
  cloud: 'Cloud Architecture',
  compliance: 'Compliance',
  devops: 'DevOps',
  'effective-ai-code-development': 'Effective AI Code Development',
  'platform-engineering': 'Platform Engineering',
  'sovereign-ai': 'Sovereign AI',
};

function topicLabel(slug: string): string {
  return (
    TOPIC_LABELS[slug] ??
    slug
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
  );
}

const NAMED_ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };

function decodeEntities(text: string): string {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, entity: string) => {
    if (!entity.startsWith('#')) return NAMED_ENTITIES[entity.toLowerCase()] ?? match;
    const hex = entity[1].toLowerCase() === 'x';
    const code = parseInt(entity.slice(hex ? 2 : 1), hex ? 16 : 10);
    return code <= 0x10ffff ? String.fromCodePoint(code) : match;
  });
}

function textsOf(xml: string, tag: string): string[] {
  const pattern = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`, 'g');
  return Array.from(xml.matchAll(pattern), (match) => {
    const raw = match[1].trim();
    const cdata = raw.match(/^<!\[CDATA\[([\s\S]*)\]\]>$/);
    return (cdata ? cdata[1] : decodeEntities(raw)).trim();
  });
}

/** Parse the feed into posts, newest first. Items without a title or a gsaravanan.com post link are dropped. */
export function parseFeed(xml: string): BlogPost[] {
  if (!/<rss[\s>]/.test(xml)) return [];

  const posts: BlogPost[] = [];
  for (const [, item] of xml.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/g)) {
    const title = textsOf(item, 'title')[0];
    const link = textsOf(item, 'link')[0];
    // The feed is external input, so only link to posts on the blog itself.
    if (!title || !link?.startsWith(POST_URL_PREFIX)) continue;

    const [topic, ...rest] = textsOf(item, 'category');
    const published = new Date(textsOf(item, 'pubDate')[0] ?? '');

    posts.push({
      title,
      link,
      description: textsOf(item, 'description')[0] ?? '',
      category: topic ? topicLabel(topic) : 'Field Notes',
      tags: [...new Set(rest.map((tag) => `#${tag.replace(/\s+/g, '')}`))].slice(0, 3),
      date: Number.isNaN(published.getTime()) ? undefined : published.toISOString(),
    });
  }

  return posts.sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));
}

type Fetcher = (url: string, init: RequestInit & { next?: { revalidate: number } }) => Promise<Response>;

/**
 * Latest posts from the feed, or `fallback` when the feed cannot be used.
 * The reason is logged, because visitors see a normal blog section either way.
 */
export async function getLatestPosts(
  fallback: BlogPost[],
  { limit = 6, fetcher = fetch as Fetcher, warn = console.warn }: { limit?: number; fetcher?: Fetcher; warn?: (message: string) => void } = {}
): Promise<BlogPost[]> {
  const useFallback = (reason: string) => {
    warn(`[blog feed] ${reason}. Showing the ${fallback.length} curated posts instead.`);
    return fallback;
  };

  try {
    const response = await fetcher(FEED_URL, {
      headers: { accept: 'application/rss+xml, application/xml' },
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) return useFallback(`${FEED_URL} returned HTTP ${response.status}`);

    const posts = parseFeed(await response.text());
    if (posts.length === 0) return useFallback(`${FEED_URL} had no readable posts`);

    return posts.slice(0, limit);
  } catch (error) {
    return useFallback(`could not fetch ${FEED_URL} (${error instanceof Error ? error.message : error})`);
  }
}
