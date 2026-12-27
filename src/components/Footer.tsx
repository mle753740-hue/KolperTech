import { Check, Copy } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { Language, PageRoute, ReviewCategory } from '../data/types';
import { BRAND_NAME, PUBLICATION_EMAIL, UI_STRINGS } from '../data/uiStrings';

interface FooterProps {
  language: Language;
  onNavigate: (page: PageRoute, category?: 'all' | ReviewCategory) => void;
  onLanguageChange: (lang: Language) => void;
}

const CATEGORIES: ReviewCategory[] = [
  'keyboards',
  'mice',
  'headphones',
  'smartphones',
  'laptops',
  'accessories',
];

export function Footer({ language, onNavigate, onLanguageChange }: FooterProps) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const resetTimerRef = useRef<number | null>(null);

  const scheduleReset = () => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setCopyStatus('idle');
      resetTimerRef.current = null;
    }, 2400);
  };

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    if (!navigator.clipboard?.writeText) {
      setCopyStatus('error');
      scheduleReset();
      return;
    }
    try {
      await navigator.clipboard.writeText(PUBLICATION_EMAIL);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }
    scheduleReset();
  };

  return (
    <footer className="bg-[#17191D] text-[#F7F7F5] border-t border-[#2B2E34]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#2B2E34]">
          {/* Brand column */}
          <div className="md:col-span-5 space-y-5">
            <div>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                aria-label={BRAND_NAME}
                className="inline-flex items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F7F7F5]"
              >
                <img
                  src="/assets/kolper-logo.png"
                  alt={BRAND_NAME}
                  width={1092}
                  height={287}
                  className="h-[26px] sm:h-[28px] w-auto object-contain select-none"
                />
              </button>
              <p className="mt-2 text-[14px] text-[#C8CACF] tracking-[0.005em]">
                {UI_STRINGS.tagline[language]}
              </p>
            </div>
            <p className="text-[13px] leading-[1.7] text-[#A6A6A0] max-w-sm">
              {UI_STRINGS.footer.commitment[language]}
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 text-[13px] font-mono text-[#E5E5E2] hover:text-white border-b border-[#3E424A] pb-1 transition-colors cursor-pointer"
                aria-label={UI_STRINGS.common.copyEmail[language]}
              >
                <span>{PUBLICATION_EMAIL}</span>
                {copyStatus === 'copied' ? (
                  <Check className="w-3.5 h-3.5 text-[#E5E5E2]" strokeWidth={1.75} />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#A6A6A0]" strokeWidth={1.5} />
                )}
              </button>
              {copyStatus === 'copied' && (
                <p className="mt-2 text-[12px] text-[#C8CACF]" role="status">
                  {UI_STRINGS.common.emailCopied[language]}
                </p>
              )}
              {copyStatus === 'error' && (
                <p className="mt-2 text-[12px] text-[#C8CACF]" role="status">
                  {UI_STRINGS.common.emailCopyFailed[language]}
                </p>
              )}
            </div>
          </div>

          {/* Publication links */}
          <div className="md:col-span-2">
            <h3 className="text-[12px] font-mono uppercase tracking-[0.08em] text-[#A6A6A0] mb-4">
              {UI_STRINGS.footer.navigate[language]}
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              {(['home', 'reviews', 'insights', 'compare', 'about', 'contact'] as PageRoute[]).map(
                (route) => (
                  <li key={route}>
                    <button
                      type="button"
                      onClick={() => onNavigate(route)}
                      className="text-[#E5E5E2] hover:text-white transition-colors cursor-pointer"
                    >
                      {UI_STRINGS.nav[route as keyof typeof UI_STRINGS.nav][language]}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Coverage links */}
          <div className="md:col-span-3">
            <h3 className="text-[12px] font-mono uppercase tracking-[0.08em] text-[#A6A6A0] mb-4">
              {UI_STRINGS.footer.categories[language]}
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-y-2.5 gap-x-4 text-[14px]">
              {CATEGORIES.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => onNavigate('reviews', category)}
                    className="text-[#E5E5E2] hover:text-white transition-colors cursor-pointer"
                  >
                    {UI_STRINGS.categories[category][language]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Language Edition */}
          <div className="md:col-span-2">
            <h3 className="text-[12px] font-mono uppercase tracking-[0.08em] text-[#A6A6A0] mb-4">
              {UI_STRINGS.footer.languageLabel[language]}
            </h3>
            <div className="flex flex-col items-start gap-2.5 text-[14px]">
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`cursor-pointer transition-colors ${
                  language === 'en'
                    ? 'text-[#F7F7F5] underline underline-offset-4'
                    : 'text-[#A6A6A0] hover:text-[#F7F7F5]'
                }`}
              >
                English (EN)
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('vi')}
                className={`cursor-pointer transition-colors ${
                  language === 'vi'
                    ? 'text-[#F7F7F5] underline underline-offset-4'
                    : 'text-[#A6A6A0] hover:text-[#F7F7F5]'
                }`}
              >
                Tiếng Việt (VI)
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12px] text-[#A6A6A0]">
          <p className="tabular-nums">
            © 2026 {UI_STRINGS.footer.copyright[language]}
          </p>
          <p className="font-mono tracking-[0.02em]">
            {language === 'en'
              ? 'Static editorial edition · No tracking scripts'
              : 'Phiên bản biên tập tĩnh · Không theo dõi người đọc'}
          </p>
        </div>
      </div>
    </footer>
  );
}
