import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import type { ArticleKind, Language, PageRoute } from '../data/types';
import { BRAND_NAME, UI_STRINGS } from '../data/uiStrings';

interface HeaderProps {
  currentPage: PageRoute;
  activeArticleKind?: ArticleKind;
  language: Language;
  onNavigate: (page: PageRoute) => void;
  onLanguageChange: (lang: Language) => void;
}

const NAV_ITEMS: { route: PageRoute; key: keyof typeof UI_STRINGS.nav }[] = [
  { route: 'home', key: 'home' },
  { route: 'reviews', key: 'reviews' },
  { route: 'insights', key: 'insights' },
  { route: 'about', key: 'about' },
  { route: 'contact', key: 'contact' },
];

export function Header({
  currentPage,
  activeArticleKind,
  language,
  onNavigate,
  onLanguageChange,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isRouteActive = (route: PageRoute): boolean => {
    if (currentPage === route) return true;
    if (currentPage === 'article' && activeArticleKind) {
      if (activeArticleKind === 'review') return route === 'reviews';
      if (activeArticleKind === 'insight' || activeArticleKind === 'guide') {
        return route === 'insights';
      }
    }
    return false;
  };

  const handleNav = (route: PageRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F7F7F5]/95 backdrop-blur-sm border-b border-[#E5E5E2]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Official K emblem + Manrope Kolper wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="inline-flex items-center gap-2.5 text-[19px] font-semibold tracking-[-0.025em] text-[#17191D] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17191D]"
        >
          <img
            src="/assets/kolper-k.png"
            alt=""
            width={407}
            height={279}
            aria-hidden="true"
            className="h-[19px] sm:h-[21px] w-auto object-contain shrink-0 select-none"
          />
          <span>{BRAND_NAME}</span>
        </button>

        {/* Zone 2: Single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-[14px] font-medium"
        >
          {NAV_ITEMS.map(({ route, key }) => {
            const isActive = isRouteActive(route);
            return (
              <button
                key={route}
                type="button"
                onClick={() => handleNav(route)}
                data-active={isActive}
                className={`editorial-link whitespace-nowrap shrink-0 cursor-pointer py-1 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17191D] ${
                  isActive ? 'text-[#17191D]' : 'text-[#5C6066] hover:text-[#17191D]'
                }`}
              >
                {UI_STRINGS.nav[key][language]}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language switcher (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label={UI_STRINGS.nav.switchLanguage[language]}
            className="hidden md:inline-flex items-center border border-[#E5E5E2] bg-[#EFEFEC]/60 p-0.5"
          >
            {(['en', 'vi'] as Language[]).map((lang) => {
              const active = language === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => onLanguageChange(lang)}
                  aria-pressed={active}
                  className={`px-2.5 py-1 text-[12px] font-mono font-medium uppercase tracking-[0.04em] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17191D] ${
                    active
                      ? 'bg-[#17191D] text-[#F7F7F5]'
                      : 'text-[#5C6066] hover:text-[#17191D]'
                  }`}
                >
                  {lang}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen
                ? UI_STRINGS.nav.closeMenu[language]
                : UI_STRINGS.nav.openMenu[language]
            }
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#17191D] border border-[#E5E5E2] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17191D]"
          >
            {mobileOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E5E5E2] bg-[#F7F7F5]">
          <nav className="px-5 py-4 flex flex-col gap-1" aria-label="Mobile">
            {NAV_ITEMS.map(({ route, key }) => {
              const isActive = isRouteActive(route);
              return (
                <button
                  key={route}
                  type="button"
                  onClick={() => handleNav(route)}
                  className={`text-left py-3 border-b border-[#E5E5E2]/80 text-[15px] font-medium transition-colors cursor-pointer ${
                    isActive ? 'text-[#17191D]' : 'text-[#5C6066]'
                  }`}
                >
                  {UI_STRINGS.nav[key][language]}
                </button>
              );
            })}
            <div className="pt-4 pb-1 flex items-center justify-between">
              <span className="text-[12px] font-mono uppercase tracking-[0.06em] text-[#5C6066]">
                {UI_STRINGS.footer.languageLabel[language]}
              </span>
              <div className="inline-flex items-center border border-[#E5E5E2] bg-[#EFEFEC] p-0.5">
                {(['en', 'vi'] as Language[]).map((lang) => {
                  const active = language === lang;
                  return (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => onLanguageChange(lang)}
                      aria-pressed={active}
                      className={`px-3 py-1.5 text-[12px] font-mono font-medium uppercase cursor-pointer ${
                        active ? 'bg-[#17191D] text-[#F7F7F5]' : 'text-[#5C6066]'
                      }`}
                    >
                      {lang}
                    </button>
                  );
                })}
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
