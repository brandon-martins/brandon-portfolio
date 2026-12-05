import type { Role } from './types';

// Roles, newest first. `projectSlugs` must match slugs in projects.ts (checked by data.test.ts).
// TODO: these are draft bullets built from facts already on the site, with no numbers. Review them and replace them with
// real, quantified impact bullets; the start and end years in [Year] are still to fill in.
export const experience: Role[] = [
	{
		id: 'webify',
		title: 'Founder & Director',
		org: 'Webify Web Solutions (Pty) Ltd',
		start: '2024',
		end: null,
		badge: 'Founder, Webify Web Solutions',
		bullets: [
			'Founded and run a South African web agency delivering websites, apps, custom software, SEO and ongoing maintenance for clients in pharmaceuticals, e-commerce and the non-profit sector.',
			'Built Webify’s own platform: a staff workspace, client portal and billing system with PayFast subscriptions, on React, Node.js, Express and MongoDB.',
			'Take client projects from first brief to launch, including an online store and a pharmaceutical company’s website with POPIA-compliant legal pages.',
		],
		tech: ['React', 'Node.js', 'MongoDB'],
		projectSlugs: ['webify-platform', 'maxipharma-website'],
	},
	{
		id: 'maxipharma',
		title: 'Non-Executive IT Director',
		org: 'MaxiPharma Laboratories',
		start: '[Year]',
		end: null,
		badge: 'Non-Exec IT Director, MaxiPharma',
		bullets: [
			'Give strategic IT guidance to a pharmaceutical start-up as Non-Executive IT Director.',
			'Designed and built the company’s brand identity and multipage website, including POPIA-compliant legal pages.',
		],
		tech: ['IT strategy', 'React', 'Tailwind CSS'],
		projectSlugs: ['maxipharma-website'],
	},
	{
		id: 'standard-bank',
		title: 'Senior System Software Engineer',
		org: 'Standard Bank Group IT',
		start: '[Year]',
		end: '[Year]',
		bullets: [
			'Engineered and maintained enterprise banking systems in Java and C# as a senior engineer in Group IT.',
			'Completed the bank’s internal training in mainframe and enterprise technologies, including COBOL, JCL, DB2 and UNIX/Linux.',
		],
		tech: ['Java', 'C#'],
		projectSlugs: [],
	},
];
