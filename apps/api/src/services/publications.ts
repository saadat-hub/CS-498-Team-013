import { SaxesParser } from 'saxes';
import type {
  Publication,
  PublicationArticle,
} from '../../../../packages/shared/src/publications.js';

const cacheDuration = 60 * 60 * 1000;
const maximumFeedSize = 8 * 1024 * 1024;
const cache = new Map<Publication['id'], { expiresAt: number; articles: PublicationArticle[] }>();
const requests = new Map<Publication['id'], Promise<PublicationArticle[]>>();
const fields = ['title', 'link', 'pubDate', 'description'] as const;
type Field = (typeof fields)[number];

function plainSummary(html: string) {
  // RSS descriptions can contain HTML. Return text for React to render as text.
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&(?:amp|lt|gt|quot|apos|nbsp|#39);/g, (entity) => {
      const decoded: Record<string, string> = {
        '&amp;': '&',
        '&lt;': '<',
        '&gt;': '>',
        '&quot;': '"',
        '&apos;': "'",
        '&nbsp;': ' ',
        '&#39;': "'",
      };
      return decoded[entity];
    })
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 320);
}

function parseArticles(xml: string) {
  const articles: PublicationArticle[] = [];
  const parser = new SaxesParser();
  const path: string[] = [];
  let item: Partial<Record<Field, string>> = {};
  let field: Field | undefined;
  parser.on('opentag', ({ name }) => {
    path.push(name);
    if (path.join('/') === 'rss/channel/item') item = {};
    if (path.length === 4 && path.slice(0, 3).join('/') === 'rss/channel/item') {
      field = fields.find((candidate) => candidate === name);
    }
  });
  const append = (text: string) => {
    if (field) item[field] = (item[field] ?? '') + text;
  };
  parser.on('text', append);
  parser.on('cdata', append);
  parser.on('closetag', () => {
    if (path.length === 4) field = undefined;
    if (path.join('/') === 'rss/channel/item') {
      const url = URL.parse(item.link?.trim() ?? '');
      const title = item.title?.trim();
      if (url?.protocol === 'https:' && title) {
        const timestamp = Date.parse(item.pubDate ?? '');
        articles.push({
          title,
          url: url.href,
          publishedAt: Number.isNaN(timestamp) ? null : new Date(timestamp).toISOString(),
          summary: plainSummary(item.description ?? ''),
        });
      }
    }
    path.pop();
  });
  parser.write(xml).close();
  return articles
    .sort((a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''))
    .slice(0, 5);
}

async function fetchArticles(publication: Publication) {
  const response = await fetch(new URL('feed', publication.url), {
    headers: { Accept: 'application/rss+xml, application/xml, text/xml' },
    redirect: 'error',
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok || !response.body) throw new Error(`Feed HTTP status ${response.status}`);

  const decoder = new TextDecoder();
  let xml = '';
  let bytes = 0;
  for await (const chunk of response.body) {
    bytes += chunk.byteLength;
    if (bytes > maximumFeedSize) throw new Error('Feed exceeds size limit');
    xml += decoder.decode(chunk, { stream: true });
  }
  return parseArticles(xml + decoder.decode());
}

export async function recentArticles(publication: Publication) {
  const cached = cache.get(publication.id);
  if (cached && cached.expiresAt > Date.now()) return cached.articles;

  const pending = requests.get(publication.id);
  if (pending) return pending;

  const request = fetchArticles(publication)
    .then((articles) => {
      cache.set(publication.id, { articles, expiresAt: Date.now() + cacheDuration });
      return articles;
    })
    .finally(() => requests.delete(publication.id));
  requests.set(publication.id, request);
  return request;
}
