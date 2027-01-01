import { ArrowLeft, ArrowRight, ArrowUp, ChevronDown } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ArticleCard } from '../components/ArticleCard';
import {
  ArticleDates,
  AuthorByline,
  EvaluationBasisNote,
  ReferenceList,
} from '../components/ArticleCredibility';
import { EditorialMedia } from '../components/EditorialMedia';
import { EvidenceNote } from '../components/EvidenceNote';
import {
  ConnectivityTable,
  KeyboardLayoutExplorer,
  KeycapMaterialTable,
  SwitchComparisonModule,
} from '../components/KeyboardModules';
import type { Article, EvidenceType, Language } from '../data/types';
import { UI_STRINGS } from '../data/uiStrings';
import { estimateReadingTime } from '../lib/editorialUtils';

interface ArticleDetailPageProps {
  article: Article;
  relatedArticles: Article[];
  prevArticle?: Article;
  nextArticle?: Article;
  backLabel: string;
  language: Language;
  onBack: () => void;
  onSelectArticle: (article: Article) => void;
  onOpenAbout?: () => void;
}

const EVIDENCE_ORDER: EvidenceType[] = ['verified', 'research', 'tested', 'analysis'];
const STICKY_HEADER_HEIGHT = 64;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function ArticleDetailPage({
  article,
  relatedArticles,
  prevArticle,
  nextArticle,
  backLabel,
  language,
  onBack,
  onSelectArticle,
  onOpenAbout,
}: ArticleDetailPageProps) {
  const [readProgress, setReadProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState<string>(
    article.sections[0]?.id ?? 'sources'
  );
  const readingRegionRef = useRef<HTMLDivElement>(null);
  const mobileTocRef = useRef<HTMLDetailsElement>(null);

  const resolvedBasis = article.evaluationBasis ?? (article.isTemplate ? 'template' : undefined);
  const hasSectionReferences = article.sections.some(
    (section) => section.references && section.references.length > 0
  );
  const articleLevelReferences = article.references ?? [];
  const readingMinutes = useMemo(
    () => estimateReadingTime(article, language),
    [article, language]
  );

  const tocItems = useMemo(() => {
    const items = article.sections.map((section) => ({
      id: section.id,
      index: section.index,
      title: section.title[language],
    }));
    if (!hasSectionReferences) {
      items.push({
        id: 'sources',
        index: String(article.sections.length + 1).padStart(2, '0'),
        title: UI_STRINGS.credibility.sourcesHeading[language],
      });
    }
    return items;
  }, [article.sections, hasSectionReferences, language]);

  // Reset active section and close mobile TOC when article changes
  useEffect(() => {
    setActiveSectionId(tocItems[0]?.id ?? '');
    if (mobileTocRef.current) {
      mobileTocRef.current.open = false;
    }
  }, [article.id, tocItems]);

  // Reading progress strictly scoped to the article reading region (ends at AuthorByline)
  useEffect(() => {
    const updateProgress = () => {
      const region = readingRegionRef.current;
      if (!region) {
        setReadProgress(0);
        return;
      }

      const rect = region.getBoundingClientRect();
      const regionStart = Math.max(0, window.scrollY + rect.top - STICKY_HEADER_HEIGHT);
      const regionEnd = window.scrollY + rect.bottom;
      const scrollableDistance = regionEnd - regionStart - window.innerHeight;

      if (scrollableDistance <= 0) {
        setReadProgress(rect.bottom <= window.innerHeight + 8 ? 100 : 0);
        return;
      }

      const raw = ((window.scrollY - regionStart) / scrollableDistance) * 100;
      setReadProgress(Math.min(100, Math.max(0, raw)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });

    let resizeObserver: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined' && readingRegionRef.current) {
      resizeObserver = new ResizeObserver(updateProgress);
      resizeObserver.observe(readingRegionRef.current);
    }

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
      resizeObserver?.disconnect();
    };
  }, [article.id, language]);

  // Scroll-spy for TOC using IntersectionObserver with top/bottom fallbacks
  useEffect(() => {
    if (tocItems.length === 0) return;

    const sectionElements = tocItems
      .map((item) => ({
        id: item.id,
        el: document.getElementById(`section-${item.id}`),
      }))
      .filter((entry): entry is { id: string; el: HTMLElement } => Boolean(entry.el));

    if (sectionElements.length === 0) return;

    const visibleIds = new Set<string>();

    const pickActiveSection = () => {
      const region = readingRegionRef.current;
      if (region) {
        const regionRect = region.getBoundingClientRect();
        if (window.scrollY < 140) {
          setActiveSectionId(sectionElements[0].id);
          return;
        }
        if (regionRect.bottom <= window.innerHeight + 16) {
          setActiveSectionId(sectionElements[sectionElements.length - 1].id);
          return;
        }
      }

      const firstVisible = sectionElements.find((entry) => visibleIds.has(entry.id));
      if (firstVisible) {
        setActiveSectionId(firstVisible.id);
        return;
      }

      // Fallback to the last section whose top has passed the sticky header offset
      let current = sectionElements[0].id;
      for (const entry of sectionElements) {
        if (entry.el.getBoundingClientRect().top <= 140) {
          current = entry.id;
        } else {
          break;
        }
      }
      setActiveSectionId(current);
    };

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                const sectionId = entry.target.id.replace(/^section-/, '');
                if (entry.isIntersecting) {
                  visibleIds.add(sectionId);
                } else {
                  visibleIds.delete(sectionId);
                }
              }
              pickActiveSection();
            },
            {
              rootMargin: '-96px 0px -55% 0px',
              threshold: [0, 0.1, 0.5],
            }
          )
        : undefined;

    for (const entry of sectionElements) {
      observer?.observe(entry.el);
    }

    window.addEventListener('scroll', pickActiveSection, { passive: true });
    pickActiveSection();

    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', pickActiveSection);
    };
  }, [article.id, tocItems]);

  // Scrolls to a section without overwriting the article route hash or adding history entries
  const scrollToSection = (id: string) => {
    const el = document.getElementById(`section-${id}`);
    if (!el) return;
    setActiveSectionId(id);
    if (mobileTocRef.current) {
      mobileTocRef.current.open = false;
    }
    el.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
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

      {/* Measured reading region: starts at article header, ends at AuthorByline */}
      <div ref={readingRegionRef}>
        {/* Article Header */}
        <header className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 pb-10">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#5C6066] hover:text-[#17191D] transition-colors cursor-pointer mb-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17191D]"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.6} />
            <span>{backLabel}</span>
          </button>

          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] font-mono text-[#5C6066] tabular-nums mb-4">
              <span>{UI_STRINGS.kinds[article.kind][language]}</span>
              <span aria-hidden="true">·</span>
              <span>{UI_STRINGS.articleTopics[article.category][language]}</span>
              <span aria-hidden="true">·</span>
              <span>
                ~{readingMinutes} {UI_STRINGS.common.minRead[language]}
              </span>
            </div>

            <h1 className="font-display text-[clamp(2rem,3.8vw,3.2rem)] leading-[1.12] font-bold tracking-[-0.03em] text-[#17191D]">
              {article.title[language]}
            </h1>

            <p className="mt-5 text-[18px] leading-[1.6] text-[#5C6066] max-w-[65ch]">
              {article.subtitle[language]}
            </p>

            <div className="mt-6 pt-5 border-t border-[#E5E5E2] flex flex-wrap items-center justify-between gap-4 text-[13px]">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="text-[#17191D] font-medium">{article.author}</span>
                <span aria-hidden="true" className="text-[#A6A6A0]">·</span>
                <ArticleDates
                  publishedDate={article.publishedDate[language]}
                  updatedDate={article.updatedDate?.[language]}
                  language={language}
                />
              </div>
              {article.statusNote && (
                <span className="font-mono text-[12px] text-[#5C6066]">
                  {article.statusNote[language]}
                </span>
              )}
            </div>

            {resolvedBasis && (
              <div className="mt-6">
                <EvaluationBasisNote
                  basis={resolvedBasis}
                  language={language}
                  onOpenMethodology={onOpenAbout}
                />
              </div>
            )}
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
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start pt-6 border-t border-[#E5E5E2]">
            {/* Sticky Aside: Desktop TOC & Evidence Standard */}
            <aside className="lg:col-span-3 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:pr-2 space-y-8 order-2 lg:order-1">
              <div className="hidden lg:block">
                <h2 className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#5C6066] pb-3 border-b border-[#E5E5E2]">
                  {UI_STRINGS.common.contentsTitle[language]}
                </h2>
                <nav
                  aria-label={UI_STRINGS.common.contentsTitle[language]}
                  className="mt-3 space-y-1"
                >
                  {tocItems.map((item) => {
                    const isActive = item.id === activeSectionId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => scrollToSection(item.id)}
                        aria-current={isActive ? 'location' : undefined}
                        className={`w-full text-left flex items-baseline gap-2.5 text-[13px] leading-[1.45] transition-colors cursor-pointer py-1 pl-2.5 border-l focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17191D] ${
                          isActive
                            ? 'border-[#17191D] text-[#17191D] font-medium'
                            : 'border-transparent text-[#5C6066] hover:text-[#17191D]'
                        }`}
                      >
                        <span
                          className={`font-mono text-[11px] tabular-nums shrink-0 ${
                            isActive ? 'text-[#17191D]' : 'text-[#777B80]'
                          }`}
                        >
                          {item.index}
                        </span>
                        <span>{item.title}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-5 lg:border-t border-[#E5E5E2]">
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
              <div className="max-w-[780px] space-y-14">
                {/* Mobile / Tablet collapsible TOC right above Section 01 */}
                {tocItems.length > 1 && (
                  <details
                    ref={mobileTocRef}
                    className="lg:hidden border-y border-[#E5E5E2] bg-[#EFEFEC]/40 group"
                  >
                    <summary className="list-none flex items-center justify-between gap-4 py-3.5 px-4 cursor-pointer text-[12px] font-mono uppercase tracking-[0.08em] text-[#17191D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17191D] [&::-webkit-details-marker]:hidden">
                      <span>{UI_STRINGS.common.onThisPage[language]}</span>
                      <ChevronDown
                        className="w-4 h-4 text-[#5C6066] transition-transform duration-150 group-open:rotate-180"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </summary>
                    <nav
                      aria-label={UI_STRINGS.common.contentsTitle[language]}
                      className="px-4 pb-3 border-t border-[#E5E5E2]/80 divide-y divide-[#E5E5E2]/70"
                    >
                      {tocItems.map((item) => {
                        const isActive = item.id === activeSectionId;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => scrollToSection(item.id)}
                            aria-current={isActive ? 'location' : undefined}
                            className={`w-full text-left flex items-baseline gap-2.5 py-2.5 text-[14px] leading-[1.45] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17191D] ${
                              isActive
                                ? 'text-[#17191D] font-medium'
                                : 'text-[#5C6066] hover:text-[#17191D]'
                            }`}
                          >
                            <span
                              className={`font-mono text-[11px] tabular-nums shrink-0 ${
                                isActive ? 'text-[#17191D]' : 'text-[#777B80]'
                              }`}
                            >
                              {item.index}
                            </span>
                            <span>{item.title}</span>
                          </button>
                        );
                      })}
                    </nav>
                  </details>
                )}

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
                      <h2 className="font-display text-[24px] leading-[1.24] font-bold tracking-[-0.025em] text-[#17191D]">
                        {section.title[language]}
                      </h2>
                    </div>

                    <div className="editorial-prose text-[16px] space-y-4 max-w-[66ch]">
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
                      <div key={subIdx} className="pt-3 space-y-3 max-w-[66ch]">
                        <h3 className="text-[18px] font-bold tracking-[-0.015em] text-[#17191D]">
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
                      <div className="space-y-2 pt-2">
                        <p className="sm:hidden text-[11px] font-mono text-[#777B80]">
                          {UI_STRINGS.common.tableScrollHint[language]} →
                        </p>
                        <div className="overflow-x-auto border-t border-[#17191D]">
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
                      <ReferenceList references={section.references} language={language} />
                    )}
                  </section>
                ))}

                {/* Article-level References or Transparent Empty Notice */}
                {!hasSectionReferences && (
                  <section id="section-sources" className="scroll-mt-24 space-y-4">
                    <div className="border-b border-[#E5E5E2] pb-3 flex items-baseline gap-3">
                      <span className="font-mono text-[12px] text-[#777B80] tabular-nums shrink-0">
                        {String(article.sections.length + 1).padStart(2, '0')}
                      </span>
                      <h2 className="font-display text-[22px] leading-[1.24] font-bold tracking-[-0.022em] text-[#17191D]">
                        {UI_STRINGS.credibility.sourcesHeading[language]}
                      </h2>
                    </div>
                    <ReferenceList
                      references={articleLevelReferences}
                      language={language}
                      showEmptyNotice
                    />
                  </section>
                )}

                {/* Author Profile & Institutional Disclosure (End of measured reading region) */}
                <AuthorByline
                  authorId={article.authorId}
                  authorName={article.author}
                  language={language}
                  onOpenAbout={onOpenAbout}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Article End Navigation: Previous / Next + Back to top */}
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pb-16">
        <div className="lg:ml-[25%] lg:pl-[1.75rem] max-w-[780px] space-y-8">
          <div className="flex items-center justify-end">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-[12.5px] font-mono text-[#5C6066] hover:text-[#17191D] transition-colors cursor-pointer py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17191D]"
            >
              <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
              <span>{UI_STRINGS.common.backToTop[language]}</span>
            </button>
          </div>

          {(prevArticle || nextArticle) && (
            <nav
              aria-label={UI_STRINGS.common.relatedTitle[language]}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#E5E5E2]"
            >
              <div>
                {prevArticle && (
                  <button
                    type="button"
                    onClick={() => onSelectArticle(prevArticle)}
                    className="group w-full text-left space-y-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17191D]"
                  >
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.06em] text-[#5C6066]">
                      <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-150 group-hover:-translate-x-0.5" strokeWidth={1.6} aria-hidden="true" />
                      <span>{UI_STRINGS.common.previousArticle[language]}</span>
                    </div>
                    <div className="text-[15px] leading-[1.4] font-semibold text-[#17191D] group-hover:underline underline-offset-4 decoration-[#A6A6A0]">
                      {prevArticle.title[language]}
                    </div>
                  </button>
                )}
              </div>

              <div className="sm:text-right">
                {nextArticle && (
                  <button
                    type="button"
                    onClick={() => onSelectArticle(nextArticle)}
                    className="group w-full sm:text-right space-y-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17191D]"
                  >
                    <div className="inline-flex items-center sm:justify-end gap-1.5 text-[11px] font-mono uppercase tracking-[0.06em] text-[#5C6066]">
                      <span>{UI_STRINGS.common.nextArticle[language]}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" strokeWidth={1.6} aria-hidden="true" />
                    </div>
                    <div className="text-[15px] leading-[1.4] font-semibold text-[#17191D] group-hover:underline underline-offset-4 decoration-[#A6A6A0]">
                      {nextArticle.title[language]}
                    </div>
                  </button>
                )}
              </div>
            </nav>
          )}
        </div>
      </div>

      {/* Continue Reading */}
      {relatedArticles.length > 0 && (
        <section className="border-t border-[#E5E5E2] bg-[#EFEFEC]/40">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16">
            <h2 className="font-display text-[22px] font-bold tracking-[-0.024em] text-[#17191D] mb-8">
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
