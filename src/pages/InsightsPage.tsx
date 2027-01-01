import { Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ArticleCard } from '../components/ArticleCard';
import type { Article, Language } from '../data/types';
import { UI_STRINGS } from '../data/uiStrings';

interface InsightsPageProps {
  articles: Article[];
  language: Language;
  onSelectArticle: (article: Article) => void;
}

export function InsightsPage({
  articles,
  language,
  onSelectArticle,
}: InsightsPageProps) {
  const [query, setQuery] = useState('');
  const [kindFilter, setKindFilter] = useState<'all' | 'insight' | 'guide'>('all');

  const educationalArticles = useMemo(
    () => articles.filter((a) => a.kind === 'insight' || a.kind === 'guide'),
    [articles]
  );

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return educationalArticles.filter((article) => {
      if (kindFilter !== 'all' && article.kind !== kindFilter) return false;
      if (!normalized) return true;
      const haystack = [
        article.title.en,
        article.title.vi,
        article.summary.en,
        article.summary.vi,
        ...article.tags,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [educationalArticles, kindFilter, query]);

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
      <header className="max-w-3xl pb-10 border-b border-[#E5E5E2]">
        <div className="text-[12px] font-mono text-[#5C6066] mb-3">
          {UI_STRINGS.insights.eyebrow[language]}
        </div>
        <h1 className="font-display text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.12] font-extrabold tracking-[-0.03em] text-[#17191D]">
          {UI_STRINGS.insights.title[language]}
        </h1>
        <p className="mt-4 text-[16px] leading-[1.6] text-[#5C6066] max-w-[65ch]">
          {UI_STRINGS.insights.description[language]}
        </p>
      </header>

      {/* Toolbar */}
      <div className="py-6 border-b border-[#E5E5E2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label={UI_STRINGS.insights.eyebrow[language]}
          className="inline-flex items-center gap-1 bg-[#EFEFEC] p-1 self-start"
        >
          {(
            [
              { id: 'all', label: UI_STRINGS.insights.allTopics[language] },
              { id: 'insight', label: UI_STRINGS.kinds.insight[language] },
              { id: 'guide', label: UI_STRINGS.kinds.guide[language] },
            ] as const
          ).map((tab) => {
            const active = kindFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setKindFilter(tab.id)}
                className={`px-3 py-1.5 text-[13px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                  active
                    ? 'bg-[#17191D] text-[#F7F7F5]'
                    : 'text-[#4B4F56] hover:text-[#17191D]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            className="w-4 h-4 text-[#777B80] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            strokeWidth={1.6}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={UI_STRINGS.common.searchPlaceholder[language]}
            aria-label={UI_STRINGS.common.searchPlaceholder[language]}
            className="w-full h-10 pl-9 pr-8 bg-[#F7F7F5] border border-[#D4D4CE] text-[14px] text-[#17191D] placeholder:text-[#777B80] focus:outline-none focus:border-[#17191D] transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5C6066] hover:text-[#17191D] cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={1.6} />
            </button>
          )}
        </div>
      </div>

      <div className="py-5 text-[12px] font-mono text-[#5C6066] tabular-nums">
        {UI_STRINGS.common.resultsCount[language](filtered.length)}
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14 pb-10">
          {filtered.map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
              language={language}
              onSelect={onSelectArticle}
            />
          ))}
        </div>
      ) : (
        <div className="py-20 border-t border-[#E5E5E2] text-center">
          <h2 className="font-display text-[20px] font-bold text-[#17191D]">
            {UI_STRINGS.common.noResultsTitle[language]}
          </h2>
          <p className="mt-2 text-[14.5px] text-[#5C6066]">
            {UI_STRINGS.common.noResultsBody[language]}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setKindFilter('all');
            }}
            className="mt-6 px-5 py-2.5 text-[13px] font-semibold bg-[#17191D] text-[#F7F7F5] hover:bg-[#2A2D33] transition-colors cursor-pointer"
          >
            {UI_STRINGS.common.clearFilters[language]}
          </button>
        </div>
      )}
    </div>
  );
}
