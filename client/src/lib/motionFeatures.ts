// Loads the motion library's animation engine when it is first needed instead of with the page.
//
// `m` components (see the files that import 'motion/react-m') render without the engine, so the page paints and becomes
// usable first, and nothing animates until the engine arrives. It loads on the visitor's first sign of interaction
// (mouse movement, a press, a key, a touch or a scroll), which on a desktop is normally well before they click anything,
// or straight away on pages that need it at once (`startMotion`). `domMax`, not the smaller `domAnimation`, because the
// Home page's section re-order uses the `layout` prop.
import { useSyncExternalStore } from 'react';

const EVENTS = ['pointermove', 'pointerdown', 'keydown', 'touchstart', 'scroll'] as const;

let start: () => void = () => {};
const started = new Promise<void>((resolve) => {
	start = resolve;
});

/** Load the engine now. For pages that animate from the first scroll (the case-study progress bar). */
export const startMotion = () => start();

// Whether the engine has loaded. Overlays start hidden (to animate in) only when it has: if it is still loading, or failed
// to load (offline, a stale file after a redeploy), they must appear straight away in their final state, never stay hidden.
let ready = false;
const listeners = new Set<() => void>();
export const useMotionReady = () =>
	useSyncExternalStore(
		(onChange) => {
			listeners.add(onChange);
			return () => listeners.delete(onChange);
		},
		() => ready,
		() => false,
	);

let listening = false;
const startOnFirstInteraction = () => {
	if (listening || typeof window === 'undefined') return;
	listening = true;
	const done = () => {
		for (const e of EVENTS) window.removeEventListener(e, done);
		start();
	};
	for (const e of EVENTS) window.addEventListener(e, done, { once: true, passive: true });
};

export const loadMotionFeatures = () => {
	startOnFirstInteraction();
	return started
		.then(() => import('./motionDomMax'))
		.then((mod) => {
			ready = true;
			listeners.forEach((l) => l());
			return mod.default;
		});
};
