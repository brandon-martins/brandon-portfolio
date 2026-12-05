import type { ProcessStep, Testimonial } from './types';

// Real quotes only: a placeholder here reads as an unfinished site.
export const testimonials: Testimonial[] = [
	{
		quote:
			'Brandon transformed MaxiPharma’s online presence. Serving as our Non-Executive IT Director, he designed and built our website with precision, elevating how clients and partners experience our brand. His strategic IT guidance and technical execution are second to none.',
		name: 'Michael Radebe',
		role: 'CEO & Founder',
		company: 'MaxiPharma',
	},
	{
		quote:
			'Working with Brandon transformed how we approach digital infrastructure for the non-profit sector. His strategic insight into platform digitalization helped us strip away operational bottlenecks and deliver services far more effectively. He brings both sharp technical skill and a genuine understanding of mission-driven work.',
		name: 'Kaylin Gill',
		role: 'Founder',
		company: 'Bridgeway Communications',
	},
];

// "How a project runs": shown mainly to the client lens, but present for every visitor.
export const processSteps: ProcessStep[] = [
	{ title: 'Discover', description: '[One-line description of this stage]' },
	{ title: 'Design', description: '[One-line description of this stage]' },
	{ title: 'Build', description: '[One-line description of this stage]' },
	{
		title: 'Launch & support',
		description: '[One-line description of this stage]',
	},
];
