import type {
  BilingualText,
  ComparisonProduct,
  ComparisonSpecGroup,
  Language,
  ReviewCategory,
} from '../data/types';

export const MAX_COMPARE_PRODUCTS = 4;

export type SpecRowDiffState = 'identical' | 'different' | 'partial_missing' | 'all_missing';

/**
 * Evaluates whether a specification row differs across the selected products,
 * clearly distinguishing unavailable (null) values from confirmed values.
 */
export function getSpecRowState(
  values: (BilingualText | null)[],
  language: Language
): SpecRowDiffState {
  if (values.length === 0) return 'all_missing';

  const normalized = values.map((val) => {
    if (!val) return null;
    const text = val[language].trim().toLowerCase();
    return text.length > 0 ? text : null;
  });

  const present = normalized.filter((item): item is string => item !== null);

  if (present.length === 0) return 'all_missing';
  if (values.length === 1) return 'identical';

  const hasMissing = present.length < normalized.length;
  const uniquePresent = new Set(present);

  if (hasMissing) return 'partial_missing';
  return uniquePresent.size > 1 ? 'different' : 'identical';
}

export function isRowDiffering(state: SpecRowDiffState): boolean {
  return state === 'different' || state === 'partial_missing';
}

/**
 * Summarizes specification differences for the selected products under their category schema.
 */
export function countSpecDifferences(
  products: ComparisonProduct[],
  groups: ComparisonSpecGroup[],
  language: Language
): { total: number; differing: number; identical: number; allMissing: number } {
  let total = 0;
  let differing = 0;
  let identical = 0;
  let allMissing = 0;

  for (const group of groups) {
    for (const field of group.fields) {
      total += 1;
      const values = products.map((product) => product.specs[field.key] ?? null);
      const state = getSpecRowState(values, language);
      if (state === 'all_missing') {
        allMissing += 1;
      } else if (isRowDiffering(state)) {
        differing += 1;
      } else {
        identical += 1;
      }
    }
  }

  return { total, differing, identical, allMissing };
}

export interface SelectionResult {
  ids: string[];
  reason?: 'removed' | 'added' | 'duplicate' | 'limit' | 'category_mismatch' | 'not_found';
  categoryConflict?: ReviewCategory;
}

/**
 * Pure selection handler enforcing deduplication, a 3-product maximum,
 * and single-category consistency so comparisons never mix irrelevant spec schemas.
 */
export function toggleCompareSelection(
  currentIds: string[],
  productId: string,
  allProducts: ComparisonProduct[],
  max: number = MAX_COMPARE_PRODUCTS
): SelectionResult {
  if (currentIds.includes(productId)) {
    return {
      ids: currentIds.filter((id) => id !== productId),
      reason: 'removed',
    };
  }

  const target = allProducts.find((item) => item.id === productId);
  if (!target) {
    return { ids: currentIds, reason: 'not_found' };
  }

  if (currentIds.length >= max) {
    return { ids: currentIds, reason: 'limit' };
  }

  if (currentIds.length > 0) {
    const first = allProducts.find((item) => item.id === currentIds[0]);
    if (first && first.category !== target.category) {
      return {
        ids: currentIds,
        reason: 'category_mismatch',
        categoryConflict: target.category,
      };
    }
  }

  return {
    ids: [...currentIds, productId],
    reason: 'added',
  };
}

/**
 * Validates and deduplicates persisted comparison IDs against the current catalog.
 * Ensures all kept items belong to the same category and respects the max limit.
 */
export function sanitizeCompareIds(
  rawIds: unknown,
  allProducts: ComparisonProduct[],
  max: number = MAX_COMPARE_PRODUCTS
): string[] {
  if (!Array.isArray(rawIds)) return [];

  const validMap = new Map<string, ComparisonProduct>();
  for (const product of allProducts) {
    validMap.set(product.id, product);
  }

  const result: string[] = [];
  let activeCategory: ReviewCategory | null = null;

  for (const entry of rawIds) {
    if (typeof entry !== 'string') continue;
    if (result.includes(entry)) continue;
    const product = validMap.get(entry);
    if (!product) continue;
    if (activeCategory && product.category !== activeCategory) continue;

    activeCategory = product.category;
    result.push(entry);
    if (result.length >= max) break;
  }

  return result;
}
