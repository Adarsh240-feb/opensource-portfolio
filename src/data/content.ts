export type PatchStatus = 'Merged' | 'Open' | 'Reviewed';

export interface PatchEntry {
  id: string;
  project: string;
  title: string;
  status: PatchStatus;
  date: string; // YYYY-MM-DD
  gerritUrl: string;
  phabTicket: string;
  phabUrl: string;
  language: 'PHP' | 'JavaScript' | 'TypeScript' | 'Python' | 'CSS/Less' | 'HTML/Mustache';
  summary: string;
}

export interface ContributionArea {
  name: string;
  role: 'Core' | 'Extension';
  layerOrder: number;
  description: string;
  focus: string;
  gerritProjectUrl: string;
}

export interface ToolProject {
  id: string;
  title: string;
  tagline: string;
  description: string;
  featured: boolean;
  stack: string[];
  highlights: string[];
  liveUrl: string;
  repoUrl: string;
  license: string;
  metrics?: string;
}

export interface CommunityMilestone {
  id: string;
  date: string;
  title: string;
  role: string;
  location: string;
  metric: string;
  description: string;
}

export const SITE_META = {
  name: 'Adarsh Kesharwani',
  handle: 'Adarsh240-feb',
  gerritHandle: 'Akaza24',
  domain: 'adarshk.me',
  tagline: 'Open-Source Developer & MediaWiki Contributor',
  since: 'January 2026',
  email: 'kesharwaniadarsh335@gmail.com',
  links: {
    github: 'https://github.com/Adarsh240-feb',
    linkedin: 'https://linkedin.com/in/adarsh-kesharwani',
    email: 'mailto:kesharwaniadarsh335@gmail.com',
    gerrit: 'https://gerrit.wikimedia.org/r/q/owner:Akaza24',
    phabricator: 'https://phabricator.wikimedia.org/p/Akaza24/',
  },
} as const;

export const HEADLINE_FALLBACK = {
  submitted: 43,
  mergedLabel: '20',
  mergedCount: 20,
  extensionsLabel: '15+',
  studentsMentored: 50,
  since: 'Jan 2026',
} as const;

export const CONTRIBUTION_AREAS: ContributionArea[] = [
  {
    name: 'MediaWiki Core',
    role: 'Core',
    layerOrder: 0,
    description: 'Core PHP runtime, maintenance scripts, pagers, permissions, and unit tests.',
    focus: 'Session safety, links migration, ReverseChronologicalPager HTML balance, and PHPUnit.',
    gerritProjectUrl: 'https://gerrit.wikimedia.org/r/q/project:mediawiki/core',
  },
  {
    name: 'UploadWizard',
    role: 'Extension',
    layerOrder: 1,
    description: 'Multi-step Wikimedia Commons media upload pipeline and map location widgets.',
    focus: 'Coordinate precision trimming and directional map heading icons.',
    gerritProjectUrl: 'https://gerrit.wikimedia.org/r/q/project:mediawiki/extensions/UploadWizard',
  },
  {
    name: 'CampaignEvents',
    role: 'Extension',
    layerOrder: 2,
    description: 'Event registration, organizer tools, and participant management across Wikimedia wikis.',
    focus: 'BCP-47 REST error localization and Mustache template cleanup.',
    gerritProjectUrl: 'https://gerrit.wikimedia.org/r/q/project:mediawiki/extensions/CampaignEvents',
  },
  {
    name: 'CheckUser',
    role: 'Extension',
    layerOrder: 3,
    description: 'Investigator workflows and suggested investigations lookup services.',
    focus: 'Database query efficiency in SuggestedInvestigationsSharedPagesLookup.',
    gerritProjectUrl: 'https://gerrit.wikimedia.org/r/q/project:mediawiki/extensions/CheckUser',
  },
  {
    name: 'MassMessage',
    role: 'Extension',
    layerOrder: 4,
    description: 'Cross-wiki community delivery lists and Special:EditMassMessageList.',
    focus: 'PHP warning fixes and SpecialEditMassMessageList test coverage.',
    gerritProjectUrl: 'https://gerrit.wikimedia.org/r/q/project:mediawiki/extensions/MassMessage',
  },
  {
    name: 'Translate',
    role: 'Extension',
    layerOrder: 5,
    description: 'Interface and documentation translation workbench powering multilingual wikis.',
    focus: 'Menu teleportation ergonomics in Translate aggregate groups.',
    gerritProjectUrl: 'https://gerrit.wikimedia.org/r/q/project:mediawiki/extensions/Translate',
  },
  {
    name: 'ContentTranslation',
    role: 'Extension',
    layerOrder: 6,
    description: 'Side-by-side article translation editor bridging knowledge gaps across languages.',
    focus: 'Dashboard instrumentation disambiguating previous edits sources.',
    gerritProjectUrl: 'https://gerrit.wikimedia.org/r/q/project:mediawiki/extensions/ContentTranslation',
  },
];

/**
 * Verified active Wikimedia Gerrit patches authored strictly by Akaza24 (20 Merged + 7 Open;
 * 43 total Gerrit changes submitted including superseded drafts).
 * Hydrated live at build time by scripts/fetch-contributions.mjs.
 */
export const PATCHES: PatchEntry[] = [
  {
    id: '1345299',
    project: 'Gerrit Plugins',
    title: 'plugins: Add wm-group-repos plugin for group repository access view',
    status: 'Open',
    date: '2026-11-24',
    gerritUrl: 'https://gerrit.wikimedia.org/r/c/operations/software/gerrit/+/1345299',
    phabTicket: 'T433223',
    phabUrl: 'https://phabricator.wikimedia.org/T433223',
    language: 'JavaScript',
    summary: '+492 / -0 lines · branch master',
  },
  {
    id: '1354087',
    project: 'UploadWizard',
    title: 'LocationDetailsWidget: Add directional icon for heading to map',
    status: 'Open',
    date: '2026-10-24',
    gerritUrl: 'https://gerrit.wikimedia.org/r/c/mediawiki/extensions/UploadWizard/+/1354087',
    phabTicket: 'T435997',
    phabUrl: 'https://phabricator.wikimedia.org/T435997',
    language: 'JavaScript',
    summary: '+203 / -13 lines · branch master',
  },
  {
    id: '1334778',
    project: 'MultimediaViewer',
    title: 'Fix ThumbnailWidth crash when container or image dimensions are zero',
    status: 'Open',
    date: '2026-10-13',
    gerritUrl: 'https://gerrit.wikimedia.org/r/c/mediawiki/extensions/MultimediaViewer/+/1334778',
    phabTicket: 'T436877',
    phabUrl: 'https://phabricator.wikimedia.org/T436877',
    language: 'JavaScript',
    summary: '+63 / -12 lines · branch master',
  },
  {
    id: '1344210',
    project: 'MediaWiki Core',
    title: 'Permissions: Avoid loadFromSession during account autocreation in Setup.php',
    status: 'Open',
    date: '2026-10-06',
    gerritUrl: 'https://gerrit.wikimedia.org/r/c/mediawiki/core/+/1344210',
    phabTicket: 'T438885',
    phabUrl: 'https://phabricator.wikimedia.org/T438885',
    language: 'PHP',
    summary: '+82 / -11 lines · branch master',
  },
  {
    id: '1309098',
    project: 'MultimediaViewer',
    title: 'Add button/link to Commons/repository page in mobile Media Viewer',
    status: 'Open',
    date: '2026-10-05',
    gerritUrl: 'https://gerrit.wikimedia.org/r/c/mediawiki/extensions/MultimediaViewer/+/1309098',
    phabTicket: 'T431535',
    phabUrl: 'https://phabricator.wikimedia.org/T431535',
    language: 'JavaScript',
    summary: '+65 / -3 lines · branch master',
  },
  {
    id: '1346794',
    project: 'UploadWizard',
    title: 'Trim excess coordinate precision in Upload Wizard',
    status: 'Merged',
    date: '2026-10-04',
    gerritUrl: 'https://gerrit.wikimedia.org/r/c/mediawiki/extensions/UploadWizard/+/1346794',
    phabTicket: 'T439760',
    phabUrl: 'https://phabricator.wikimedia.org/T439760',
    language: 'JavaScript',
    summary: '+43 / -2 lines · branch master',
  },
  {
    id: '1345667',
    project: 'Math',
    title: 'Render \\varnothing and \\emptyset distinctly',
    status: 'Merged',
    date: '2026-10-03',
    gerritUrl: 'https://gerrit.wikimedia.org/r/c/mediawiki/extensions/Math/+/1345667',
    phabTicket: 'T439458',
    phabUrl: 'https://phabricator.wikimedia.org/T439458',
    language: 'JavaScript',
    summary: '+5 / -3 lines · branch master',
  },
  {
    id: '1344073',
    project: 'CampaignEvents',
    title: 'Look up REST error messages using BCP-47 language tag',
    status: 'Merged',
    date: '2026-10-02',
    gerritUrl: 'https://gerrit.wikimedia.org/r/c/mediawiki/extensions/CampaignEvents/+/1344073',
    phabTicket: 'T438888',
    phabUrl: 'https://phabricator.wikimedia.org/T438888',
    language: 'JavaScript',
    summary: '+153 / -19 lines · branch master',
  },
  {
    id: '1340535',
    project: 'CodeMirror',
    title: 'Add strikethrough styling for <s> and <strike> HTML tags',
    status: 'Merged',
    date: '2026-10-02',
    gerritUrl: 'https://gerrit.wikimedia.org/r/c/mediawiki/extensions/CodeMirror/+/1340535',
    phabTicket: 'T437764',
    phabUrl: 'https://phabricator.wikimedia.org/T437764',
    language: 'JavaScript',
    summary: '+87 / -9 lines · branch master',
  },
  {
    id: '1346183',
    project: 'OATHAuth',
    title: 'HookHandler: Match 2FA methods preview in preferences to Special:AccountSecurity',
    status: 'Open',
    date: '2026-09-29',
    gerritUrl: 'https://gerrit.wikimedia.org/r/c/mediawiki/extensions/OATHAuth/+/1346183',
    phabTicket: 'T439448',
    phabUrl: 'https://phabricator.wikimedia.org/T439448',
    language: 'PHP',
    summary: '+56 / -11 lines · branch master',
  },
  {
    id: '1335067',
    project: 'MediaWiki Core',
    title: 'Mark remaining unpatrolled recentchanges entries as patrolled on deletion',
    status: 'Open',
    date: '2026-09-29',
    gerritUrl: 'https://gerrit.wikimedia.org/r/c/mediawiki/core/+/1335067',
    phabTicket: 'T436947',
    phabUrl: 'https://phabricator.wikimedia.org/T436947',
    language: 'PHP',
    summary: '+68 / -0 lines · branch master',
  },
  {
    id: '1333926',
    project: 'Linter',
    title: 'SpecialLintTemplateErrors: Handle uninitialized $category property',
    status: 'Merged',
    date: '2026-09-18',
    gerritUrl: 'https://gerrit.wikimedia.org/r/c/mediawiki/extensions/Linter/+/1333926',
    phabTicket: 'T436807',
    phabUrl: 'https://phabricator.wikimedia.org/T436807',
    language: 'PHP',
    summary: '+102 / -13 lines · branch master',
  },
  {
    id: '1342638',
    project: 'MassMessage',
    title: 'SpecialEditMassMessageList: Fix PHP Warning: Undefined array key watch',
    status: 'Merged',
    date: '2026-09-18',
    gerritUrl: 'https://gerrit.wikimedia.org/r/c/mediawiki/extensions/MassMessage/+/1342638',
    phabTicket: 'T390146',
    phabUrl: 'https://phabricator.wikimedia.org/T390146',
    language: 'PHP',
    summary: '+100 / -26 lines · branch master',
  },
  {
    id: '1332481',
    project: 'ParserMigration',
    title: 'Add HTML ID to parsermigration-use-legacy-parser',
    status: 'Merged',
    date: '2026-09-17',
    gerritUrl: 'https://gerrit.wikimedia.org/r/c/mediawiki/extensions/ParserMigration/+/1332481',
    phabTicket: 'T436444',
    phabUrl: 'https://phabricator.wikimedia.org/T436444',
    language: 'PHP',
    summary: '+1 / -0 lines · branch master',
  },
  {
    id: '1307857',
    project: 'Translate',
    title: 'Enable menu teleportation in Translate aggregate groups interface',
    status: 'Merged',
    date: '2026-07-15',
    gerritUrl: 'https://gerrit.wikimedia.org/r/c/mediawiki/extensions/Translate/+/1307857',
    phabTicket: 'T431277',
    phabUrl: 'https://phabricator.wikimedia.org/T431277',
    language: 'JavaScript',
    summary: '+4 / -0 lines · branch master',
  },
  {
    id: '1310657',
    project: 'CheckUser',
    title: 'Fix too many rows read warning in SuggestedInvestigationsSharedPagesLookup',
    status: 'Merged',
    date: '2026-07-15',
    gerritUrl: 'https://gerrit.wikimedia.org/r/c/mediawiki/extensions/CheckUser/+/1310657',
    phabTicket: 'T432157',
    phabUrl: 'https://phabricator.wikimedia.org/T432157',
    language: 'PHP',
    summary: '+4 / -2 lines · branch master',
  },
  {
    id: '1309088',
    project: 'VoteNY',
    title: 'Fix magic word parsing by migrating to GetMagicVariableIDs hook',
    status: 'Merged',
    date: '2026-07-09',
    gerritUrl: 'https://gerrit.wikimedia.org/r/c/mediawiki/extensions/VoteNY/+/1309088',
    phabTicket: 'T431630',
    phabUrl: 'https://phabricator.wikimedia.org/T431630',
    language: 'PHP',
    summary: '+2 / -2 lines · branch master',
  },
  {
    id: '1259683',
    project: 'Design Codex',
    title: 'Select: Remove icon and extra padding for multiselect',
    status: 'Merged',
    date: '2026-03-30',
    gerritUrl: 'https://gerrit.wikimedia.org/r/c/design/codex/+/1259683',
    phabTicket: 'T420647',
    phabUrl: 'https://phabricator.wikimedia.org/T420647',
    language: 'JavaScript',
    summary: '+5 / -0 lines · branch main',
  },
  {
    id: '1227390',
    project: 'MediaWiki Core',
    title: 'migrateLinksTable: Handle constant namespace values in mapping',
    status: 'Merged',
    date: '2026-02-04',
    gerritUrl: 'https://gerrit.wikimedia.org/r/c/mediawiki/core/+/1227390',
    phabTicket: 'T414599',
    phabUrl: 'https://phabricator.wikimedia.org/T414599',
    language: 'PHP',
    summary: '+25 / -10 lines · branch master',
  },
  {
    id: '1234486',
    project: 'CampaignEvents',
    title: 'Replace HTML comments with Mustache comments in templates',
    status: 'Merged',
    date: '2026-02-02',
    gerritUrl: 'https://gerrit.wikimedia.org/r/c/mediawiki/extensions/CampaignEvents/+/1234486',
    phabTicket: 'T415778',
    phabUrl: 'https://phabricator.wikimedia.org/T415778',
    language: 'HTML/Mustache',
    summary: '+7 / -7 lines · branch master',
  },
  {
    id: '1234320',
    project: 'Modern Skin',
    title: 'Convert HTML comments to Mustache comments in templates',
    status: 'Merged',
    date: '2026-01-28',
    gerritUrl: 'https://gerrit.wikimedia.org/r/c/mediawiki/skins/Modern/+/1234320',
    phabTicket: 'T415750',
    phabUrl: 'https://phabricator.wikimedia.org/T415750',
    language: 'HTML/Mustache',
    summary: '+13 / -13 lines · branch master',
  },
  {
    id: '1234316',
    project: 'MonoBook Skin',
    title: 'Convert HTML comments to Mustache comments',
    status: 'Merged',
    date: '2026-01-28',
    gerritUrl: 'https://gerrit.wikimedia.org/r/c/mediawiki/skins/MonoBook/+/1234316',
    phabTicket: 'T415749',
    phabUrl: 'https://phabricator.wikimedia.org/T415749',
    language: 'HTML/Mustache',
    summary: '+3 / -3 lines · branch master',
  },
  {
    id: '1225630',
    project: 'ContentTranslation',
    title: 'CX instrumentation: disambiguate previous edits source',
    status: 'Merged',
    date: '2026-01-23',
    gerritUrl: 'https://gerrit.wikimedia.org/r/c/mediawiki/extensions/ContentTranslation/+/1225630',
    phabTicket: 'T414327',
    phabUrl: 'https://phabricator.wikimedia.org/T414327',
    language: 'JavaScript',
    summary: '+10 / -5 lines · branch master',
  },
  {
    id: '1228273',
    project: 'Parsoid',
    title: 'Fix PHP 8.3 deprecation in Linter::lintTemplateArgInExtensionTag',
    status: 'Merged',
    date: '2026-01-21',
    gerritUrl: 'https://gerrit.wikimedia.org/r/c/mediawiki/services/parsoid/+/1228273',
    phabTicket: 'T414712',
    phabUrl: 'https://phabricator.wikimedia.org/T414712',
    language: 'PHP',
    summary: '+4 / -0 lines · branch master',
  },
  {
    id: '1228291',
    project: 'MediaWiki Core',
    title: 'Fix ReverseChronologicalPager producing unbalanced HTML',
    status: 'Merged',
    date: '2026-01-19',
    gerritUrl: 'https://gerrit.wikimedia.org/r/c/mediawiki/core/+/1228291',
    phabTicket: 'T414887',
    phabUrl: 'https://phabricator.wikimedia.org/T414887',
    language: 'PHP',
    summary: '+3 / -0 lines · branch master',
  },
  {
    id: '1225635',
    project: 'Pywikibot',
    title: 'Remove protocol swapping in api.Request',
    status: 'Merged',
    date: '2026-01-18',
    gerritUrl: 'https://gerrit.wikimedia.org/r/c/pywikibot/core/+/1225635',
    phabTicket: 'T414369',
    phabUrl: 'https://phabricator.wikimedia.org/T414369',
    language: 'Python',
    summary: '+4 / -18 lines · branch master',
  },
  {
    id: '1225648',
    project: 'MediaWiki Core',
    title: 'tests: Provide NAN as string in LanguageIntegrationTest',
    status: 'Merged',
    date: '2026-01-16',
    gerritUrl: 'https://gerrit.wikimedia.org/r/c/mediawiki/core/+/1225648',
    phabTicket: 'T414350',
    phabUrl: 'https://phabricator.wikimedia.org/T414350',
    language: 'PHP',
    summary: '+3 / -3 lines · branch master',
  },
];

export const TOOLS_BUILT: ToolProject[] = [
  {
    id: 'commons-collage-studio',
    title: 'Commons Collage Studio',
    tagline: 'Browser-based image editor deployed on Wikimedia Toolforge',
    description:
      'A non-destructive collage and media composition workbench integrated directly with the Wikimedia Commons API. Search open-licensed media, arrange across 8 responsive layouts, export up to 4K PNG/JPEG/WebP, and generate automatic attribution manifests alongside editable project save/load.',
    featured: true,
    stack: ['JavaScript', 'HTML5', 'CSS3', 'Wikimedia Commons API', 'Toolforge'],
    highlights: [
      'Direct Wikimedia Commons API search & metadata import',
      '8 precision collage layouts with non-destructive layer edits',
      '4K PNG / JPEG / WebP export with automatic attribution manifest',
      'Editable project JSON save & reload workflow',
    ],
    liveUrl: 'https://wikicommons-collage-studio.toolforge.org/',
    repoUrl: 'https://github.com/Adarsh240-feb/WikiCommonCollageStudio',
    license: 'GPL-3.0',
  },
  {
    id: 'gerrit-it',
    title: 'Gerrit-It',
    tagline: 'Wikimedia Gerrit Contributor Analytics & Reporting Platform',
    description:
      'Retrieves public contribution records directly from Wikimedia Gerrit across MediaWiki Core, extensions, skins, bots, and infrastructure repositories—turning them into transparent analytics, day-wise analysis, and independently verifiable reports.',
    featured: true,
    stack: ['TypeScript', 'Vue 3', 'Wikimedia Codex', 'Node.js', 'Gerrit REST API', 'Toolforge'],
    highlights: [
      'Quantifies patches across MediaWiki Core, extensions, skins & bots',
      'Day-wise code review intelligence & peer-review tracking',
      'Built with the official Wikimedia Codex design system',
      'Generates auditable contributor reports directly from Gerrit',
    ],
    liveUrl: 'https://gerrit-it.toolforge.org/',
    repoUrl: 'https://github.com/Adarsh240-feb/Gerrit-It',
    license: 'GPL-3.0',
  },
];

export const COMMUNITY_MILESTONES: CommunityMilestone[] = [
  {
    id: 'wikiclub-uit',
    date: '2025 — 2026',
    title: 'WikiClub Tech-UIT',
    role: 'Tech Lead',
    location: 'Prayagraj, India',
    metric: '50+ students mentored',
    description:
      'Led technical mentorship for undergraduates setting up local MediaWiki environments, navigating Gerrit code review, and shipping their first upstream patches.',
  },
  {
    id: 'gdg-tfug',
    date: 'Current',
    title: 'GDG / TFUG Prayagraj',
    role: 'Core Team Member',
    location: 'Prayagraj, India',
    metric: 'Technical workshops',
    description:
      'Currently serving as a core team member of GDG & TFUG Prayagraj, organizing technical workshops and developer sessions for students and local engineers.',
  },
  {
    id: 'wikiclub-india',
    date: 'Current',
    title: 'WikiClub Tech India',
    role: 'Volunteer & Member',
    location: 'India',
    metric: 'Wikimedia community',
    description:
      'Currently an active member and volunteer with WikiClub Tech India, supporting contributor onboarding, technical sessions, and Wikimedia open-source coordination.',
  },
];

export interface ResolvedPortfolioData {
  patches: PatchEntry[];
  source: 'static-fallback' | 'gerrit-live';
  lastSyncedAt: string;
  headline: {
    submitted: number;
    activeCount: number;
    merged: number;
    mergedDisplay: string;
    extensionsCount: number;
    extensionsDisplay: string;
    studentsMentored: number;
    since: string;
  };
}

export function getPortfolioData(
  overridePatches?: PatchEntry[] | null,
  totalSubmittedOverride?: number | null
): ResolvedPortfolioData {
  const activePatches =
    overridePatches && overridePatches.length > 0 ? overridePatches : PATCHES;
  const mergedCount = activePatches.filter((p) => p.status === 'Merged').length;
  const uniqueExtensions = new Set(
    activePatches
      .map((p) => p.project)
      .filter((name) => name !== 'MediaWiki Core')
  );

  return {
    patches: activePatches,
    source: overridePatches && overridePatches.length > 0 ? 'gerrit-live' : 'static-fallback',
    lastSyncedAt: '2026-12-05',
    headline: {
      submitted:
        typeof totalSubmittedOverride === 'number' && totalSubmittedOverride >= activePatches.length
          ? totalSubmittedOverride
          : HEADLINE_FALLBACK.submitted,
      activeCount: activePatches.length,
      merged: mergedCount,
      mergedDisplay: `${mergedCount}`,
      extensionsCount: uniqueExtensions.size,
      extensionsDisplay: `${uniqueExtensions.size}`,
      studentsMentored: HEADLINE_FALLBACK.studentsMentored,
      since: HEADLINE_FALLBACK.since,
    },
  };
}
