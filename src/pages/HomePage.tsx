import { ArrowRight } from 'lucide-react';
import { ArticleCard } from '../components/ArticleCard';
import { EditorialMedia } from '../components/EditorialMedia';
import type { Article, EvidenceType, Language, PageRoute } from '../data/types';
import { UI_STRINGS } from '../data/uiStrings';
import { estimateReadingTime } from '../lib/editorialUtils';

interface HomePageProps {
  articles: Article[];
  language: Language;
  onSelectArticle: (article: Article) => void;
  onNavigate: (page: PageRoute) => void;
}

const EVIDENCE_ORDER: EvidenceType[] = ['verified', 'research', 'tested', 'analysis'];

export function HomePage({
  articles,
  language,
  onSelectArticle,
  onNavigate,
}: HomePageProps) {
  const featured = articles.find((a) => a.featured) ?? articles[0];
  const latestReviews = articles
    .filter((a) => a.kind === 'review' && a.id !== featured.id)
    .slice(0, 3);
  const insights = articles.filter((a) => a.kind === 'insight').slice(0, 3);
  const guides = articles.filter((a) => a.kind === 'guide').slice(0, 2);

  return (
    <div>
      {/* 1. Featured Hero Editorial Lead */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 pb-16 lg:pt-14 lg:pb-24">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#E5E5E2]">
          <p className="text-[14px] font-medium text-[#17191D]">
            {UI_STRINGS.tagline[language]}
          </p>
          <p className="text-[12px] font-mono text-[#5C6066] tracking-[0.04em]">
            {language === 'en' ? 'Issue 01 · Mechanical Keyboards' : 'Số 01 · Bàn phím cơ'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-1">
            <div>
              <div className="text-[12px] font-mono text-[#5C6066] tracking-[0.02em] mb-4">
                {UI_STRINGS.home.featuredEyebrow[language]}
              </div>
              <h1 className="text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] font-semibold tracking-[-0.03em] text-[#17191D]">
                {featured.title[language]}
              </h1>
              <p className="mt-5 text-[16px] leading-[1.68] text-[#5C6066] max-w-[46ch]">
                {featured.subtitle[language]}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E5E5E2] space-y-5">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] font-mono text-[#5C6066] tabular-nums">
                <span>{UI_STRINGS.categories[featured.category][language]}</span>
                <span aria-hidden="true">·</span>
                <span>{featured.publishedDate[language]}</span>
                <span aria-hidden="true">·</span>
                <span>
                  ~{estimateReadingTime(featured, language)} {UI_STRINGS.common.minRead[language]}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => onSelectArticle(featured)}
                  className="inline-flex items-center gap-2.5 bg-[#17191D] text-[#F7F7F5] px-6 py-3 text-[14px] font-medium hover:bg-[#2A2D33] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17191D]"
                >
                  <span>{UI_STRINGS.common.readGuide[language]}</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('reviews')}
                  className="editorial-link text-[14px] font-medium text-[#17191D] py-1 cursor-pointer whitespace-nowrap shrink-0"
                >
                  {UI_STRINGS.common.viewAllReviews[language]}
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <button
              type="button"
              onClick={() => onSelectArticle(featured)}
              className="block w-full h-full text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17191D]"
              aria-label={featured.title[language]}
            >
              <EditorialMedia
                image={featured.image}
                alt={featured.imageAlt[language]}
                aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full"
                className="lg:min-h-[420px] group-hover:[&_img]:scale-[1.015]"
                priority
              />
            </button>
          </div>
        </div>
      </section>

      {/* 2. Editorial Introduction & Evidence Standard */}
      <section className="border-y border-[#E5E5E2] bg-[#EFEFEC]/55">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.22] font-semibold tracking-[-0.02em] text-[#17191D]">
                {UI_STRINGS.home.manifestoTitle[language]}
              </h2>
              <p className="text-[15.5px] leading-[1.72] text-[#5C6066] max-w-[62ch]">
                {UI_STRINGS.home.manifestoBody[language]}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="editorial-link text-[14px] font-medium text-[#17191D] cursor-pointer"
                >
                  {UI_STRINGS.home.guidesCta[language]} →
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-1">
              {EVIDENCE_ORDER.map((type, idx) => (
                <div key={type} className="border-t border-[#D4D4CE] pt-4">
                  <div className="text-[11px] font-mono text-[#5C6066] tabular-nums mb-1.5">
                    0{idx + 1}. {UI_STRINGS.evidence[type].label[language]}
                  </div>
                  <p className="text-[13.5px] leading-[1.6] text-[#2A2D33]">
                    {UI_STRINGS.evidence[type].desc[language]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Latest Reviews Grid */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E5E5E2] mb-10">
          <div>
            <h2 className="text-[28px] font-semibold tracking-[-0.025em] text-[#17191D]">
              {UI_STRINGS.home.latestReviewsTitle[language]}
            </h2>
            <p className="mt-2 text-[15px] text-[#5C6066] max-w-xl">
              {UI_STRINGS.home.latestReviewsSub[language]}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('reviews')}
            className="editorial-link text-[14px] font-medium text-[#17191D] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {UI_STRINGS.common.viewAllReviews[language]} →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
          {latestReviews.map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
              language={language}
              onSelect={onSelectArticle}
            />
          ))}
        </div>
      </section>

      {/* 4. Buying Guides Dark Editorial Band */}
      <section className="bg-[#17191D] text-[#F7F7F5]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#2B2E34] mb-10">
            <div>
              <h2 className="text-[28px] font-semibold tracking-[-0.025em] text-[#F7F7F5]">
                {UI_STRINGS.home.guidesTitle[language]}
              </h2>
              <p className="mt-2 text-[15px] text-[#B8BBC2] max-w-xl">
                {UI_STRINGS.home.guidesSub[language]}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
            {guides.map((guide, index) => (
              <article
                key={guide.id}
                className="group border-t border-[#2B2E34] pt-7 flex flex-col justify-between"
              >
                <button
                  type="button"
                  onClick={() => onSelectArticle(guide)}
                  className="text-left flex flex-col h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F7F7F5]"
                >
                  <div className="flex items-center gap-2 text-[12px] font-mono text-[#A6A6A0] tabular-nums mb-4">
                    <span>0{index + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span>{UI_STRINGS.categories[guide.category][language]}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      ~{estimateReadingTime(guide, language)} {UI_STRINGS.common.minRead[language]}
                    </span>
                  </div>
                  <h3 className="text-[22px] sm:text-[24px] leading-[1.25] font-semibold tracking-[-0.015em] text-[#F7F7F5] group-hover:underline underline-offset-4 decoration-[#777B80] mb-3">
                    {guide.title[language]}
                  </h3>
                  <p className="text-[15px] leading-[1.68] text-[#B8BBC2] mb-6 flex-1">
                    {guide.summary[language]}
                  </p>
                  <span className="inline-flex items-center gap-2 text-[14px] font-medium text-[#F7F7F5]">
                    <span>{UI_STRINGS.common.readGuide[language]}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" strokeWidth={1.75} />
                  </span>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Technology Insights List */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-4 space-y-4">
            <h2 className="text-[28px] font-semibold tracking-[-0.025em] text-[#17191D]">
              {UI_STRINGS.home.insightsTitle[language]}
            </h2>
            <p className="text-[15px] leading-[1.68] text-[#5C6066]">
              {UI_STRINGS.home.insightsSub[language]}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('insights')}
                className="editorial-link text-[14px] font-medium text-[#17191D] cursor-pointer"
              >
                {UI_STRINGS.common.viewAllInsights[language]} →
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 border-t border-[#E5E5E2] pt-6">
            {insights.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                language={language}
                onSelect={onSelectArticle}
                variant="compact"
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
