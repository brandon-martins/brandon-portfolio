import type { ProcessStep, Testimonial } from './types';

// Real quotes only: a placeholder here reads as an unfinished site. Keep each one short (data.test.ts sets the limit) and
// trim with "…" from the person's own words rather than rewriting them.
export const testimonials: Testimonial[] = [
	{
		quote:
			'Brandon transformed MaxiPharma’s online presence. … His strategic IT guidance and technical execution are second to none.',
		name: 'Michael Radebe',
		role: 'CEO & Founder',
		company: 'MaxiPharma',
	},
	{
		quote:
			'Working with Brandon transformed how we approach digital infrastructure for the non-profit sector. … He brings both sharp technical skill and a genuine understanding of mission-driven work.',
		name: 'Kaylin Gill',
		role: 'Founder',
		company: 'Bridgeway Communications',
	},
	{
		quote:
			'Brandon turned our vision for Cosmeri Cosmetics into a fully functioning online store. … Sharp, reliable, and easy to work with from day one.',
		name: 'Raoul Stevens',
		role: 'Owner & Founder',
		company: 'Cosmeri Cosmetics',
	},
];

// "How a project runs": shown mainly to the client lens, but present for every visitor.
export const processSteps: ProcessStep[] = [
	{
		title: 'Discover',
		description: 'We agree the goals, audience, scope and budget before any design or code starts.',
	},
	{
		title: 'Design',
		description:
			'I turn the brief into wireframes and a visual design you can react to before it is built.',
	},
	{
		title: 'Build',
		description:
			'I build in small steps and show progress regularly, so you can steer as it takes shape.',
	},
	{
		title: 'Launch & support',
		description:
			'I launch it, check it works for real visitors, and stay on for fixes, updates and maintenance.',
	},
];
