import { ArrowUpRight } from 'lucide-react';
import { resolveAuthorProfile } from '../data/authors';
import type { EvaluationBasis, Language, ReferenceItem } from '../data/types';
import { UI_STRINGS } from '../data/uiStrings';

interface EvaluationBasisNoteProps {
  basis: EvaluationBasis;
  language: Language;
  onOpenMethodology?: () => void;
  compact?: boolean;
}

export function EvaluationBasisNote({
  basis,
  language,
  onOpenMethodology,
  compact = false,
}: EvaluationBasisNoteProps) {
  const entry = UI_STRINGS.credibility.evaluationBasis[basis];

  if (compact) {
    return (
      <span
        title={entry.desc[language]}
        className="font-mono text-[11px] text-[#5C6066] whitespace-nowrap"
      >
        {entry.short[language]}
      </span>
    );
  }

  return (
    <div className="border-t border-b border-[#E5E5E2] bg-[#EFEFEC]/45 px-5 py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
      <div className="space-y-1 max-w-2xl">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11.5px] font-mono">
          <span className="text-[#5C6066]">{UI_STRINGS.credibility.evaluationLabel[language]}:</span>
          <span className="font-medium text-[#17191D]">{entry.label[language]}</span>
        </div>
        <p className="text-[13.5px] leading-[1.6] text-[#4B4F56]">
          {entry.desc[language]}
        </p>
        <p className="text-[12px] leading-[1.55] text-[#5C6066]">
          {UI_STRINGS.credibility.factOpinionNote[language]}
        </p>
      </div>

      {onOpenMethodology && (
        <button
          type="button"
          onClick={onOpenMethodology}
          className="editorial-link text-[12.5px] font-medium text-[#17191D] whitespace-nowrap shrink-0 self-start sm:pt-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17191D]"
        >
          {UI_STRINGS.credibility.methodologyLink[language]} →
        </button>
      )}
    </div>
  );
}

interface ArticleDatesProps {
  publishedDate: string;
  updatedDate?: string;
  language: Language;
}

export function ArticleDates({
  publishedDate,
  updatedDate,
  language,
}: ArticleDatesProps) {
  return (
    <div className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] font-mono text-[#5C6066] tabular-nums">
      <span>
        {UI_STRINGS.credibility.publishedLabel[language]} {publishedDate}
      </span>
      {updatedDate && (
        <>
          <span aria-hidden="true">·</span>
          <span className="text-[#17191D]">
            {UI_STRINGS.credibility.updatedLabel[language]} {updatedDate}
          </span>
        </>
      )}
    </div>
  );
}

interface AuthorBylineProps {
  authorId?: string;
  authorName: string;
  language: Language;
  onOpenAbout?: () => void;
}

export function AuthorByline({
  authorId,
  authorName,
  language,
  onOpenAbout,
}: AuthorBylineProps) {
  const author = resolveAuthorProfile(authorId, authorName);

  return (
    <section
      aria-label={UI_STRINGS.credibility.authorSectionTitle[language]}
      className="mt-14 pt-8 border-t border-[#17191D]/20"
    >
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-3">
        <div className="space-y-0.5">
          <div className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#5C6066]">
            {UI_STRINGS.credibility.authorSectionTitle[language]}
          </div>
          <h2 className="text-[17px] font-semibold tracking-[-0.01em] text-[#17191D]">
            {author.name}
          </h2>
        </div>
        <span className="font-mono text-[11.5px] text-[#5C6066]">
          {author.role[language]}
        </span>
      </div>

      <p className="text-[14.5px] leading-[1.68] text-[#4B4F56] max-w-[66ch]">
        {author.bio[language]}
      </p>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-[12.5px]">
        <span className="text-[#5C6066]">{author.disclosure[language]}</span>
        {onOpenAbout && (
          <button
            type="button"
            onClick={onOpenAbout}
            className="editorial-link font-medium text-[#17191D] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17191D]"
          >
            {UI_STRINGS.nav.about[language]} →
          </button>
        )}
      </div>
    </section>
  );
}

function isSafeExternalUrl(raw?: string): raw is string {
  if (!raw) return false;
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

interface ReferenceListProps {
  references: ReferenceItem[];
  language: Language;
  showEmptyNotice?: boolean;
}

export function ReferenceList({
  references,
  language,
  showEmptyNotice = false,
}: ReferenceListProps) {
  if (references.length === 0) {
    if (!showEmptyNotice) return null;
    return (
      <div className="border-t border-[#E5E5E2] pt-4 text-[14px] leading-[1.65] text-[#5C6066]">
        <p className="font-medium text-[#17191D]">
          {UI_STRINGS.credibility.sourcesEmptyTitle[language]}
        </p>
        <p className="mt-1 max-w-[64ch]">
          {UI_STRINGS.credibility.sourcesEmptyBody[language]}
        </p>
      </div>
    );
  }

  return (
    <ol className="pt-2 border-t border-[#E5E5E2]">
      {references.map((ref, idx) => {
        const safeUrl = isSafeExternalUrl(ref.url) ? ref.url : undefined;
        const publisher = ref.publisher ?? ref.source;
        const typeLabel = ref.sourceType
          ? UI_STRINGS.credibility.sourceTypes[ref.sourceType][language]
          : undefined;

        return (
          <li
            key={ref.id}
            className="grid grid-cols-[2.25rem_1fr] gap-3 border-b border-[#E5E5E2] py-4 text-[14px] last:border-b-0"
          >
            <span className="font-mono text-[12px] text-[#777B80] tabular-nums pt-0.5">
              [{idx + 1}]
            </span>
            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <div className="font-medium text-[#17191D]">{ref.title[language]}</div>
                {ref.isPlaceholder && (
                  <span className="font-mono text-[11px] text-[#6A4E23] whitespace-nowrap">
                    {UI_STRINGS.credibility.sourcePlaceholderTag[language]}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[12px] text-[#5C6066]">
                {publisher && <span>{publisher}</span>}
                {typeLabel && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{typeLabel}</span>
                  </>
                )}
                {ref.publishedDate && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {UI_STRINGS.credibility.sourcePublishedLabel[language]}:{' '}
                      {ref.publishedDate[language]}
                    </span>
                  </>
                )}
                {ref.accessedDate && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {UI_STRINGS.credibility.sourceAccessedLabel[language]}:{' '}
                      {ref.accessedDate[language]}
                    </span>
                  </>
                )}
              </div>

              <p className="text-[13.5px] text-[#5C6066] leading-[1.58]">
                {ref.note[language]}
              </p>

              {safeUrl && (
                <a
                  href={safeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#17191D] editorial-link pt-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17191D]"
                >
                  <span>{UI_STRINGS.credibility.sourceOpenExternal[language]}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                  <span className="sr-only">
                    ({UI_STRINGS.credibility.sourceNewTabHint[language]})
                  </span>
                </a>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
