import { ArrowDown, Check, ExternalLink, Plus, Search, X } from 'lucide-react';
import { type ReactNode, useMemo, useState } from 'react';
import { EditorialMedia } from '../components/EditorialMedia';
import {
  CATEGORY_SPEC_SCHEMAS,
  COMPARISON_PRODUCTS,
  DEFAULT_COMPARE_IDS,
} from '../data/products';
import type {
  ComparisonProduct,
  Language,
  ProductDataStatus,
  ReviewCategory,
} from '../data/types';
import { UI_STRINGS } from '../data/uiStrings';
import {
  countSpecDifferences,
  getSpecRowState,
  isRowDiffering,
  MAX_COMPARE_PRODUCTS,
  toggleCompareSelection,
} from '../lib/compareUtils';

interface ComparePageProps {
  language: Language;
  selectedIds: string[];
  initialCategory?: 'all' | ReviewCategory;
  onCategoryChange: (category: 'all' | ReviewCategory) => void;
  onSelectedIdsChange: (nextIds: string[]) => void;
}

const FILTER_CATEGORIES: ('all' | ReviewCategory)[] = [
  'all',
  'laptops',
  'smartphones',
  'headphones',
  'keyboards',
];

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Nhãn hiển thị song ngữ cho 3 trạng thái dữ liệu sản phẩm.
 */
function getStatusLabel(status: ProductDataStatus, lang: Language): string {
  if (status === 'verified') return UI_STRINGS.compare.verifiedBadge[lang];
  if (status === 'partial') return UI_STRINGS.compare.partialBadge[lang];
  return UI_STRINGS.compare.demoBadge[lang];
}

/**
 * Màu chữ và viền tối giản (đơn sắc / Platinum) cho 3 trạng thái dữ liệu.
 */
function getStatusClasses(status: ProductDataStatus): string {
  if (status === 'verified') return 'text-[#17191D] font-medium';
  if (status === 'partial') return 'text-[#5C6066]';
  return 'text-[#777B80] italic';
}

export function ComparePage({
  language,
  selectedIds,
  initialCategory = 'laptops',
  onCategoryChange,
  onSelectedIdsChange,
}: ComparePageProps) {
  const [query, setQuery] = useState('');
  const [showDiffOnly, setShowDiffOnly] = useState(false);
  const [conflictProduct, setConflictProduct] = useState<ComparisonProduct | null>(null);

  const selectedProducts = useMemo(() => {
    const map = new Map(COMPARISON_PRODUCTS.map((item) => [item.id, item]));
    return selectedIds
      .map((id) => map.get(id))
      .filter((item): item is ComparisonProduct => Boolean(item));
  }, [selectedIds]);

  const activeCompareCategory: ReviewCategory | null =
    selectedProducts[0]?.category ?? null;

  const activeSchema = useMemo(
    () => (activeCompareCategory ? CATEGORY_SPEC_SCHEMAS[activeCompareCategory] : []),
    [activeCompareCategory]
  );

  const diffStats = useMemo(
    () => countSpecDifferences(selectedProducts, activeSchema, language),
    [selectedProducts, activeSchema, language]
  );

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return COMPARISON_PRODUCTS.filter((product) => {
      if (initialCategory !== 'all' && product.category !== initialCategory) {
        return false;
      }
      if (!normalized) return true;
      const haystack = [
        product.name.en,
        product.name.vi,
        product.brand.en,
        product.brand.vi,
        product.modelCode ?? '',
        product.verification?.modelCode ?? '',
        product.summary.en,
        product.summary.vi,
        UI_STRINGS.categories[product.category].en,
        UI_STRINGS.categories[product.category].vi,
        ...product.features.flatMap((f) => [f.en, f.vi]),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [initialCategory, query]);

  const differingSummaryItems = useMemo(() => {
    if (selectedProducts.length < 2) return [];
    const items: {
      key: string;
      label: string;
      entries: { productName: string; value: string | null }[];
    }[] = [];

    for (const group of activeSchema) {
      for (const field of group.fields) {
        const rawValues = selectedProducts.map((product) => product.specs[field.key] ?? null);
        const state = getSpecRowState(rawValues, language);
        if (isRowDiffering(state)) {
          items.push({
            key: `${group.id}-${field.key}`,
            label: field.label[language],
            entries: selectedProducts.map((product) => ({
              productName: product.name[language],
              value: product.specs[field.key]?.[language] ?? null,
            })),
          });
        }
      }
    }
    return items;
  }, [selectedProducts, activeSchema, language]);

  const handleToggleProduct = (product: ComparisonProduct) => {
    const result = toggleCompareSelection(
      selectedIds,
      product.id,
      COMPARISON_PRODUCTS,
      MAX_COMPARE_PRODUCTS
    );

    if (result.reason === 'category_mismatch') {
      setConflictProduct(product);
      return;
    }

    setConflictProduct(null);
    onSelectedIdsChange(result.ids);
  };

  const handleRemoveProduct = (productId: string) => {
    setConflictProduct(null);
    onSelectedIdsChange(selectedIds.filter((id) => id !== productId));
  };

  const handleClearComparison = () => {
    setConflictProduct(null);
    setShowDiffOnly(false);
    onSelectedIdsChange([]);
  };

  const handleSwitchCategoryToConflict = () => {
    if (!conflictProduct) return;
    onCategoryChange(conflictProduct.category);
    onSelectedIdsChange([conflictProduct.id]);
    setConflictProduct(null);
    setShowDiffOnly(false);
  };

  const handleLoadExample = () => {
    setConflictProduct(null);
    setShowDiffOnly(false);
    onCategoryChange('laptops');
    onSelectedIdsChange([...DEFAULT_COMPARE_IDS]);
  };

  const scrollToTable = () => {
    const el = document.getElementById('comparison-table');
    if (!el) return;
    el.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const isLimitReached = selectedIds.length >= MAX_COMPARE_PRODUCTS;

  return (
    <div className={selectedProducts.length > 0 ? 'pb-24' : 'pb-16'}>
      {/* Page Header */}
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 lg:pt-16 pb-10">
        <header className="max-w-3xl">
          <div className="text-[12px] font-mono text-[#5C6066] mb-3">
            {UI_STRINGS.compare.eyebrow[language]}
          </div>
          <h1 className="font-display text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.12] font-extrabold tracking-[-0.03em] text-[#17191D]">
            {UI_STRINGS.compare.title[language]}
          </h1>
          <p className="mt-4 text-[16px] leading-[1.6] text-[#5C6066] max-w-[65ch]">
            {UI_STRINGS.compare.description[language]}
          </p>
        </header>

        {/* Ghi chú minh bạch trạng thái dữ liệu & nguồn tham khảo */}
        <div className="mt-8 border-y border-[#E5E5E2] bg-[#EFEFEC]/50 px-5 py-4">
          <div className="text-[11.5px] font-mono font-medium text-[#17191D]">
            {initialCategory === 'laptops'
              ? UI_STRINGS.compare.laptopsNoticeTitle[language]
              : UI_STRINGS.compare.demoBannerTitle[language]}
          </div>
          <p className="mt-1 text-[13.5px] leading-[1.6] text-[#4B4F56] max-w-[78ch]">
            {initialCategory === 'laptops'
              ? UI_STRINGS.compare.laptopsNoticeBody[language]
              : UI_STRINGS.compare.demoBannerBody[language]}
          </p>
        </div>
      </div>

      {/* Product Browser Section */}
      <section
        id="compare-catalog"
        aria-label={UI_STRINGS.compare.browseTitle[language]}
        className="max-w-[1200px] mx-auto px-5 sm:px-8 pb-14 border-b border-[#E5E5E2]"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <h2 className="font-display text-[21px] font-bold tracking-[-0.02em] text-[#17191D]">
              {UI_STRINGS.compare.browseTitle[language]}
            </h2>
            <p className="mt-1 text-[13.5px] text-[#5C6066]">
              {UI_STRINGS.compare.browseHint[language]}
              {activeCompareCategory && (
                <>
                  {' '}
                  <span className="font-mono text-[12px] text-[#17191D]">
                    ({UI_STRINGS.categories[activeCompareCategory][language]})
                  </span>
                </>
              )}
            </p>
          </div>
          <div className="text-[12px] font-mono text-[#5C6066] tabular-nums">
            {UI_STRINGS.compare.selectedCount[language](
              selectedIds.length,
              MAX_COMPARE_PRODUCTS
            )}
          </div>
        </div>

        {/* Category Filter & Search Toolbar */}
        <div className="py-5 border-y border-[#E5E5E2] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label={UI_STRINGS.compare.browseTitle[language]}
            className="flex flex-wrap items-center gap-1 bg-[#EFEFEC] p-1"
          >
            {FILTER_CATEGORIES.map((cat) => {
              const active = initialCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(cat)}
                  className={`px-3 py-1.5 text-[13px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17191D] ${
                    active
                      ? 'bg-[#17191D] text-[#F7F7F5]'
                      : 'text-[#4B4F56] hover:text-[#17191D]'
                  }`}
                >
                  {cat === 'all'
                    ? UI_STRINGS.compare.allCategories[language]
                    : UI_STRINGS.categories[cat][language]}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-[#5C6066] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={UI_STRINGS.compare.searchPlaceholder[language]}
              aria-label={UI_STRINGS.compare.searchPlaceholder[language]}
              className="w-full h-10 pl-9 pr-9 bg-[#F7F7F5] border border-[#D4D4CE] text-[14px] text-[#17191D] placeholder:text-[#5C6066] focus:outline-none focus:border-[#17191D] transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={UI_STRINGS.compare.clearSearch[language]}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 inline-flex items-center justify-center text-[#5C6066] hover:text-[#17191D] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#17191D]"
              >
                <X className="w-4 h-4" strokeWidth={1.6} />
              </button>
            )}
          </div>
        </div>

        {/* Cross-category conflict notice */}
        {conflictProduct && (
          <div
            role="status"
            className="mt-5 border border-[#17191D] bg-[#EFEFEC]/70 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="text-[13.5px] text-[#17191D]">
              <span className="font-medium">
                {UI_STRINGS.compare.categoryConflictTitle[language]}
              </span>{' '}
              <span className="text-[#4B4F56]">
                {conflictProduct.name[language]} (
                {UI_STRINGS.categories[conflictProduct.category][language]})
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleSwitchCategoryToConflict}
                className="bg-[#17191D] text-[#F7F7F5] px-3.5 py-1.5 text-[12.5px] font-semibold hover:bg-[#2A2D33] transition-colors cursor-pointer"
              >
                {UI_STRINGS.compare.categoryConflictAction[language](
                  UI_STRINGS.categories[conflictProduct.category][language]
                )}
              </button>
              <button
                type="button"
                onClick={() => setConflictProduct(null)}
                className="text-[12.5px] font-semibold text-[#5C6066] hover:text-[#17191D] cursor-pointer px-1 py-1"
              >
                {UI_STRINGS.compare.dismiss[language]}
              </button>
            </div>
          </div>
        )}

        <div className="py-4 text-[12px] font-mono text-[#5C6066] tabular-nums">
          {UI_STRINGS.compare.productCount[language](filteredProducts.length)}
        </div>

        {/* Product Selection Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => {
              const isSelected = selectedIds.includes(product.id);
              const isDifferentCategory =
                !isSelected &&
                activeCompareCategory !== null &&
                product.category !== activeCompareCategory;
              const isDisabled = !isSelected && isLimitReached && !isDifferentCategory;

              return (
                <article
                  key={product.id}
                  className={`flex flex-col border transition-colors ${
                    isSelected
                      ? 'border-[#17191D] bg-[#FFFFFF]/60'
                      : 'border-[#E5E5E2] bg-[#F7F7F5]'
                  }`}
                >
                  <div className="p-4 flex flex-col flex-1">
                    <EditorialMedia
                      image={product.image}
                      diagramType={product.diagramType}
                      alt={product.imageAlt[language]}
                      aspectClass="aspect-[16/10]"
                      fit={product.dataStatus !== 'demo' ? 'contain' : 'cover'}
                      surfaceClass={product.dataStatus !== 'demo' ? 'bg-white' : 'bg-[#EFEFEC]'}
                      paddingClass={product.dataStatus !== 'demo' ? 'p-3 sm:p-4' : ''}
                      className={product.image ? 'mb-4' : 'mb-2'}
                    />
                    {!product.image && (
                      <p className="mb-3 text-[10.5px] font-mono text-[#777B80]">
                        {UI_STRINGS.compare.imagePlaceholderNote[language]}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-mono text-[#5C6066] mb-2">
                      <span>{UI_STRINGS.categories[product.category][language]}</span>
                      <span aria-hidden="true">·</span>
                      <span className={getStatusClasses(product.dataStatus)}>
                        {getStatusLabel(product.dataStatus, language)}
                      </span>
                    </div>

                    <h3 className="text-[16.5px] leading-[1.3] font-bold tracking-[-0.015em] text-[#17191D]">
                      {product.name[language]}
                    </h3>
                    {product.modelCode && (
                      <div className="mt-1 text-[11px] font-mono text-[#5C6066]">
                        {UI_STRINGS.compare.modelCodeLabel[language]}: {product.modelCode}
                      </div>
                    )}
                    <p className="mt-2 text-[13.5px] leading-[1.55] text-[#5C6066] flex-1">
                      {product.summary[language]}
                    </p>
                    {product.verification?.skuStatusNote && (
                      <p className="mt-2 text-[11.5px] font-mono text-[#6A4E23]">
                        {product.verification.skuStatusNote[language]}
                      </p>
                    )}

                    <div className="mt-4 pt-3.5 border-t border-[#E5E5E2] flex items-center justify-between gap-3">
                      <span className="text-[11.5px] font-mono text-[#5C6066]">
                        {product.brand[language]}
                      </span>
                      <button
                        type="button"
                        disabled={isDisabled}
                        onClick={() => handleToggleProduct(product)}
                        aria-pressed={isSelected}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-[12.5px] font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17191D] ${
                          isSelected
                            ? 'bg-[#17191D] text-[#F7F7F5] hover:bg-[#2A2D33] cursor-pointer'
                            : isDisabled
                            ? 'bg-[#EFEFEC] text-[#5C6066] cursor-not-allowed'
                            : isDifferentCategory
                            ? 'border border-[#D4D4CE] text-[#5C6066] hover:border-[#17191D] hover:text-[#17191D] cursor-pointer'
                            : 'border border-[#17191D] text-[#17191D] hover:bg-[#17191D] hover:text-[#F7F7F5] cursor-pointer'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                            <span>{UI_STRINGS.compare.selectedLabel[language]}</span>
                          </>
                        ) : isDisabled ? (
                          <span>{UI_STRINGS.compare.limitReached[language]}</span>
                        ) : isDifferentCategory ? (
                          <span>{UI_STRINGS.compare.differentCategoryHint[language]}</span>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
                            <span>{UI_STRINGS.compare.addToCompare[language]}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="py-16 border-t border-[#E5E5E2] text-center">
            <h3 className="font-display text-[18px] font-bold text-[#17191D]">
              {UI_STRINGS.compare.noMatchesTitle[language]}
            </h3>
            <p className="mt-2 text-[14px] text-[#5C6066]">
              {UI_STRINGS.compare.noMatchesBody[language]}
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                onCategoryChange('all');
              }}
              className="mt-5 px-5 py-2.5 text-[13px] font-semibold bg-[#17191D] text-[#F7F7F5] hover:bg-[#2A2D33] transition-colors cursor-pointer"
            >
              {UI_STRINGS.common.clearFilters[language]}
            </button>
          </div>
        )}
      </section>

      {/* Comparison Matrix Section */}
      <section
        id="comparison-table"
        aria-label={UI_STRINGS.compare.tableHeading[language]}
        className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-14 pb-16 scroll-mt-20"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b border-[#17191D]">
          <div>
            <h2 className="font-display text-[24px] sm:text-[26px] font-bold tracking-[-0.025em] text-[#17191D]">
              {UI_STRINGS.compare.tableHeading[language]}
            </h2>
            {selectedProducts.length > 1 && (
              <p className="mt-1.5 text-[12px] font-mono text-[#5C6066] tabular-nums">
                {UI_STRINGS.compare.diffSummary[language](
                  diffStats.differing,
                  diffStats.identical
                )}
              </p>
            )}
            {selectedProducts.length === 1 && (
              <p className="mt-1.5 text-[13.5px] text-[#5C6066]">
                {UI_STRINGS.compare.singleProductNote[language]}
              </p>
            )}
          </div>

          {selectedProducts.length > 0 && (
            <div className="flex flex-wrap items-center gap-5">
              {/* Show differences only switch */}
              <button
                type="button"
                role="switch"
                aria-checked={showDiffOnly}
                onClick={() => setShowDiffOnly((prev) => !prev)}
                className="inline-flex items-center gap-2.5 text-[13px] font-medium text-[#17191D] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17191D]"
              >
                <span
                  aria-hidden="true"
                  className={`relative w-9 h-5 border transition-colors ${
                    showDiffOnly
                      ? 'bg-[#17191D] border-[#17191D]'
                      : 'bg-[#EFEFEC] border-[#A6A6A0]'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 w-3.5 h-3.5 transition-transform ${
                      showDiffOnly
                        ? 'translate-x-[17px] bg-[#F7F7F5]'
                        : 'translate-x-[2px] bg-[#17191D]'
                    }`}
                  />
                </span>
                <span>{UI_STRINGS.compare.showDiffOnly[language]}</span>
              </button>

              <button
                type="button"
                onClick={handleClearComparison}
                className="editorial-link text-[13px] font-medium text-[#5C6066] hover:text-[#17191D] cursor-pointer py-1"
              >
                {UI_STRINGS.compare.clearComparison[language]}
              </button>
            </div>
          )}
        </div>

        {selectedProducts.length === 0 ? (
          <div className="py-20 border-b border-[#E5E5E2] text-center max-w-xl mx-auto">
            <h3 className="text-[20px] font-semibold text-[#17191D]">
              {UI_STRINGS.compare.emptyTitle[language]}
            </h3>
            <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#5C6066]">
              {UI_STRINGS.compare.emptyBody[language]}
            </p>
            <button
              type="button"
              onClick={handleLoadExample}
              className="mt-6 bg-[#17191D] text-[#F7F7F5] px-5 py-2.5 text-[13.5px] font-medium hover:bg-[#2A2D33] transition-colors cursor-pointer"
            >
              {UI_STRINGS.compare.loadExample[language]}
            </button>
          </div>
        ) : (
          <div className="space-y-12">
            {/* Horizontal scroll cue on mobile */}
            <p className="sm:hidden pt-4 text-[11px] font-mono text-[#5C6066]">
              {UI_STRINGS.compare.scrollCue[language]} →
            </p>

            {/* Responsive Sticky-First-Column Comparison Table */}
            <div className="overflow-x-auto border-b border-[#E5E5E2]">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#E5E5E2] align-top">
                    <th
                      scope="col"
                      className="sticky left-0 z-10 bg-[#F7F7F5] border-r border-[#E5E5E2] py-5 pr-4 w-[160px] sm:w-[210px] min-w-[148px] sm:min-w-[190px] text-[11px] font-mono uppercase tracking-[0.08em] text-[#5C6066]"
                    >
                      {UI_STRINGS.compare.attributeColumn[language]}
                    </th>
                    {selectedProducts.map((product) => (
                      <th
                        key={product.id}
                        scope="col"
                        className="py-4 px-3.5 sm:px-5 min-w-[188px] sm:min-w-[235px] border-r border-[#E5E5E2] last:border-r-0 font-normal align-top"
                      >
                        <div className="space-y-3">
                          <EditorialMedia
                            image={product.image}
                            diagramType={product.diagramType}
                            alt={product.imageAlt[language]}
                            aspectClass="aspect-[16/10]"
                            fit={product.dataStatus !== 'demo' ? 'contain' : 'cover'}
                            surfaceClass={product.dataStatus !== 'demo' ? 'bg-white' : 'bg-[#EFEFEC]'}
                            paddingClass={product.dataStatus !== 'demo' ? 'p-2 sm:p-3' : ''}
                            className="max-h-[104px] sm:max-h-[132px]"
                          />
                          <div className="space-y-1">
                            <div className="flex items-start justify-between gap-2">
                              <span className="text-[11px] font-mono text-[#5C6066]">
                                {product.brand[language]}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleRemoveProduct(product.id)}
                                aria-label={`${UI_STRINGS.compare.removeLabel[language]} ${product.name[language]}`}
                                className="inline-flex items-center gap-1 text-[11px] font-mono text-[#5C6066] hover:text-[#17191D] cursor-pointer py-0.5 px-1 -mr-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17191D]"
                              >
                                <X className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                                <span className="sr-only sm:not-sr-only">
                                  {UI_STRINGS.compare.removeLabel[language]}
                                </span>
                              </button>
                            </div>
                            <div className="text-[15.5px] leading-[1.3] font-bold tracking-[-0.015em] text-[#17191D]">
                              {product.name[language]}
                            </div>
                            {product.modelCode && (
                              <div className="text-[11px] font-mono text-[#5C6066]">
                                {product.modelCode}
                              </div>
                            )}
                          </div>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {/* Nhóm Tổng quan — sử dụng Inter đồng bộ toàn bộ bảng so sánh */}
                  <tr className="bg-[#EFEFEC]/60 border-b border-[#E5E5E2]">
                    <th
                      scope="colgroup"
                      colSpan={selectedProducts.length + 1}
                      className="sticky left-0 py-2.5 px-3 text-[12px] font-bold uppercase tracking-[0.06em] text-[#17191D]"
                    >
                      {UI_STRINGS.compare.overviewGroup[language]}
                    </th>
                  </tr>
                  <tr className="border-b border-[#E5E5E2]">
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-[#F7F7F5] border-r border-[#E5E5E2] py-3.5 pr-4 pl-2 text-[13.5px] font-medium text-[#4B4F56]"
                    >
                      {UI_STRINGS.compare.categoryRow[language]}
                    </th>
                    {selectedProducts.map((product) => (
                      <td
                        key={product.id}
                        className="py-3.5 px-4 sm:px-5 border-r border-[#E5E5E2] last:border-r-0 text-[14px] text-[#4B4F56]"
                      >
                        {UI_STRINGS.categories[product.category][language]}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-[#E5E5E2]">
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-[#F7F7F5] border-r border-[#E5E5E2] py-3.5 pr-4 pl-2 text-[13.5px] font-medium text-[#4B4F56]"
                    >
                      {UI_STRINGS.compare.modelRow[language]}
                    </th>
                    {selectedProducts.map((product) => (
                      <td
                        key={product.id}
                        className={`py-3.5 px-4 sm:px-5 border-r border-[#E5E5E2] last:border-r-0 text-[12.5px] font-mono ${
                          product.modelCode ? 'text-[#17191D]' : 'italic text-[#5C6066]'
                        }`}
                      >
                        {product.modelCode ?? UI_STRINGS.compare.notSpecified[language]}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-[#E5E5E2]">
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-[#F7F7F5] border-r border-[#E5E5E2] py-3.5 pr-4 pl-2 text-[13.5px] font-medium text-[#4B4F56]"
                    >
                      {UI_STRINGS.compare.brandRow[language]}
                    </th>
                    {selectedProducts.map((product) => (
                      <td
                        key={product.id}
                        className="py-3.5 px-4 sm:px-5 border-r border-[#E5E5E2] last:border-r-0 text-[13px] font-mono text-[#5C6066]"
                      >
                        <span>{product.brand[language]} · </span>
                        <span className={getStatusClasses(product.dataStatus)}>
                          {getStatusLabel(product.dataStatus, language)}
                        </span>
                      </td>
                    ))}
                  </tr>

                  {/* Category-specific Specification Groups */}
                  {activeSchema.map((group) => {
                    const visibleFields = group.fields.filter((field) => {
                      if (!showDiffOnly) return true;
                      const values = selectedProducts.map(
                        (product) => product.specs[field.key] ?? null
                      );
                      return isRowDiffering(getSpecRowState(values, language));
                    });

                    if (visibleFields.length === 0) return null;

                    return (
                      <FragmentGroup key={group.id} title={group.title[language]} colSpan={selectedProducts.length + 1}>
                        {visibleFields.map((field) => {
                          const rawValues = selectedProducts.map(
                            (product) => product.specs[field.key] ?? null
                          );
                          const rowState = getSpecRowState(rawValues, language);
                          const differing = isRowDiffering(rowState);

                          return (
                            <tr
                              key={field.key}
                              className={`border-b border-[#E5E5E2] align-top ${
                                differing ? 'bg-[#EFEFEC]/55' : 'bg-transparent'
                              }`}
                            >
                              <th
                                scope="row"
                                className={`sticky left-0 z-10 border-r border-[#E5E5E2] py-3.5 pr-4 pl-3 text-[13.5px] ${
                                  differing
                                    ? 'bg-[#EFEFEC] border-l-2 border-l-[#17191D] font-semibold text-[#17191D]'
                                    : 'bg-[#F7F7F5] border-l-2 border-l-transparent font-medium text-[#4B4F56]'
                                }`}
                              >
                                <div className="space-y-1">
                                  <div>{field.label[language]}</div>
                                  {selectedProducts.length > 1 && rowState === 'different' && (
                                    <div className="text-[10.5px] font-mono font-normal uppercase tracking-[0.04em] text-[#17191D]">
                                      {UI_STRINGS.compare.diffBadge[language]}
                                    </div>
                                  )}
                                  {selectedProducts.length > 1 && rowState === 'partial_missing' && (
                                    <div className="text-[10.5px] font-mono font-normal uppercase tracking-[0.04em] text-[#6A4E23]">
                                      {UI_STRINGS.compare.partialMissingBadge[language]}
                                    </div>
                                  )}
                                </div>
                              </th>
                              {selectedProducts.map((product) => {
                                const val = product.specs[field.key] ?? null;
                                return (
                                  <td
                                    key={product.id}
                                    className={`py-3.5 px-4 sm:px-5 border-r border-[#E5E5E2] last:border-r-0 leading-[1.52] ${
                                      val === null
                                        ? 'italic font-mono text-[12px] text-[#5C6066]'
                                        : differing
                                        ? 'text-[14px] font-semibold text-[#17191D]'
                                        : 'text-[14px] font-normal text-[#4B4F56]'
                                    }`}
                                  >
                                    {val ? val[language] : UI_STRINGS.compare.notSpecified[language]}
                                  </td>
                                );
                              })}
                            </tr>
                          );
                        })}
                      </FragmentGroup>
                    );
                  })}

                  {/* Notice if showDiffOnly filtered out all spec rows */}
                  {showDiffOnly && diffStats.differing === 0 && (
                    <tr className="border-b border-[#E5E5E2]">
                      <td
                        colSpan={selectedProducts.length + 1}
                        className="py-10 px-4 text-center"
                      >
                        <div className="text-[15px] font-medium text-[#17191D]">
                          {UI_STRINGS.compare.noDiffsTitle[language]}
                        </div>
                        <p className="mt-1.5 text-[13.5px] text-[#5C6066]">
                          {UI_STRINGS.compare.noDiffsBody[language]}
                        </p>
                      </td>
                    </tr>
                  )}

                  {/* Nhóm Đánh giá biên tập — sử dụng Inter 400/500/600 rõ ràng, dễ quét */}
                  <tr className="bg-[#EFEFEC]/60 border-b border-[#E5E5E2]">
                    <th
                      scope="colgroup"
                      colSpan={selectedProducts.length + 1}
                      className="sticky left-0 py-2.5 px-3 text-[12px] font-bold uppercase tracking-[0.06em] text-[#17191D]"
                    >
                      {UI_STRINGS.compare.qualitativeGroup[language]}
                    </th>
                  </tr>

                  <tr className="border-b border-[#E5E5E2] align-top">
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-[#F7F7F5] border-r border-[#E5E5E2] py-4 pr-4 pl-3 text-[13.5px] font-semibold text-[#17191D]"
                    >
                      {UI_STRINGS.compare.featuresRow[language]}
                    </th>
                    {selectedProducts.map((product) => (
                      <td
                        key={product.id}
                        className="py-4 px-4 sm:px-5 border-r border-[#E5E5E2] last:border-r-0 text-[14px] leading-[1.55] text-[#2A2D33]"
                      >
                        <ul className="space-y-1.5 list-disc pl-4">
                          {product.features.map((item) => (
                            <li key={item.en}>{item[language]}</li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>

                  <tr className="border-b border-[#E5E5E2] align-top">
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-[#F7F7F5] border-r border-[#E5E5E2] py-4 pr-4 pl-3 text-[13.5px] font-semibold text-[#17191D]"
                    >
                      {UI_STRINGS.compare.advantagesRow[language]}
                    </th>
                    {selectedProducts.map((product) => (
                      <td
                        key={product.id}
                        className="py-4 px-4 sm:px-5 border-r border-[#E5E5E2] last:border-r-0 text-[14px] leading-[1.55] text-[#2A2D33]"
                      >
                        <ul className="space-y-1.5 list-disc pl-4">
                          {product.advantages.map((item) => (
                            <li key={item.en}>{item[language]}</li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>

                  <tr className="border-b border-[#E5E5E2] align-top">
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-[#F7F7F5] border-r border-[#E5E5E2] py-4 pr-4 pl-3 text-[13.5px] font-semibold text-[#5C6066]"
                    >
                      {UI_STRINGS.compare.limitationsRow[language]}
                    </th>
                    {selectedProducts.map((product) => (
                      <td
                        key={product.id}
                        className="py-4 px-4 sm:px-5 border-r border-[#E5E5E2] last:border-r-0 text-[14px] leading-[1.55] text-[#4B4F56]"
                      >
                        <ul className="space-y-1.5 list-disc pl-4">
                          {product.limitations.map((item) => (
                            <li key={item.en}>{item[language]}</li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>

                  <tr className="align-top">
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-[#F7F7F5] border-r border-[#E5E5E2] py-4 pr-4 pl-3 text-[13.5px] font-semibold text-[#17191D]"
                    >
                      {UI_STRINGS.compare.targetUserRow[language]}
                    </th>
                    {selectedProducts.map((product) => (
                      <td
                        key={product.id}
                        className="py-4 px-4 sm:px-5 border-r border-[#E5E5E2] last:border-r-0 text-[14px] leading-[1.58] text-[#17191D]"
                      >
                        {product.targetUser[language]}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Phần Tóm tắt biên tập (Editorial Summary): nội dung dùng Inter, tiêu đề chính dùng Manrope */}
            <section
              aria-label={UI_STRINGS.compare.insightsHeading[language]}
              className="border-t border-[#17191D] pt-10 space-y-10"
            >
              <div className="max-w-3xl space-y-2">
                <h3 className="font-display text-[22px] font-bold tracking-[-0.024em] text-[#17191D]">
                  {UI_STRINGS.compare.insightsHeading[language]}
                </h3>
                <p className="text-[15px] leading-[1.6] text-[#5C6066]">
                  {UI_STRINGS.compare.insightsSub[language]}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Các khác biệt chính */}
                <div className="lg:col-span-5 space-y-4 border-t border-[#E5E5E2] pt-5">
                  <h4 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#17191D]">
                    {UI_STRINGS.compare.keyDifferencesTitle[language]}
                  </h4>
                  {differingSummaryItems.length === 0 ? (
                    <p className="text-[14.5px] leading-[1.58] text-[#5C6066]">
                      {UI_STRINGS.compare.keyDifferencesEmpty[language]}
                    </p>
                  ) : (
                    <ol className="space-y-4 divide-y divide-[#E5E5E2]">
                      {differingSummaryItems.map((diff, idx) => (
                        <li key={diff.key} className={idx === 0 ? '' : 'pt-4'}>
                          <div className="flex items-baseline gap-2.5 mb-1.5">
                            <span className="font-mono text-[11px] text-[#5C6066] tabular-nums">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="text-[14.5px] font-semibold text-[#17191D]">
                              {diff.label}
                            </span>
                          </div>
                          <ul className="pl-6 space-y-1 text-[13.5px] leading-[1.55] text-[#4B4F56]">
                            {diff.entries.map((entry) => (
                              <li key={entry.productName}>
                                <span className="font-semibold text-[#17191D]">
                                  {entry.productName}:
                                </span>{' '}
                                <span className={entry.value === null ? 'italic font-mono text-[12px] text-[#5C6066]' : ''}>
                                  {entry.value ?? UI_STRINGS.compare.notSpecified[language]}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </li>
                      ))}
                    </ol>
                  )}
                </div>

                {/* Điểm mạnh & Nhóm người dùng phù hợp */}
                <div className="lg:col-span-7 space-y-8">
                  <div className="border-t border-[#E5E5E2] pt-5 space-y-4">
                    <h4 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#17191D]">
                      {UI_STRINGS.compare.strengthsByProductTitle[language]}
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {selectedProducts.map((product) => (
                        <div key={product.id} className="space-y-1.5">
                          <div className="text-[15px] font-semibold text-[#17191D]">
                            {product.name[language]}
                          </div>
                          <p className="text-[14px] leading-[1.58] text-[#2A2D33]">
                            {product.editorialFocus[language]}
                          </p>
                          <p className="text-[13.5px] leading-[1.55] text-[#5C6066]">
                            {product.advantages[0]?.[language]}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-[#E5E5E2] pt-5 space-y-4">
                    <h4 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#17191D]">
                      {UI_STRINGS.compare.audienceByProductTitle[language]}
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {selectedProducts.map((product) => (
                        <div key={product.id} className="space-y-1">
                          <div className="text-[14.5px] font-semibold text-[#17191D]">
                            {product.name[language]}
                          </div>
                          <p className="text-[14px] leading-[1.58] text-[#4B4F56]">
                            {product.targetUser[language]}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#E5E5E2] pt-5 text-[13px] leading-[1.58] text-[#5C6066] max-w-[78ch]">
                {UI_STRINGS.compare.noWinnerNote[language]}
              </div>
            </section>

            {/* Khu vực Nguồn tham khảo & xác minh dữ liệu chính thức */}
            <section
              aria-label={UI_STRINGS.compare.sourcesHeading[language]}
              className="border-t border-[#17191D] pt-10 space-y-6"
            >
              <div className="max-w-3xl space-y-2">
                <h3 className="font-display text-[20px] font-bold tracking-[-0.022em] text-[#17191D]">
                  {UI_STRINGS.compare.sourcesHeading[language]}
                </h3>
                <p className="text-[14.5px] leading-[1.6] text-[#5C6066]">
                  {UI_STRINGS.compare.sourcesSub[language]}
                </p>
              </div>

              <div
                className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${
                  selectedProducts.length === 4
                    ? 'xl:grid-cols-4'
                    : selectedProducts.length === 2
                      ? 'lg:grid-cols-2'
                      : 'lg:grid-cols-3'
                }`}
              >
                {selectedProducts.map((product) => {
                  const sources = product.verification?.sources ?? [];
                  return (
                    <article
                      key={product.id}
                      className="border-t border-[#BFC3C8] pt-4 flex flex-col gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                          <span className={getStatusClasses(product.dataStatus)}>
                            {getStatusLabel(product.dataStatus, language)}
                          </span>
                          {product.modelCode && (
                            <span className="text-[#5C6066] truncate">
                              {product.modelCode}
                            </span>
                          )}
                        </div>
                        <h4 className="text-[15px] font-semibold text-[#17191D]">
                          {product.name[language]}
                        </h4>
                      </div>

                      {product.verification?.skuStatusNote && (
                        <p className="text-[12.5px] leading-[1.52] text-[#6A4E23]">
                          {product.verification.skuStatusNote[language]}
                        </p>
                      )}

                      {product.verification?.verificationNote && (
                        <p className="text-[13px] leading-[1.55] text-[#4B4F56]">
                          {product.verification.verificationNote[language]}
                        </p>
                      )}

                      {sources.length > 0 ? (
                        <ul className="space-y-3 pt-1">
                          {sources.map((src) => (
                            <li
                              key={`${product.id}-${src.url}`}
                              className="border-t border-[#E5E5E2] pt-2.5 space-y-1 text-[12.5px]"
                            >
                              <div className="font-semibold text-[#17191D]">
                                {src.sourceName}
                              </div>
                              <div className="font-mono text-[11px] text-[#5C6066]">
                                {UI_STRINGS.compare.sourcesFieldLabel[language]}: {src.field}
                              </div>
                              <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-[11px] font-mono">
                                <span className="text-[#5C6066] tabular-nums">
                                  {UI_STRINGS.compare.sourcesCheckedLabel[language]}: {src.verifiedAt}
                                </span>
                                <a
                                  href={src.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-[#17191D] underline underline-offset-4 decoration-[#BFC3C8] hover:decoration-[#17191D] transition-colors"
                                >
                                  <span>{UI_STRINGS.compare.openSource[language]}</span>
                                  <ExternalLink className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
                                </a>
                              </div>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-[12.5px] font-mono italic text-[#777B80]">
                          {UI_STRINGS.compare.sourcesEmpty[language]}
                        </p>
                      )}

                      <div className="border-t border-[#E5E5E2] pt-2.5 space-y-1 text-[11.5px]">
                        <div className="font-mono uppercase tracking-[0.04em] text-[#5C6066]">
                          {UI_STRINGS.compare.imageSourceLabel[language]}
                        </div>
                        {product.imageSource ? (
                          <div className="space-y-0.5 text-[#4B4F56]">
                            <a
                              href={product.imageSource.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-medium text-[#17191D] underline underline-offset-4 decoration-[#BFC3C8] hover:decoration-[#17191D]"
                            >
                              <span>{product.imageSource.sourceName}</span>
                              <ExternalLink className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
                            </a>
                            <p className="text-[11.5px] leading-[1.45] text-[#5C6066]">
                              {product.imageSource.licenseNote[language]}
                            </p>
                          </div>
                        ) : (
                          <p className="font-mono text-[11px] italic text-[#777B80]">
                            {UI_STRINGS.compare.imageSourcePending[language]}
                          </p>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          </div>
        )}
      </section>

      {/* Sticky Bottom Comparison Tray */}
      {selectedProducts.length > 0 && (
        <div
          role="region"
          aria-label={UI_STRINGS.compare.trayLabel[language]}
          className="fixed bottom-0 left-0 right-0 z-30 bg-[#17191D] text-[#F7F7F5] border-t border-[#2B2E34]"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5 min-w-0">
              <span className="text-[12px] font-mono text-[#C8CACF] tabular-nums shrink-0">
                {UI_STRINGS.compare.selectedCount[language](
                  selectedProducts.length,
                  MAX_COMPARE_PRODUCTS
                )}
              </span>
              <span aria-hidden="true" className="hidden sm:inline text-[#3E424A]">
                |
              </span>
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                {selectedProducts.map((product) => (
                  <span
                    key={product.id}
                    className="inline-flex items-center gap-1.5 bg-[#2B2E34] border border-[#3E424A] px-2.5 py-1 text-[12px] text-[#F7F7F5] max-w-[190px]"
                  >
                    <span className="truncate">{product.name[language]}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveProduct(product.id)}
                      aria-label={`${UI_STRINGS.compare.removeLabel[language]} ${product.name[language]}`}
                      className="text-[#C8CACF] hover:text-white shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#F7F7F5]"
                    >
                      <X className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={handleClearComparison}
                className="text-[12.5px] font-mono text-[#C8CACF] hover:text-white cursor-pointer py-1"
              >
                {UI_STRINGS.compare.clearComparison[language]}
              </button>
              <button
                type="button"
                onClick={scrollToTable}
                className="inline-flex items-center gap-1.5 bg-[#F7F7F5] text-[#17191D] px-4 py-1.5 text-[12.5px] font-semibold hover:bg-[#E5E5E2] transition-colors cursor-pointer"
              >
                <span>{UI_STRINGS.compare.jumpToTable[language]}</span>
                <ArrowDown className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function FragmentGroup({
  title,
  colSpan,
  children,
}: {
  title: string;
  colSpan: number;
  children: ReactNode;
}) {
  return (
    <>
      <tr className="bg-[#EFEFEC]/60 border-b border-[#E5E5E2]">
        <th
          scope="colgroup"
          colSpan={colSpan}
          className="sticky left-0 py-2.5 px-3 text-[12px] font-bold uppercase tracking-[0.06em] text-[#17191D]"
        >
          {title}
        </th>
      </tr>
      {children}
    </>
  );
}
