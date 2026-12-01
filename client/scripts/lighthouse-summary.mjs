// Prints the scores of the last `lhci autorun` (every run, per page) to the CI log and to the run's summary page.
// Why: lhci only reports failures, so a passing or borderline score is invisible, and deciding when the Lighthouse step can
// be made blocking again needs the real numbers. Reads .lighthouseci/lhr-*.json from the current directory (the repo root).
import { appendFileSync, existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const DIR = '.lighthouseci';
const CATEGORIES = [
	['performance', 'Performance'],
	['accessibility', 'Accessibility'],
	['best-practices', 'Best practices'],
	['seo', 'SEO'],
];

if (!existsSync(DIR)) {
	console.log('No .lighthouseci folder: Lighthouse did not run, so there are no scores to show.');
	process.exit(0);
}

// Group every run by page. `/index.html` is shown as `/`, the way a visitor sees it.
const pages = new Map();
for (const file of readdirSync(DIR).filter((n) => /^lhr-.*\.json$/.test(n))) {
	const lhr = JSON.parse(readFileSync(join(DIR, file), 'utf8'));
	const path = new URL(lhr.finalUrl).pathname.replace(/index\.html$/, '') || '/';
	const runs = pages.get(path) ?? [];
	runs.push(lhr.categories);
	pages.set(path, runs);
}

const median = (xs) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];
const cell = (runs, id) => {
	const scores = runs.map((c) => Math.round((c[id]?.score ?? 0) * 100));
	return `${scores.join(' · ')} (median ${median(scores)})`;
};

const header = `| Page | ${CATEGORIES.map(([, label]) => label).join(' | ')} |`;
const divider = `|---|${CATEGORIES.map(() => '---').join('|')}|`;
const rows = [...pages]
	.sort(([a], [b]) => a.localeCompare(b))
	.map(
		([path, runs]) => `| \`${path}\` | ${CATEGORIES.map(([id]) => cell(runs, id)).join(' | ')} |`,
	);
const table = [header, divider, ...rows].join('\n');

const title = 'Lighthouse scores, every run (budget: 90 or more)';
console.log(`${title}\n\n${table}`);
if (process.env.GITHUB_STEP_SUMMARY) {
	appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### ${title}\n\n${table}\n`);
}
