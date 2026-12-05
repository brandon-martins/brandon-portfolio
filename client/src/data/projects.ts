import type { Project } from './types';

// Placeholder case-study text until each project is written up.
const todo = '[To be written]';
const blankStudy = {
	context: todo,
	problem: todo,
	role: todo,
	approach: todo,
	outcome: todo,
	retrospective: todo,
};

export const projects: Project[] = [
	{
		slug: 'capstone-placeholder',
		title: '[Capstone project title]',
		type: 'Capstone',
		year: '[Year]',
		summary: '[Problem, approach and outcome in one line]',
		tech: ['[Tech]'],
		institution: '[Institution]',
		links: {},
		caseStudy: blankStudy,
	},
	{
		slug: 'propflow',
		title: 'PropFlow',
		type: 'Personal',
		year: '[Year]',
		summary:
			'South African property portal with WhatsApp enquiries, a bond calculator and ZAR formatting.',
		tech: ['MongoDB', 'Express', 'React', 'Node.js'],
		links: {},
		caseStudy: {
			...blankStudy,
			context: 'A full-stack MERN property portal built for the South African market.',
		},
	},
	{
		slug: 'maxipharma-website',
		title: 'MaxiPharma Laboratories',
		type: 'Client',
		year: '[Year]',
		summary:
			'Brand identity and multipage website for a pharmaceutical startup, including POPIA-compliant legal pages.',
		tech: ['React', 'Vite', 'Tailwind CSS'],
		links: {},
		caseStudy: {
			...blankStudy,
			context: 'Brand identity and website for MaxiPharma Laboratories.',
		},
	},
	{
		slug: 'webify-platform',
		title: 'Webify platform',
		type: 'Client',
		year: '2024',
		summary: 'Staff dashboard, client portal and billing platform with PayFast subscriptions.',
		tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
		links: {},
		caseStudy: {
			...blankStudy,
			context:
				'Internal multi-domain platform for Webify: staff workspace, client portal and billing.',
		},
	},
	{
		slug: 'nightreel',
		title: 'Nightreel',
		type: 'Personal',
		year: '2026',
		summary:
			'Full-stack streaming catalogue (React, Express, MongoDB), rebuilt from a 2022 capstone, with guest accounts, tests and CI.',
		tech: [
			'React',
			'Vite',
			'TypeScript',
			'Tailwind CSS',
			'Express',
			'MongoDB',
			'Playwright',
			'Vercel',
		],
		// No live link yet: add `live` once the site is deployed to Vercel.
		links: { github: 'https://github.com/brandon-martins/brandon-netflix-clone' },
		caseStudy: {
			context:
				'In 2022 I built a Netflix-style catalogue app as a capstone for an Eduonix course. Four years later I rebuilt it as Nightreel, a project a recruiter or tech lead can open for two minutes and see that I build things properly: it runs, it is secure, it is tested, and the history is clean.',
			problem:
				'The original did not work. The banner could pick a title at index -1, URLs were built with single quotes where backticks were needed so no image or API call succeeded, five endpoints had a mistyped bracket, and a field name was misspelled. It had no backend, so no accounts and nothing to save. The TMDB API key was written into the source, shipped to every browser and committed to the repository. It also ran on Create React App, which is deprecated, with old packages, no tests and no CI.',
			role: 'I was the only developer and the product owner. I set the audience, chose the stack, the name and the hosting, and kept the scope small on purpose: no profiles, ratings, recommendations or payments. I set the delivery rules too: nothing goes straight to the main branch, every change is one concern in one pull request with a Conventional Commit title, CI must pass, and dependencies stay on their latest stable versions unless an exception is documented. I worked with an AI assistant (Claude) for much of the implementation, test writing and verification; I directed the work, made the decisions and am accountable for the result.',
			approach:
				'A React 19 and Vite client talks to an Express 5 API, which calls TMDB and stores users, saved lists and cached responses in MongoDB. The TMDB key lives only in server configuration, so the browser never sees it. Guest sign-in creates a real temporary account that a MongoDB TTL index deletes after 7 days, rather than a shared demo login. Passwords use scrypt from Node’s standard library, and the data stores sit behind small interfaces, so the same code runs on MongoDB or in memory for a mock mode and fast tests. Client and API deploy together as one Vercel project, which avoids CORS and third-party cookie problems. Quality is checked by unit, component, integration and Playwright end-to-end tests, automated accessibility checks, a WCAG AA contrast test, and CI on every pull request.',
			outcome:
				'The app is built and verified locally, with deployment to Vercel next. On the production build with sample data (December 2026), Lighthouse scores 99 to 100 for Performance, Accessibility, Best Practices and SEO on the home, search and sign-in pages, on mobile and desktop. There are 94 server tests, 80 client tests and an end-to-end browser test, with no Content-Security-Policy violations across the main flows in a real browser. The original bugs are gone, with regression tests for the -1 banner index and the malformed API URLs. Not yet measured: performance with real posters on the live site, the MongoDB code against a real database, and trailer playback.',
			retrospective:
				'Passing tests were not enough. In a real browser I found confirmation messages hidden behind the modal dialog and a navigation bar that overflowed on a phone. My contrast test passed while Lighthouse flagged the red buttons at 4.44:1, because the text inherited an off-white colour, so I fixed the buttons and added a test that fails if an accent-coloured element does not set white text. All 80 files had Windows line endings, which broke the formatter and a test that reads a config file; I fixed that in a dedicated pull request. I now target the production Node version explicitly instead of testing on a different one, and I break each new test or lint rule on purpose once to prove it can fail.',
		},
	},
];

// Lookup helpers: getProject powers /projects/:slug, projectsUsing powers the skill → project counts.
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const projectsUsing = (tech: string) => projects.filter((p) => p.tech.includes(tech));
