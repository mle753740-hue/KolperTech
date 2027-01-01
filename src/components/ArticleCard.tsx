import type { Article, Language } from '../data/types';
import { UI_STRINGS } from '../data/uiStrings';
import { estimateReadingTime } from '../lib/editorialUtils';
import { EvaluationBasisNote } from './ArticleCredibility';
import { EditorialMedia } from './EditorialMedia';

interface ArticleCardProps {
  article: Article;
  language: Language;
  onSelect: (article: Article) => void;
  variant?: 'default' | 'compact';
}

export function ArticleCard({
  article,
  language,
  onSelect,
  variant = 'default',
}: ArticleCardProps) {
  const categoryLabel = UI_STRINGS.articleTopics[article.category][language];
  const resolvedBasis = article.evaluationBasis ?? (article.isTemplate ? 'template' : undefined);
  const readingMinutes = estimateReadingTime(article, language);

  if (variant === 'compact') {
    return (
      <article className="group border-b border-[#E5E5E2] py-6 first:pt-0">
        <button
          type="button"
          onClick={() => onSelect(article)}
          className="w-full text-left flex flex-col sm:flex-row sm:items-start justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17191D]"
        >
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[#5C6066] font-mono tabular-nums">
              <span>{categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{article.publishedDate[language]}</span>
              <span aria-hidden="true">·</span>
              <span>
                ~{readingMinutes} {UI_STRINGS.common.minRead[language]}
              </span>
              {resolvedBasis && (
                <>
                  <span aria-hidden="true">·</span>
                  <EvaluationBasisNote basis={resolvedBasis} language={language} compact />
                </>
              )}
            </div>
            <h3 className="text-[18.5px] font-bold tracking-[-0.018em] text-[#17191D] group-hover:underline underline-offset-4 decoration-[#A6A6A0] transition-colors">
              {article.title[language]}
            </h3>
            <p className="text-[14px] leading-[1.58] text-[#5C6066]">
              {article.summary[language]}
            </p>
          </div>
          <span className="text-[13px] font-semibold text-[#17191D] whitespace-nowrap shrink-0 sm:pt-6 group-hover:translate-x-0.5 transition-transform duration-150">
            {UI_STRINGS.common.readArticle[language]} →
          </span>
        </button>
      </article>
    );
  }

  return (
    <article className="group flex flex-col h-full">
      <button
        type="button"
        onClick={() => onSelect(article)}
        className="text-left flex flex-col h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17191D]"
      >
        <div className="overflow-hidden mb-5">
          <EditorialMedia
            image={article.image}
            diagramType={article.diagramType}
            alt={article.imageAlt[language]}
            aspectClass="aspect-[4/3]"
            className="group-hover:[&_img]:scale-[1.02]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] font-mono text-[#5C6066] tabular-nums mb-2.5">
          <span>{categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{article.publishedDate[language]}</span>
          <span aria-hidden="true">·</span>
          <span>
            ~{readingMinutes} {UI_STRINGS.common.minRead[language]}
          </span>
        </div>

        <h3 className="text-[19.5px] leading-[1.28] font-bold tracking-[-0.018em] text-[#17191D] group-hover:underline underline-offset-4 decoration-[#A6A6A0] mb-2.5">
          {article.title[language]}
        </h3>

        <p className="text-[14.5px] leading-[1.58] text-[#5C6066] mb-4 flex-1">
          {article.summary[language]}
        </p>

        <div className="pt-3 border-t border-[#E5E5E2] flex items-center justify-between gap-4 text-[13px]">
          <span className="font-semibold text-[#17191D]">
            {UI_STRINGS.common.readArticle[language]} →
          </span>
          {resolvedBasis && (
            <EvaluationBasisNote basis={resolvedBasis} language={language} compact />
          )}
        </div>
      </button>
    </article>
  );
}
