import type { EvidenceType, Language, PageRoute } from '../data/types';
import { UI_STRINGS } from '../data/uiStrings';

interface AboutPageProps {
  language: Language;
  onNavigate: (page: PageRoute) => void;
}

const EVIDENCE_ORDER: EvidenceType[] = ['verified', 'research', 'tested', 'analysis'];

export function AboutPage({ language, onNavigate }: AboutPageProps) {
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
