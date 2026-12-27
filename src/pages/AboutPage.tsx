import { useState } from 'react';
import { AUTHORS, DEFAULT_AUTHOR_ID } from '../data/authors';
import type { EvidenceType, Language, PageRoute, ReviewCategory } from '../data/types';
import { UI_STRINGS } from '../data/uiStrings';

interface AboutPageProps {
  language: Language;
  onNavigate: (page: PageRoute) => void;
}

const EVIDENCE_ORDER: EvidenceType[] = ['verified', 'research', 'tested', 'analysis'];
const METHODOLOGY_CATEGORIES: ReviewCategory[] = [
  'keyboards',
  'mice',
  'headphones',
  'smartphones',
  'laptops',
  'accessories',
];

export function AboutPage({ language, onNavigate }: AboutPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ReviewCategory>('keyboards');
  const criteria = UI_STRINGS.credibility.categoryMethodology[selectedCategory];
  const editorialDesk = AUTHORS[DEFAULT_AUTHOR_ID];

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
      {/* Intro */}
      <header className="max-w-3xl pb-14 border-b border-[#E5E5E2]">
        <div className="text-[12px] font-mono text-[#5C6066] mb-3">
          {UI_STRINGS.about.eyebrow[language]}
        </div>
        <h1 className="text-[clamp(2rem,3.6vw,3rem)] leading-[1.12] font-semibold tracking-[-0.03em] text-[#17191D]">
          {UI_STRINGS.about.title[language]}
        </h1>
        <p className="mt-6 text-[17px] leading-[1.72] text-[#2A2D33] max-w-[65ch]">
          {UI_STRINGS.about.intro[language]}
        </p>
        <p className="mt-4 text-[15px] font-medium text-[#5C6066]">
          {UI_STRINGS.tagline[language]}
        </p>
      </header>

      {/* Editorial Principles */}
      <section className="py-16 border-b border-[#E5E5E2]">
        <h2 className="text-[24px] font-semibold tracking-[-0.02em] text-[#17191D] mb-10">
          {UI_STRINGS.about.philosophyTitle[language]}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-10">
          {UI_STRINGS.about.principles.map((item) => (
            <div key={item.index} className="border-t border-[#17191D]/20 pt-5 space-y-2.5">
              <div className="font-mono text-[12px] text-[#777B80] tabular-nums">
                {item.index}
              </div>
              <h3 className="text-[19px] font-semibold tracking-[-0.015em] text-[#17191D]">
                {item.title[language]}
              </h3>
              <p className="text-[15px] leading-[1.68] text-[#5C6066]">
                {item.body[language]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Evidence Classification */}
      <section className="py-16 border-b border-[#E5E5E2]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <h2 className="text-[24px] font-semibold tracking-[-0.02em] text-[#17191D]">
              {UI_STRINGS.about.taxonomyTitle[language]}
            </h2>
            <p className="text-[15px] leading-[1.68] text-[#5C6066]">
              {UI_STRINGS.about.taxonomyBody[language]}
            </p>
          </div>
          <div className="lg:col-span-8 border-t border-[#17191D]">
            {EVIDENCE_ORDER.map((type, idx) => (
              <div
                key={type}
                className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 py-5 border-b border-[#E5E5E2]"
              >
                <div className="sm:col-span-4 font-mono text-[12.5px] font-medium text-[#17191D] tabular-nums">
                  0{idx + 1}. {UI_STRINGS.evidence[type].label[language]}
                </div>
                <p className="sm:col-span-8 text-[14.5px] leading-[1.62] text-[#5C6066]">
                  {UI_STRINGS.evidence[type].desc[language]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category-Specific Review Methodology */}
      <section id="methodology" className="py-16 border-b border-[#E5E5E2] scroll-mt-24">
        <div className="max-w-3xl space-y-3 mb-8">
          <h2 className="text-[24px] font-semibold tracking-[-0.02em] text-[#17191D]">
            {UI_STRINGS.credibility.methodologyTitle[language]}
          </h2>
          <p className="text-[15px] leading-[1.68] text-[#5C6066]">
            {UI_STRINGS.credibility.methodologyIntro[language]}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={UI_STRINGS.credibility.criteriaHeading[language]}
          className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[#E5E5E2] mb-8"
        >
          {METHODOLOGY_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`pb-3 text-[13.5px] font-medium whitespace-nowrap shrink-0 cursor-pointer border-b-2 -mb-[1px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17191D] ${
                  active
                    ? 'border-[#17191D] text-[#17191D]'
                    : 'border-transparent text-[#5C6066] hover:text-[#17191D]'
                }`}
              >
                {UI_STRINGS.categories[category][language]}
              </button>
            );
          })}
        </div>

        <div className="overflow-x-auto border-t border-[#17191D]">
          <table className="w-full text-left border-collapse text-[14px] min-w-[560px]">
            <thead>
              <tr className="border-b border-[#E5E5E2] text-[11px] font-mono uppercase tracking-[0.06em] text-[#5C6066]">
                <th className="py-3 pr-4 font-medium w-[26%]">
                  {UI_STRINGS.categories[selectedCategory][language]}
                </th>
                <th className="py-3 px-4 font-medium w-[38%]">
                  {UI_STRINGS.credibility.criteriaFocusLabel[language]}
                </th>
                <th className="py-3 pl-4 font-medium w-[36%]">
                  {UI_STRINGS.credibility.criteriaBasisLabel[language]}
                </th>
              </tr>
            </thead>
            <tbody>
              {criteria.map((row) => (
                <tr key={row.label.en} className="border-b border-[#E5E5E2] align-top">
                  <td className="py-4 pr-4 font-medium text-[#17191D]">
                    {row.label[language]}
                  </td>
                  <td className="py-4 px-4 leading-[1.6] text-[#2A2D33]">
                    {row.focus[language]}
                  </td>
                  <td className="py-4 pl-4 leading-[1.6] text-[#5C6066]">
                    {row.basisNote[language]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Authorship & Institutional Identity */}
      <section className="py-16 border-b border-[#E5E5E2]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <h2 className="text-[24px] font-semibold tracking-[-0.02em] text-[#17191D]">
              {UI_STRINGS.credibility.aboutAuthorsTitle[language]}
            </h2>
            <p className="text-[15px] leading-[1.68] text-[#5C6066]">
              {UI_STRINGS.credibility.aboutAuthorsIntro[language]}
            </p>
          </div>
          <div className="lg:col-span-8 border-t border-[#17191D] pt-6 space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-[19px] font-semibold tracking-[-0.015em] text-[#17191D]">
                {editorialDesk.name}
              </h3>
              <span className="font-mono text-[12px] text-[#5C6066]">
                {editorialDesk.role[language]}
              </span>
            </div>
            <p className="text-[15px] leading-[1.7] text-[#2A2D33] max-w-[65ch]">
              {editorialDesk.bio[language]}
            </p>
            <p className="text-[13.5px] leading-[1.6] text-[#5C6066]">
              {editorialDesk.disclosure[language]}
            </p>
          </div>
        </div>
      </section>

      {/* Template Transparency Note */}
      <section className="py-16">
        <div className="border border-[#E5E5E2] bg-[#EFEFEC]/55 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <h2 className="text-[20px] font-semibold text-[#17191D]">
              {UI_STRINGS.about.templatePolicyTitle[language]}
            </h2>
            <p className="text-[15px] leading-[1.68] text-[#4B4F56]">
              {UI_STRINGS.about.templatePolicyBody[language]}
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="bg-[#17191D] text-[#F7F7F5] px-6 py-3 text-[14px] font-medium hover:bg-[#2A2D33] transition-colors cursor-pointer whitespace-nowrap"
            >
              {UI_STRINGS.nav.contact[language]} →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
