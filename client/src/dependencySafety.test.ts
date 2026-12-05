// Guards the reason two open React Router advisories are accepted rather than fixed (see README, "Dependency note").
// Both need attacker-supplied text to reach the router: an open redirect through <Link>, navigate() or redirect(), and
// attacker-influenced error data in server-side rendering. This site passes only its own fixed paths and data to the router,
// and renders static pages at build time. If a change breaks one of these rules, the accepted risk no longer holds: stop and
// re-read the advisories (GHSA-wrjc-x8rr-h8h6, GHSA-337j-9hxr-rhxg) before adding the exception.
import { describe, expect, it } from 'vitest';

// Every source file except tests, as text, with comments removed so a comment cannot trigger a rule.
const sources = Object.entries(
	import.meta.glob(['./**/*.{ts,tsx}', '!./**/*.test.ts'], {
		query: '?raw',
		import: 'default',
		eager: true,
	}) as Record<string, string>,
).map(([path, text]) => [path, text.replace(/\/\*[\s\S]*?\*\/|(^|[^:])\/\/.*$/gm, '$1')] as const);

const filesMatching = (pattern: RegExp) =>
	sources.filter(([, text]) => pattern.test(text)).map(([path]) => path);

describe('React Router advisory assumptions', () => {
	it('scans the whole source tree', () => {
		expect(sources.length).toBeGreaterThan(30);
	});

	it('never redirects or renders <Navigate>, which would send visitors wherever a value says', () => {
		expect(filesMatching(/\bredirect\(|<Navigate\b/)).toEqual([]);
	});

	it('calls navigate() only from the command palette, whose targets are its own fixed routes', () => {
		expect(filesMatching(/\buseNavigate\(/)).toEqual(['./components/CommandPalette.tsx']);
	});

	it('never injects raw HTML', () => {
		expect(filesMatching(/dangerouslySetInnerHTML/)).toEqual([]);
	});
});
