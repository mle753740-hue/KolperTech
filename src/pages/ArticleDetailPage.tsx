import { ArrowLeft } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ArticleCard } from '../components/ArticleCard';
import { EditorialMedia } from '../components/EditorialMedia';
import { EvidenceNote } from '../components/EvidenceNote';
import {
  ConnectivityTable,
  KeyboardLayoutExplorer,
  KeycapMaterialTable,
  SwitchComparisonModule,
} from '../components/KeyboardModules';
import type { Article, EvidenceType, Language, PageRoute } from '../data/types';
import { UI_STRINGS } from '../data/uiStrings';

interface ArticleDetailPageProps {
  article: Article;
  relatedArticles: Article[];
  language: Language;
  onBack: (route: PageRoute) => void;
  onSelectArticle: (article: Article) => void;
}

const EVIDENCE_ORDER: EvidenceType[] = ['verified', 'research', 'tested', 'analysis'];

export function ArticleDetailPage({
  article,
  relatedArticles,
  language,
  onBack,
  onSelectArticle,
}: ArticleDetailPageProps) {
  const [readProgress, setReadProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      const progress = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      setReadProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [article.id]);

  const backRoute: PageRoute = article.kind === 'review' ? 'reviews' : 'insights';
  const backLabel =
    article.kind === 'review'
      ? UI_STRINGS.common.backToReviews[language]
      : UI_STRINGS.common.backToInsights[language];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(`section-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <article className="relative">
      {/* Subtle reading progress hairline */}
      <div
        aria-hidden="true"
        className="fixed top-16 left-0 right-0 h-[2px] z-30 bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-[#17191D] transition-[width] duration-100 ease-out"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      {/* Article Header */}
      <header className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 pb-10">
        <button
          type="button"
          onClick={() => onBack(backRoute)}
          className="inline-flex items-center gap-2 text-[13px] font-medium text-[#5C6066] hover:text-[#17191D] transition-colors cursor-pointer mb-8"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.6} />
          <span>{backLabel}</span>
        </button>

        <div className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] font-mono text-[#5C6066] tabular-nums mb-4">
            <span>{UI_STRINGS.kinds[article.kind][language]}</span>
            <span aria-hidden="true">·</span>
            <span>{UI_STRINGS.categories[article.category][language]}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedDate[language]}</span>
            <span aria-hidden="true">·</span>
            <span>
              {article.readingTimeMinutes} {UI_STRINGS.common.minRead[language]}
            </span>
          </div>

          <h1 className="text-[clamp(2rem,3.8vw,3.2rem)] leading-[1.12] font-semibold tracking-[-0.03em] text-[#17191D]">
            {article.title[language]}
          </h1>

          <p className="mt-5 text-[18px] leading-[1.6] text-[#5C6066] max-w-[65ch]">
            {article.subtitle[language]}
          </p>

          <div className="mt-6 pt-5 border-t border-[#E5E5E2] flex flex-wrap items-center justify-between gap-4 text-[13px]">
            <span className="text-[#17191D] font-medium">{article.author}</span>
            {article.statusNote && (
              <span className="font-mono text-[12px] text-[#5C6066]">
                {article.statusNote[language]}
              </span>
            )}
          </div>
        </div>

        {/* Lead media */}
        <figure className="mt-10">
          <EditorialMedia
            image={article.image}
            diagramType={article.diagramType}
            alt={article.imageAlt[language]}
            aspectClass="aspect-[16/9]"
            priority
          />
          {article.imageCaption && (
            <figcaption className="mt-3 text-[12.5px] text-[#5C6066] max-w-3xl leading-[1.55]">
              {article.imageCaption[language]}
            </figcaption>
          )}
        </figure>
      </header>

      {/* Main Long-Form Asymmetric Grid */}
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start pt-6 border-t border-[#E5E5E2]">
          {/* Sticky Aside: TOC & Evidence Standard */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-8 order-2 lg:order-1">
            <div>
              <h2 className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#5C6066] pb-3 border-b border-[#E5E5E2]">
                {UI_STRINGS.common.contentsTitle[language]}
              </h2>
              <nav aria-label={UI_STRINGS.common.contentsTitle[language]} className="mt-3 space-y-2">
                {article.sections.map((section) => (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => scrollToSection(section.id)}
                    className="w-full text-left flex items-baseline gap-2.5 text-[13px] leading-[1.45] text-[#5C6066] hover:text-[#17191D] transition-colors cursor-pointer py-0.5"
                  >
                    <span className="font-mono text-[11px] tabular-nums shrink-0 text-[#777B80]">
                      {section.index}
                    </span>
                    <span>{section.title[language]}</span>
                  </button>
                ))}
              </nav>
            </div>

            <div className="pt-5 border-t border-[#E5E5E2]">
              <h2 className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#5C6066] mb-3">
                {UI_STRINGS.common.evidenceLegendTitle[language]}
              </h2>
              <ul className="space-y-2.5 text-[12px] leading-[1.5]">
                {EVIDENCE_ORDER.map((type) => (
                  <li key={type} className="space-y-0.5">
                    <div className="font-mono text-[11px] text-[#17191D]">
                      {UI_STRINGS.evidence[type].label[language]}
                    </div>
                    <p className="text-[#5C6066]">{UI_STRINGS.evidence[type].desc[language]}</p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Main Essay Column */}
          <div className="lg:col-span-9 order-1 lg:order-2">
            <div className="max-w-[760px] space-y-14">
              {article.sections.map((section) => (
                <section
                  key={section.id}
                  id={`section-${section.id}`}
                  className="scroll-mt-24 space-y-5"
                >
                  <div className="border-b border-[#E5E5E2] pb-3 flex items-baseline gap-3">
                    <span className="font-mono text-[12px] text-[#777B80] tabular-nums shrink-0">
                      {section.index}
                    </span>
                    <h2 className="text-[24px] leading-[1.25] font-semibold tracking-[-0.02em] text-[#17191D]">
                      {section.title[language]}
                    </h2>
                  </div>

                  <div className="editorial-prose text-[16px] space-y-4">
                    {section.paragraphs.map((para, idx) => (
                      <div key={idx} className="space-y-1">
                        <p>{para.text[language]}</p>
                        {para.evidence && (
                          <div className="pt-0.5">
                            <EvidenceNote type={para.evidence} language={language} full />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {section.subheadings?.map((sub, subIdx) => (
                    <div key={subIdx} className="pt-3 space-y-3">
                      <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-[#17191D]">
                        {sub.title[language]}
                      </h3>
                      <div className="editorial-prose text-[15.5px] space-y-3">
                        {sub.paragraphs.map((p, pIdx) => (
                          <div key={pIdx} className="space-y-1">
                            <p>{p.text[language]}</p>
                            {p.evidence && (
                              <EvidenceNote type={p.evidence} language={language} full />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}

                  {/* Interactive Technical Modules */}
                  {section.interactiveModule === 'keyboard-layouts' && (
                    <KeyboardLayoutExplorer language={language} />
                  )}
                  {section.interactiveModule === 'switch-types' && (
                    <SwitchComparisonModule language={language} />
                  )}
                  {section.interactiveModule === 'keycap-materials' && (
                    <KeycapMaterialTable language={language} />
                  )}
                  {section.interactiveModule === 'connectivity' && (
                    <ConnectivityTable language={language} />
                  )}

                  {/* Pull quote with top/bottom hairlines (no thick left bar) */}
                  {section.pullQuote && (
                    <blockquote className="my-8 py-7 border-y border-[#17191D]/20 text-[20px] sm:text-[22px] leading-[1.45] font-medium tracking-[-0.015em] text-[#17191D]">
                      {section.pullQuote[language]}
                    </blockquote>
                  )}

                  {/* Specification Register Table */}
                  {section.specs && (
                    <div className="overflow-x-auto pt-2 border-t border-[#17191D]">
                      <table className="w-full text-left border-collapse text-[13.5px] min-w-[520px]">
                        <thead>
                          <tr className="border-b border-[#E5E5E2] text-[11px] font-mono uppercase tracking-[0.06em] text-[#5C6066]">
                            <th className="py-3 pr-4 font-medium">
                              {UI_STRINGS.common.specColumn[language]}
                            </th>
                            <th className="py-3 px-4 font-medium">
                              {UI_STRINGS.common.valueColumn[language]}
                            </th>
                            <th className="py-3 pl-4 font-medium">
                              {UI_STRINGS.common.basisColumn[language]}
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {section.specs.map((row) => (
                            <tr key={row.label.en} className="border-b border-[#E5E5E2] align-top">
                              <td className="py-3.5 pr-4 font-medium text-[#17191D] whitespace-nowrap">
                                {row.label[language]}
                              </td>
                              <td className="py-3.5 px-4 text-[#4B4F56] font-mono text-[12.5px] leading-[1.55]">
                                {row.value[language]}
                              </td>
                              <td className="py-3.5 pl-4 whitespace-nowrap">
                                <EvidenceNote type={row.evidence} language={language} />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Advantages & Limitations Balanced Grid */}
                  {section.comparison && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
                      <div className="border-t border-[#17191D] pt-4">
                        <h3 className="text-[13px] font-mono uppercase tracking-[0.06em] text-[#17191D] mb-4">
                          {UI_STRINGS.common.advantagesTitle[language]}
                        </h3>
                        <ul className="space-y-4 text-[14.5px] leading-[1.62] text-[#2A2D33]">
                          {section.comparison.advantages.map((item, idx) => (
                            <li key={idx} className="border-b border-[#E5E5E2] pb-3 last:border-b-0">
                              <p>{item.text[language]}</p>
                              {item.evidence && (
                                <div className="mt-1">
                                  <EvidenceNote type={item.evidence} language={language} />
                                </div>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="border-t border-[#A6A6A0] pt-4">
                        <h3 className="text-[13px] font-mono uppercase tracking-[0.06em] text-[#5C6066] mb-4">
                          {UI_STRINGS.common.limitationsTitle[language]}
                        </h3>
                        <ul className="space-y-4 text-[14.5px] leading-[1.62] text-[#4B4F56]">
                          {section.comparison.limitations.map((item, idx) => (
                            <li key={idx} className="border-b border-[#E5E5E2] pb-3 last:border-b-0">
                              <p>{item.text[language]}</p>
                              {item.evidence && (
                                <div className="mt-1">
                                  <EvidenceNote type={item.evidence} language={language} />
                                </div>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* References */}
                  {section.references && (
                    <ol className="space-y-4 pt-2 border-t border-[#E5E5E2]">
                      {section.references.map((ref, idx) => (
                        <li
                          key={ref.id}
                          className="flex items-start gap-4 border-b border-[#E5E5E2] pb-4 text-[14px]"
                        >
                          <span className="font-mono text-[12px] text-[#777B80] tabular-nums pt-0.5 shrink-0">
                            [{idx + 1}]
                          </span>
                          <div className="space-y-1">
                            <div className="font-medium text-[#17191D]">{ref.title[language]}</div>
                            <div className="font-mono text-[12px] text-[#5C6066]">{ref.source}</div>
                            <p className="text-[13px] text-[#5C6066] leading-[1.55]">
                              {ref.note[language]}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  )}
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Continue Reading */}
      {relatedArticles.length > 0 && (
        <section className="border-t border-[#E5E5E2] bg-[#EFEFEC]/40">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16">
            <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#17191D] mb-8">
              {UI_STRINGS.common.relatedTitle[language]}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-10">
              {relatedArticles.slice(0, 3).map((item) => (
                <ArticleCard
                  key={item.id}
                  article={item}
                  language={language}
                  onSelect={onSelectArticle}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
