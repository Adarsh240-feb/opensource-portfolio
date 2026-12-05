/**
 * Optional serverless endpoint (Vercel / Netlify / Cloudflare Pages Functions)
 * that fetches live Wikimedia Gerrit changes strictly for Akaza24 with edge caching.
 */
import { PATCHES, HEADLINE_FALLBACK } from '../src/data/content';

const DEFAULT_GERRIT_OWNER = 'Akaza24';
const WIKIMEDIA_USER_AGENT =
  'adarshk-portfolio/1.0 (https://adarshk.me; kesharwaniadarsh335@gmail.com)';

function getEnvVar(name: string): string | undefined {
  const maybeProcess = (
    globalThis as { process?: { env?: Record<string, string | undefined> } }
  ).process;
  return maybeProcess?.env?.[name];
}

export default async function handler(req: Request): Promise<Response> {
  const url = new URL(req.url);
  const owner = (
    url.searchParams.get('owner') ||
    getEnvVar('GERRIT_OWNER') ||
    DEFAULT_GERRIT_OWNER
  ).trim();

  try {
    const gerritRes = await fetch(
      `https://gerrit.wikimedia.org/r/changes/?q=owner:${encodeURIComponent(
        owner
      )}&o=LABELS&o=DETAILED_ACCOUNTS&n=200`,
      {
        headers: {
          Accept: 'application/json',
          'User-Agent': WIKIMEDIA_USER_AGENT,
        },
      }
    );

    if (!gerritRes.ok) {
      throw new Error(`HTTP ${gerritRes.status}`);
    }

    const text = await gerritRes.text();
    const cleaned = text.replace(/^\)\]\}'\r?\n?/, '');
    const rawChanges = JSON.parse(cleaned);

    const ownedChanges = Array.isArray(rawChanges)
      ? rawChanges.filter(
          (c: { owner?: { username?: string } }) =>
            String(c.owner?.username || '').toLowerCase() === owner.toLowerCase()
        )
      : [];

    return Response.json(
      {
        source: 'gerrit-live',
        owner,
        count: ownedChanges.length,
        changes: ownedChanges,
      },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        },
      }
    );
  } catch {
    return Response.json(
      {
        source: 'static-fallback',
        owner,
        headline: HEADLINE_FALLBACK,
        patches: PATCHES,
      },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=3600',
        },
      }
    );
  }
}
