import { useEffect, useMemo, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ARTICLES } from './data/articles';
import type { Article, Language, PageRoute, ReviewCategory } from './data/types';
import { BRAND_NAME, UI_STRINGS } from './data/uiStrings';
import { AboutPage } from './pages/AboutPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { InsightsPage } from './pages/InsightsPage';
import { ReviewsPage } from './pages/ReviewsPage';

const LANGUAGE_STORAGE_KEY = 'kolper_language';

function readStoredLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return saved === 'vi' ? 'vi' : 'en';
  } catch {
    return 'en';
  }
}

export default function App() {
  const [language, setLanguage] = useState<Language>(readStoredLanguage);
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [selectedCategory, setSelectedCategory] = useState<'all' | ReviewCategory>('all');
  const [selectedArticleId, setSelectedArticleId] = useState<string>(ARTICLES[0].id);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = `${BRAND_NAME} — ${UI_STRINGS.tagline[language]}`;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage quota errors in restricted browsing contexts.
    }
  }, [language]);

  const activeArticle = useMemo(
    () => ARTICLES.find((a) => a.id === selectedArticleId) ?? ARTICLES[0],
    [selectedArticleId]
  );

  const relatedArticles = useMemo(() => {
    return ARTICLES.filter((a) => a.id !== activeArticle.id)
      .sort((a, b) => {
        const aSameCat = a.category === activeArticle.category ? 0 : 1;
        const bSameCat = b.category === activeArticle.category ? 0 : 1;
        return aSameCat - bSameCat;
      })
      .slice(0, 3);
  }, [activeArticle]);

  const handleNavigate = (page: PageRoute, category?: 'all' | ReviewCategory) => {
    if (category) {
      setSelectedCategory(category);
    } else if (page === 'reviews') {
      setSelectedCategory('all');
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectArticle = (article: Article) => {
    setSelectedArticleId(article.id);
    setCurrentPage('article');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F5] text-[#17191D]">
      <Header
        currentPage={currentPage}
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
            onNavigate={(page) => handleNavigate(page)}
          />
        )}

        {currentPage === 'reviews' && (
          <ReviewsPage
            articles={ARTICLES}
            language={language}
            initialCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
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

        {currentPage === 'article' && (
          <ArticleDetailPage
            article={activeArticle}
            relatedArticles={relatedArticles}
            language={language}
            onBack={(route) => handleNavigate(route)}
            onSelectArticle={handleSelectArticle}
          />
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
