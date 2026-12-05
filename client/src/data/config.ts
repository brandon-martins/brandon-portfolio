// The subpath (not the package root) keeps the zod contact schema out of the main bundle: it is loaded by the contact form on demand.
import { RESPONSE_TIME } from '@portfolio/shared/site';
import type { SiteConfig } from './types';

// The public address, used everywhere on the site (contact section, command palette, CV, legal notices, footer link).
const EMAIL = 'brandon.martins@webify.co.za';

// Site-wide facts used by the header, hero, footer, contact section and CV page.
export const siteConfig: SiteConfig = {
	name: 'Brandon Martins',
	domain: 'brandonmartins.co.za',
	email: EMAIL,
	location: 'Johannesburg, South Africa',
	availability: { open: true, label: 'Open to opportunities · Johannesburg' },
	cvUrl: '/cv.pdf',
	// VITE_BOOKING_URL can override the Cal.com page per environment; with no override the live page is used.
	bookingUrl: import.meta.env.VITE_BOOKING_URL || 'https://cal.com/brandon-martins',
	// Hero portrait. The file is in client/public; width and height reserve the space so the page doesn't shift while it loads.
	portrait: {
		src: '/portrait.webp',
		alt: 'Brandon Martins at his desk, with code open on his monitors',
		width: 1000,
		height: 747,
	},
	responseTime: RESPONSE_TIME, // shared with the server's acknowledgement email
	stats: { years: '15+', projects: '[##]' },
	social: [
		{
			label: 'GitHub',
			href: 'https://github.com/brandon-martins',
			icon: 'github',
		},
		{
			label: 'LinkedIn',
			href: 'https://www.linkedin.com/in/bjmartins',
			icon: 'linkedin',
		},
		{
			label: 'Email',
			href: `mailto:${EMAIL}`,
			icon: 'email',
		},
		{ label: 'Webify', href: 'https://webify.org.za', icon: 'website' },
	],
};
