import type { PageRoute, ReviewCategory } from '../data/types';

export const VALID_REVIEW_CATEGORIES: readonly ReviewCategory[] = [
  'keyboards',
  'mice',
  'headphones',
  'smartphones',
  'laptops',
  'accessories',
];

export type ParsedRoute =
  | { page: 'home' }
  | { page: 'reviews'; category: 'all' | ReviewCategory }
  | { page: 'insights' }
  | { page: 'compare'; category?: 'all' | ReviewCategory }
  | { page: 'about' }
  | { page: 'contact' }
  | { page: 'article'; slug: string }
  | { page: 'not-found'; rawHash: string };

function isReviewCategory(value: string): value is ReviewCategory {
  return (VALID_REVIEW_CATEGORIES as readonly string[]).includes(value);
}

/**
 * Parses a URL hash string (e.g., "#/reviews/keyboards", "#/article/my-slug")
 * into a typed route object. Never throws on malformed URI components.
 */
export function parseHashRoute(hash: string): ParsedRoute {
  const cleaned = hash.replace(/^#/, '').trim();
  if (!cleaned || cleaned === '/') {
    return { page: 'home' };
  }

  const normalized = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  const pathOnly = normalized.split('?')[0];
  const segments = pathOnly
    .split('/')
    .filter(Boolean)
    .map((segment) => {
      try {
        return decodeURIComponent(segment);
      } catch {
        return segment;
      }
    });

  if (segments.length === 0) {
    return { page: 'home' };
  }

  const [head, second, ...rest] = segments;

  if (head === 'reviews') {
    if (!second) {
      return { page: 'reviews', category: 'all' };
    }
    if (rest.length === 0 && second === 'all') {
      return { page: 'reviews', category: 'all' };
    }
    if (rest.length === 0 && isReviewCategory(second)) {
      return { page: 'reviews', category: second };
    }
    return { page: 'reviews', category: 'all' };
  }

  if (head === 'insights' && !second) {
    return { page: 'insights' };
  }

  if (head === 'compare') {
    if (!second) {
      return { page: 'compare' };
    }
    if (rest.length === 0 && second === 'all') {
      return { page: 'compare', category: 'all' };
    }
    if (rest.length === 0 && isReviewCategory(second)) {
      return { page: 'compare', category: second };
    }
    return { page: 'compare' };
  }

  if (head === 'about' && !second) {
    return { page: 'about' };
  }

  if (head === 'contact' && !second) {
    return { page: 'contact' };
  }

  if (head === 'article' && second && rest.length === 0) {
    return { page: 'article', slug: second };
  }

  return { page: 'not-found', rawHash: hash };
}

/**
 * Builds the canonical hash string for a given application route.
 */
export function buildHashRoute(
  page: PageRoute,
  options?: { category?: 'all' | ReviewCategory; slug?: string }
): string {
  switch (page) {
    case 'home':
      return '#/';
    case 'reviews': {
      const cat = options?.category ?? 'all';
      return cat === 'all' ? '#/reviews' : `#/reviews/${encodeURIComponent(cat)}`;
    }
    case 'insights':
      return '#/insights';
    case 'compare': {
      const cat = options?.category;
      if (!cat || cat === 'all') return '#/compare';
      return `#/compare/${encodeURIComponent(cat)}`;
    }
    case 'about':
      return '#/about';
    case 'contact':
      return '#/contact';
    case 'article': {
      const slug = options?.slug ?? '';
      return slug ? `#/article/${encodeURIComponent(slug)}` : '#/';
    }
  }
}

/**
 * Navigates to a hash route without creating redundant history entries.
 */
export function pushHashRoute(nextHash: string): void {
  if (window.location.hash === nextHash) return;
  window.location.hash = nextHash;
}

/**
 * Replaces the current hash entry without adding a new browser history record.
 */
export function replaceHashRoute(nextHash: string): void {
  if (window.location.hash === nextHash) return;
  window.history.replaceState(null, '', nextHash);
}
