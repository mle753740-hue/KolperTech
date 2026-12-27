import type { Article, Language } from '../data/types';

const ENGLISH_WORDS_PER_MINUTE = 200;
const VIETNAMESE_TOKENS_PER_MINUTE = 260;

function countTokens(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function getInteractiveAllowanceMinutes(
  moduleType: 'keyboard-layouts' | 'switch-types' | 'keycap-materials' | 'connectivity'
): number {
  switch (moduleType) {
    case 'keyboard-layouts':
      return 0.5;
    case 'switch-types':
      return 0.5;
    case 'keycap-materials':
      return 0.35;
    case 'connectivity':
      return 0.35;
  }
}

/**
 * Computes an estimated reading time in minutes separately for English and Vietnamese.
 * Preserves the legacy `article.readingTimeMinutes` field untouched.
 */
export function estimateReadingTime(article: Article, language: Language): number {
  let words = 0;
  let interactiveMinutes = 0;

  words += countTokens(article.title[language]);
  words += countTokens(article.subtitle[language]);

  for (const section of article.sections) {
    words += countTokens(section.title[language]);

    for (const para of section.paragraphs) {
      words += countTokens(para.text[language]);
    }

    if (section.subheadings) {
      for (const sub of section.subheadings) {
        words += countTokens(sub.title[language]);
        for (const p of sub.paragraphs) {
          words += countTokens(p.text[language]);
        }
      }
    }

    if (section.pullQuote) {
      words += countTokens(section.pullQuote[language]);
    }

    if (section.specs) {
      for (const row of section.specs) {
        words += countTokens(row.label[language]);
        words += countTokens(row.value[language]);
        if (row.note) words += countTokens(row.note[language]);
      }
    }

    if (section.comparison) {
      for (const item of section.comparison.advantages) {
        words += countTokens(item.text[language]);
      }
      for (const item of section.comparison.limitations) {
        words += countTokens(item.text[language]);
      }
    }

    if (section.references) {
      for (const ref of section.references) {
        words += countTokens(ref.title[language]);
        words += countTokens(ref.note[language]);
      }
    }

    if (section.interactiveModule) {
      interactiveMinutes += getInteractiveAllowanceMinutes(section.interactiveModule);
    }
  }

  if (article.references) {
    for (const ref of article.references) {
      words += countTokens(ref.title[language]);
      words += countTokens(ref.note[language]);
    }
  }

  const rate =
    language === 'vi' ? VIETNAMESE_TOKENS_PER_MINUTE : ENGLISH_WORDS_PER_MINUTE;
  const totalMinutes = words / rate + interactiveMinutes;

  return Math.max(1, Math.round(totalMinutes));
}

function normalizeTag(tag: string): string {
  return tag.trim().toLowerCase();
}

/**
 * Deterministically ranks related articles using existing category, kind, and tag metadata.
 * Excludes the current article and deduplicates by id.
 */
export function getRelatedArticles(
  article: Article,
  allArticles: Article[],
  limit = 3
): Article[] {
  const sourceTags = new Set(article.tags.map(normalizeTag));
  const seenIds = new Set<string>([article.id]);

  const candidates: { item: Article; score: number; catalogIndex: number }[] = [];

  for (let i = 0; i < allArticles.length; i += 1) {
    const candidate = allArticles[i];
    if (seenIds.has(candidate.id)) continue;
    seenIds.add(candidate.id);

    let score = 0;
    if (candidate.category === article.category) score += 3;
    if (candidate.kind === article.kind) score += 2;

    if (sourceTags.size > 0 && candidate.tags.length > 0) {
      const candidateTags = new Set(candidate.tags.map(normalizeTag));
      for (const tag of candidateTags) {
        if (sourceTags.has(tag)) score += 1;
      }
    }

    candidates.push({ item: candidate, score, catalogIndex: i });
  }

  candidates.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.catalogIndex - b.catalogIndex;
  });

  return candidates.slice(0, Math.max(0, limit)).map((entry) => entry.item);
}

/**
 * Returns sequential previous and next articles within the same editorial kind.
 */
export function getAdjacentArticles(
  article: Article,
  allArticles: Article[]
): { prev?: Article; next?: Article } {
  const sameKind = allArticles.filter((item) => item.kind === article.kind);
  const index = sameKind.findIndex((item) => item.id === article.id);

  if (index === -1) return {};

  return {
    prev: index > 0 ? sameKind[index - 1] : undefined,
    next: index < sameKind.length - 1 ? sameKind[index + 1] : undefined,
  };
}
