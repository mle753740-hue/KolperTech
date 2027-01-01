import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ARTICLES } from './data/articles';
import { COMPARISON_PRODUCTS, DEFAULT_COMPARE_IDS } from './data/products';
import type { Article, Language, PageRoute, ReviewCategory } from './data/types';
import { BRAND_NAME, UI_STRINGS } from './data/uiStrings';
import { MAX_COMPARE_PRODUCTS, sanitizeCompareIds } from './lib/compareUtils';
import { getAdjacentArticles, getRelatedArticles } from './lib/editorialUtils';
import {
  buildHashRoute,
  parseHashRoute,
  pushHashRoute,
  replaceHashRoute,
} from './lib/router';
import { AboutPage } from './pages/AboutPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { ComparePage } from './pages/ComparePage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { InsightsPage } from './pages/InsightsPage';
import { ReviewsPage } from './pages/ReviewsPage';

const LANGUAGE_STORAGE_KEY = 'kolper_language';
const COMPARE_STORAGE_KEY = 'kolper_compare_ids';

interface ArticleOrigin {
  page: 'home' | 'reviews' | 'insights';
  category?: 'all' | ReviewCategory;
}

function readStoredLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return saved === 'vi' ? 'vi' : 'en';
  } catch {
    return 'en';
  }
}

function readStoredCompareIds(): string[] {
  try {
    const raw = window.localStorage.getItem(COMPARE_STORAGE_KEY);
    if (raw === null) {
      return [...DEFAULT_COMPARE_IDS];
    }
    const parsed: unknown = JSON.parse(raw);
    return sanitizeCompareIds(parsed, COMPARISON_PRODUCTS, MAX_COMPARE_PRODUCTS);
  } catch {
    return [...DEFAULT_COMPARE_IDS];
  }
}

function readInitialRouteState() {
  const parsed = parseHashRoute(window.location.hash);
  if (parsed.page === 'reviews') {
    return {
      page: 'reviews' as PageRoute,
      category: parsed.category,
      compareCategory: 'laptops' as 'all' | ReviewCategory,
      articleSlug: null as string | null,
    };
  }
  if (parsed.page === 'compare') {
    return {
      page: 'compare' as PageRoute,
      category: 'all' as 'all' | ReviewCategory,
      compareCategory: (parsed.category ?? 'laptops') as 'all' | ReviewCategory,
      articleSlug: null as string | null,
    };
  }
  if (parsed.page === 'insights' || parsed.page === 'about' || parsed.page === 'contact') {
    return {
      page: parsed.page as PageRoute,
      category: 'all' as 'all' | ReviewCategory,
      compareCategory: 'laptops' as 'all' | ReviewCategory,
      articleSlug: null as string | null,
    };
  }
  if (parsed.page === 'article') {
    return {
      page: 'article' as PageRoute,
      category: 'all' as 'all' | ReviewCategory,
      compareCategory: 'laptops' as 'all' | ReviewCategory,
      articleSlug: parsed.slug,
    };
  }
  return {
    page: 'home' as PageRoute,
    category: 'all' as 'all' | ReviewCategory,
    compareCategory: 'laptops' as 'all' | ReviewCategory,
    articleSlug: null as string | null,
  };
}

export default function App() {
  const [language, setLanguage] = useState<Language>(readStoredLanguage);
  const initialRoute = useMemo(() => readInitialRouteState(), []);
  const [currentPage, setCurrentPage] = useState<PageRoute>(initialRoute.page);
  const [selectedCategory, setSelectedCategory] = useState<'all' | ReviewCategory>(
    initialRoute.category
  );
  const [compareCategory, setCompareCategory] = useState<'all' | ReviewCategory>(
    initialRoute.compareCategory
  );
  const [compareIds, setCompareIds] = useState<string[]>(readStoredCompareIds);
  const [selectedArticleSlug, setSelectedArticleSlug] = useState<string | null>(
    initialRoute.articleSlug
  );
  const articleOriginRef = useRef<ArticleOrigin | null>(null);

  const activeArticle = useMemo(() => {
    if (currentPage !== 'article' || !selectedArticleSlug) return undefined;
    return ARTICLES.find((a) => a.slug === selectedArticleSlug);
  }, [currentPage, selectedArticleSlug]);

  // Keep HTML language, localStorage preference, and document title synchronized
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = 'Kolper Tech Official';
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage quota errors in restricted browsing contexts.
    }
  }, [language, currentPage, activeArticle]);

  // Persist comparison selection locally
  useEffect(() => {
    try {
      window.localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(compareIds));
    } catch {
      // Ignore storage quota errors in restricted browsing contexts.
    }
  }, [compareIds]);

  // Normalize unknown/empty initial hash cleanly without adding a history entry
  useEffect(() => {
    const parsed = parseHashRoute(window.location.hash);
    if (!window.location.hash || parsed.page === 'not-found') {
      replaceHashRoute('#/');
    } else if (parsed.page === 'reviews') {
      const canonical = buildHashRoute('reviews', { category: parsed.category });
      if (window.location.hash !== canonical) {
        replaceHashRoute(canonical);
      }
    }
  }, []);

  // Synchronize browser Back/Forward and manual hash edits
  useEffect(() => {
    const handleHashChange = () => {
      const parsed = parseHashRoute(window.location.hash);
      if (parsed.page === 'reviews') {
        setCurrentPage('reviews');
        setSelectedCategory(parsed.category);
        setSelectedArticleSlug(null);
      } else if (parsed.page === 'compare') {
        setCurrentPage('compare');
        if (parsed.category) {
          setCompareCategory(parsed.category);
        }
        setSelectedArticleSlug(null);
      } else if (parsed.page === 'article') {
        setCurrentPage('article');
        setSelectedArticleSlug(parsed.slug);
      } else if (
        parsed.page === 'insights' ||
        parsed.page === 'about' ||
        parsed.page === 'contact'
      ) {
        setCurrentPage(parsed.page);
        setSelectedArticleSlug(null);
      } else {
        setCurrentPage('home');
        setSelectedArticleSlug(null);
        if (parsed.page === 'not-found') {
          replaceHashRoute('#/');
        }
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const relatedArticles = useMemo(() => {
    if (!activeArticle) return [];
    return getRelatedArticles(activeArticle, ARTICLES, 3);
  }, [activeArticle]);

  const adjacentArticles = useMemo(() => {
    if (!activeArticle) return {};
    return getAdjacentArticles(activeArticle, ARTICLES);
  }, [activeArticle]);

  const handleNavigate = useCallback(
    (page: PageRoute, category?: 'all' | ReviewCategory) => {
      const nextCategory =
        category ?? (page === 'reviews' ? 'all' : selectedCategory);

      if (page === 'reviews') {
        setSelectedCategory(nextCategory);
      }
      setCurrentPage(page);
      setSelectedArticleSlug(null);
      if (page !== 'article') {
        articleOriginRef.current = null;
      }

      pushHashRoute(
        buildHashRoute(page, {
          category: page === 'reviews' ? nextCategory : undefined,
        })
      );
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [selectedCategory]
  );

  const handleCategoryChange = useCallback((category: 'all' | ReviewCategory) => {
    setSelectedCategory(category);
    pushHashRoute(buildHashRoute('reviews', { category }));
  }, []);

  const handleCompareCategoryChange = useCallback((category: 'all' | ReviewCategory) => {
    setCompareCategory(category);
    pushHashRoute(buildHashRoute('compare', { category }));
  }, []);

  const handleCompareIdsChange = useCallback((nextIds: string[]) => {
    setCompareIds(sanitizeCompareIds(nextIds, COMPARISON_PRODUCTS, MAX_COMPARE_PRODUCTS));
  }, []);

  const handleCompareFromHome = useCallback(
    (productId: string, category: ReviewCategory) => {
      setCompareCategory(category);
      setCompareIds((prev) => {
        const sanitized = sanitizeCompareIds(prev, COMPARISON_PRODUCTS, MAX_COMPARE_PRODUCTS);
        const sameCategory = sanitized.filter((id) => {
          const item = COMPARISON_PRODUCTS.find((p) => p.id === id);
          return item?.category === category;
        });
        if (sameCategory.includes(productId)) {
          return sameCategory;
        }
        const next = [productId, ...sameCategory].slice(0, MAX_COMPARE_PRODUCTS);
        return sanitizeCompareIds(next, COMPARISON_PRODUCTS, MAX_COMPARE_PRODUCTS);
      });
      setCurrentPage('compare');
      setSelectedArticleSlug(null);
      articleOriginRef.current = null;
      pushHashRoute(buildHashRoute('compare', { category }));
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    []
  );

  const handleSelectArticle = useCallback(
    (article: Article) => {
      if (currentPage === 'home' || currentPage === 'reviews' || currentPage === 'insights') {
        articleOriginRef.current = {
          page: currentPage,
          category: currentPage === 'reviews' ? selectedCategory : undefined,
        };
      }

      setSelectedArticleSlug(article.slug);
      setCurrentPage('article');
      pushHashRoute(buildHashRoute('article', { slug: article.slug }));
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [currentPage, selectedCategory]
  );

  const getBackDestination = useCallback((): ArticleOrigin => {
    if (articleOriginRef.current) {
      return articleOriginRef.current;
    }
    if (activeArticle?.kind === 'review') {
      return { page: 'reviews', category: 'all' };
    }
    return { page: 'insights' };
  }, [activeArticle]);

  const backDestination = getBackDestination();
  const backLabel =
    backDestination.page === 'home'
      ? UI_STRINGS.common.backToHome[language]
      : backDestination.page === 'reviews'
      ? UI_STRINGS.common.backToReviews[language]
      : UI_STRINGS.common.backToInsights[language];

  const handleBackFromArticle = useCallback(() => {
    const dest = getBackDestination();
    handleNavigate(dest.page, dest.category);
  }, [getBackDestination, handleNavigate]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F5] text-[#17191D]">
      <Header
        currentPage={currentPage}
        activeArticleKind={activeArticle?.kind}
        language={language}
        onNavigate={(page) => handleNavigate(page)}
        onLanguageChange={setLanguage}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            articles={ARTICLES}
            language={language}
            onSelectArticle={handleSelectArticle}
            onNavigate={handleNavigate}
            onCompareProduct={handleCompareFromHome}
          />
        )}

        {currentPage === 'reviews' && (
          <ReviewsPage
            articles={ARTICLES}
            language={language}
            initialCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
            onSelectArticle={handleSelectArticle}
          />
        )}

        {currentPage === 'insights' && (
          <InsightsPage
            articles={ARTICLES}
            language={language}
            onSelectArticle={handleSelectArticle}
          />
        )}

        {currentPage === 'compare' && (
          <ComparePage
            language={language}
            selectedIds={compareIds}
            initialCategory={compareCategory}
            onCategoryChange={handleCompareCategoryChange}
            onSelectedIdsChange={handleCompareIdsChange}
          />
        )}

        {currentPage === 'article' && activeArticle && (
          <ArticleDetailPage
            article={activeArticle}
            relatedArticles={relatedArticles}
            prevArticle={adjacentArticles.prev}
            nextArticle={adjacentArticles.next}
            backLabel={backLabel}
            language={language}
            onBack={handleBackFromArticle}
            onSelectArticle={handleSelectArticle}
            onOpenAbout={() => handleNavigate('about')}
          />
        )}

        {currentPage === 'article' && !activeArticle && (
          <section className="max-w-[760px] mx-auto px-5 sm:px-8 py-24 lg:py-32">
            <div className="text-[12px] font-mono text-[#5C6066] mb-3">404</div>
            <h1 className="font-display text-[clamp(2rem,3.4vw,2.6rem)] leading-[1.12] font-extrabold tracking-[-0.03em] text-[#17191D]">
              {UI_STRINGS.common.articleNotFoundTitle[language]}
            </h1>
            <p className="mt-4 text-[16px] leading-[1.6] text-[#5C6066] max-w-[58ch]">
              {UI_STRINGS.common.articleNotFoundBody[language]}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => handleNavigate('reviews', 'all')}
                className="bg-[#17191D] text-[#F7F7F5] px-5 py-2.5 text-[13.5px] font-semibold hover:bg-[#2A2D33] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17191D]"
              >
                {UI_STRINGS.common.viewAllReviews[language]}
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('insights')}
                className="editorial-link text-[13.5px] font-semibold text-[#17191D] py-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17191D]"
              >
                {UI_STRINGS.common.viewAllInsights[language]}
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('home')}
                className="editorial-link text-[13.5px] font-semibold text-[#5C6066] hover:text-[#17191D] py-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17191D]"
              >
                {UI_STRINGS.common.backToHome[language]}
              </button>
            </div>
          </section>
        )}

        {currentPage === 'about' && (
          <AboutPage language={language} onNavigate={(page) => handleNavigate(page)} />
        )}

        {currentPage === 'contact' && <ContactPage language={language} />}
      </main>

      <Footer
        language={language}
        onNavigate={handleNavigate}
        onLanguageChange={setLanguage}
      />
    </div>
  );
}
