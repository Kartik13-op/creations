/**
 * Kartik Pawar Portfolio - Shared Motion & Screenshot Mode Helpers
 */

const searchParams = new URLSearchParams(window.location.search);

export const IS_SCREENSHOT_MODE = searchParams.get('screenshot') === '1';
export const SCREENSHOT_SECTION = searchParams.get('section') || searchParams.get('act');

export const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
export function prefersReducedMotion() {
  return reducedMotionQuery.matches;
}
