import fs from 'node:fs';
import path from 'node:path';

/**
 * Build-time Wikimedia Gerrit REST API fetcher strictly filtered to Akaza24.
 * Falls back gracefully to src/data/content.ts static entries if offline.
 */
const OUT_FILE = path.resolve(process.cwd(), 'src/data/generated-contributions.json');
const DEFAULT_OWNER = 'Akaza24';
const WIKIMEDIA_USER_AGENT =
  'adarshk-portfolio/1.0 (https://adarshk.me; kesharwaniadarsh335@gmail.com)';

const PROJECT_MAP = new Map([
  ['mediawiki/core', 'MediaWiki Core'],
  ['mediawiki/extensions/CampaignEvents', 'CampaignEvents'],
  ['mediawiki/extensions/CheckUser', 'CheckUser'],
  ['mediawiki/extensions/MassMessage', 'MassMessage'],
  ['mediawiki/extensions/UploadWizard', 'UploadWizard'],
  ['mediawiki/extensions/Translate', 'Translate'],
  ['mediawiki/extensions/ContentTranslation', 'ContentTranslation'],
  ['mediawiki/extensions/MultimediaViewer', 'MultimediaViewer'],
  ['mediawiki/extensions/Math', 'Math'],
  ['mediawiki/extensions/CodeMirror', 'CodeMirror'],
  ['mediawiki/extensions/Linter', 'Linter'],
  ['mediawiki/extensions/OATHAuth', 'OATHAuth'],
  ['mediawiki/extensions/ParserMigration', 'ParserMigration'],
  ['mediawiki/extensions/VoteNY', 'VoteNY'],
  ['mediawiki/services/parsoid', 'Parsoid'],
  ['mediawiki/skins/Modern', 'Modern Skin'],
  ['mediawiki/skins/MonoBook', 'MonoBook Skin'],
  ['design/codex', 'Design Codex'],
  ['pywikibot/core', 'Pywikibot'],
  ['operations/software/gerrit', 'Gerrit Plugins'],
]);

function mapProjectName(rawProject) {
  if (PROJECT_MAP.has(rawProject)) return PROJECT_MAP.get(rawProject);
  const parts = String(rawProject || '').split('/');
  return parts[parts.length - 1] || rawProject;
}

function mapStatus(change) {
  if (change.status === 'MERGED') return 'Merged';
  const crLabels = change.labels?.['Code-Review']?.all || [];
  const hasReview = crLabels.some((r) => typeof r.value === 'number' && r.value !== 0);
  return hasReview ? 'Reviewed' : 'Open';
}

function detectLanguage(files) {
  const names = Object.keys(files || {}).filter((f) => f !== '/COMMIT_MSG');
  if (names.some((f) => f.endsWith('.php'))) return 'PHP';
  if (names.some((f) => f.endsWith('.ts') || f.endsWith('.tsx'))) return 'TypeScript';
  if (names.some((f) => f.endsWith('.js') || f.endsWith('.vue'))) return 'JavaScript';
  if (names.some((f) => f.endsWith('.py'))) return 'Python';
  if (names.some((f) => f.endsWith('.less') || f.endsWith('.css'))) return 'CSS/Less';
  if (names.some((f) => f.endsWith('.mustache'))) return 'HTML/Mustache';
  return 'PHP';
}

function extractPhabTicket(change) {
  const revisions = Object.values(change.revisions || {});
  const msg = revisions[0]?.commit?.message || '';
  const match = msg.match(/Bug:\s*(T\d+)/i);
  return match ? match[1].toUpperCase() : '';
}

async function main() {
  const gerritOwner = (process.env.GERRIT_OWNER || DEFAULT_OWNER).trim();
  const endpoint = `https://gerrit.wikimedia.org/r/changes/?q=owner:${encodeURIComponent(
    gerritOwner
  )}&o=LABELS&o=DETAILED_ACCOUNTS&o=CURRENT_REVISION&o=CURRENT_COMMIT&o=CURRENT_FILES&n=200`;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 9000);
    const res = await fetch(endpoint, {
      headers: {
        Accept: 'application/json',
        'User-Agent': WIKIMEDIA_USER_AGENT,
      },
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (!res.ok) {
      throw new Error(`Gerrit API responded ${res.status}`);
    }

    const rawText = await res.text();
    const cleaned = rawText.replace(/^\)\]\}'\r?\n?/, '');
    const changes = JSON.parse(cleaned);

    if (!Array.isArray(changes) || changes.length === 0) {
      console.log('[fetch-contributions] No changes returned from Gerrit; keeping static fallback.');
      writePayload({ source: 'static-fallback', patches: [] });
      return;
    }

    // Strictly filter to only changes owned by Akaza24
    const ownedChanges = changes.filter(
      (c) => String(c.owner?.username || '').toLowerCase() === gerritOwner.toLowerCase()
    );

    const patches = ownedChanges
      .filter((c) => c.status !== 'ABANDONED')
      .map((c) => {
        const revisions = Object.values(c.revisions || {});
        const files = revisions[0]?.files || {};
        const bug = extractPhabTicket(c);
        return {
          id: String(c._number || c.id),
          project: mapProjectName(c.project),
          title: c.subject,
          status: mapStatus(c),
          date: String(c.updated || c.created || '').slice(0, 10) || '2026-01-01',
          gerritUrl: `https://gerrit.wikimedia.org/r/c/${c.project}/+/${c._number}`,
          phabTicket: bug || `Gerrit #${c._number}`,
          phabUrl: bug
            ? `https://phabricator.wikimedia.org/${bug}`
            : `https://gerrit.wikimedia.org/r/c/${c.project}/+/${c._number}`,
          language: detectLanguage(files),
          summary: `+${c.insertions ?? 0} / -${c.deletions ?? 0} lines · branch ${
            c.branch || 'master'
          }`,
        };
      });

    console.log(
      `[fetch-contributions] Synced ${patches.length} active (${ownedChanges.length} total) Gerrit changes strictly for ${gerritOwner}.`
    );
    writePayload({
      source: 'gerrit-live',
      owner: gerritOwner,
      totalSubmitted: ownedChanges.length,
      syncedAt: new Date().toISOString().slice(0, 10),
      patches,
    });
  } catch (err) {
    console.warn(`[fetch-contributions] Fetch skipped (${err.message}); using static fallback.`);
    writePayload({ source: 'static-fallback', owner: gerritOwner, patches: [] });
  }
}

function writePayload(data) {
  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(OUT_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

main();
