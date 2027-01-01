import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { type ReactNode, useMemo } from 'react';
import { EvaluationBasisNote } from '../components/ArticleCredibility';
import { ArticleCard } from '../components/ArticleCard';
import { EditorialMedia } from '../components/EditorialMedia';
import {
  CATEGORY_SPEC_SCHEMAS,
  COMPARISON_PRODUCTS,
  DEFAULT_COMPARE_IDS,
} from '../data/products';
import type {
  Article,
  ComparisonProduct,
  EvidenceType,
  Language,
  PageRoute,
  ReviewCategory,
} from '../data/types';
import { UI_STRINGS } from '../data/uiStrings';
import { getSpecRowState, isRowDiffering } from '../lib/compareUtils';
import { estimateReadingTime } from '../lib/editorialUtils';
import { useScrollReveal } from '../lib/useScrollReveal';

interface HomePageProps {
  articles: Article[];
  language: Language;
  onSelectArticle: (article: Article) => void;
  onNavigate: (page: PageRoute, category?: 'all' | ReviewCategory) => void;
  onCompareProduct?: (productId: string, category: ReviewCategory) => void;
}

const HERO_STUDIO_IMAGE = '/src/assets/images/kolper_hero_studio_1798383285546.jpg';

const EVIDENCE_ORDER: EvidenceType[] = ['verified', 'research', 'tested', 'analysis'];

// 6 mẫu laptop thật có ảnh chính thức từ nhà sản xuất hiển thị trên trang chủ
const FEATURED_PRODUCT_IDS: readonly string[] = [
  'lenovo-thinkpad-t14s-g6-21qx00qsth',
  'hp-omnibook-ultra-flip-14-fh0047nr',
  'apple-macbook-air-13-m4-2025',
  'apple-macbook-pro-14-m4-2024',
  'asus-zenbook-s-14-ux5406aa',
  'lenovo-yoga-slim-7-14ill10-83jx00exin',
];

// Danh mục khám phá sản phẩm theo đúng 4 nhóm phần cứng chính thức của Kolper Tech
const DISCOVERY_CATEGORIES: {
  id: ReviewCategory;
  index: string;
  image?: string;
  diagramType?: Article['diagramType'];
  alt: { en: string; vi: string };
}[] = [
  {
    id: 'laptops',
    index: '01',
    image: '/src/assets/images/review_laptop_profile_1798090871032.jpg',
    alt: {
      en: 'Side profile of a machined aluminum ultrabook laptop chassis',
      vi: 'Góc nghiêng khung nhôm nguyên khối của máy tính xách tay mỏng nhẹ',
    },
  },
  {
    id: 'smartphones',
    index: '02',
    image: '/src/assets/images/insight_smartphone_lens_1798090872093.jpg',
    alt: {
      en: 'Macro studio photograph of smartphone camera optics in graphite metal',
      vi: 'Ảnh macro cụm ống kính camera điện thoại với viền kim loại xám đậm',
    },
  },
  {
    id: 'headphones',
    index: '03',
    image: '/src/assets/images/review_studio_headphones_1798090871051.jpg',
    alt: {
      en: 'Minimalist monochrome studio headphones resting on stone',
      vi: 'Tai nghe studio đơn sắc tối giản đặt trên nền đá',
    },
  },
  {
    id: 'keyboards',
    index: '04',
    image: '/src/assets/images/review_keyboard_detail_1798090870261.jpg',
    alt: {
      en: 'Close-up of mechanical keyboard keycaps and anodized aluminum chassis',
      vi: 'Cận cảnh bộ phím và khung nhôm phay của bàn phím cơ',
    },
  },
];

/**
 * Khối bọc nhẹ hỗ trợ hiệu ứng hiện dần khi cuộn tới phần nội dung trên trang chủ.
 */
function RevealSection({
  children,
  className = '',
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>(0.1);
  return (
    <section
      id={id}
      ref={ref}
      className={`reveal-on-scroll ${isVisible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </section>
  );
}

export function HomePage({
  articles,
  language,
  onSelectArticle,
  onNavigate,
  onCompareProduct,
}: HomePageProps) {
  const featured = articles.find((a) => a.featured) ?? articles[0];
  const nonFeatured = articles.filter((a) => a.id !== featured.id);
  const latestReviews = nonFeatured.filter((a) => a.kind === 'review').slice(0, 3);
  const latestInsights = nonFeatured
    .filter((a) => a.kind === 'insight' || a.kind === 'guide')
    .slice(0, 3);

  // 6 mẫu laptop thật hiển thị trực quan ngay ở khu vực Product Discovery
  const featuredProducts = useMemo(() => {
    const byId = new Map(COMPARISON_PRODUCTS.map((item) => [item.id, item]));
    return FEATURED_PRODUCT_IDS.map((id) => byId.get(id)).filter(
      (item): item is ComparisonProduct => Boolean(item)
    );
  }, []);

  // Dữ liệu xem trước cho phần Product Comparison từ bộ DEFAULT_COMPARE_IDS hiện có
  const previewProducts = useMemo(() => {
    const byId = new Map(COMPARISON_PRODUCTS.map((item) => [item.id, item]));
    return DEFAULT_COMPARE_IDS.map((id) => byId.get(id)).filter(
      (item): item is ComparisonProduct => Boolean(item)
    );
  }, []);

  const previewRows = useMemo(() => {
    if (previewProducts.length < 2) return [];
    const schema = CATEGORY_SPEC_SCHEMAS[previewProducts[0].category];
    const rows: {
      key: string;
      label: string;
      values: (string | null)[];
      differing: boolean;
    }[] = [];

    for (const group of schema) {
      for (const field of group.fields) {
        const rawValues = previewProducts.map((p) => p.specs[field.key] ?? null);
        const state = getSpecRowState(rawValues, language);
        const differing = isRowDiffering(state);
        if (differing && rows.length < 4) {
          rows.push({
            key: field.key,
            label: field.label[language],
            values: previewProducts.map((p) => p.specs[field.key]?.[language] ?? null),
            differing,
          });
        }
      }
    }
    return rows;
  }, [previewProducts, language]);

  const featuredBasis =
    featured.evaluationBasis ?? (featured.isTemplate ? 'template' : undefined);

  return (
    <div>
      {/* 1. HERO – Nhận diện thương hiệu KOLPER (Luxury Minimalism: Đen than, Trắng ngà & Bạc Platinum) */}
      <section className="relative bg-[#17191D] text-[#F7F7F5] border-b border-[#2B2E34] overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
          {/* Dòng định danh ấn phẩm tối giản phía trên cùng đường kẻ Platinum */}
          <div
            className="hero-reveal flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-[#BFC3C8]/25 text-[11.5px] font-mono uppercase tracking-[0.12em] text-[#BFC3C8]"
            style={{ animationDelay: '0ms' }}
          >
            <span>{UI_STRINGS.home.heroEdition[language]}</span>
            <span className="tabular-nums text-[#A6A6A0]">
              {language === 'en' ? 'Edition 01 · 2026' : 'Ấn bản 01 · 2026'}
            </span>
          </div>

          <div className="mt-10 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Cột trái: Wordmark KOLPER làm điểm nhận diện chính, đường kẻ bạc Platinum, mô tả ngắn & CTA */}
            <div className="lg:col-span-6 space-y-6">
              <div className="hero-reveal py-1" style={{ animationDelay: '90ms' }}>
                <h1 className="m-0">
                  <span className="sr-only">Kolper</span>
                  {/* Bảo toàn nguyên bản file logo chính thức dành cho nền tối */}
                  <img
                    src="/assets/kolper-logo.png"
                    alt="Kolper"
                    width={1092}
                    height={287}
                    className="h-[58px] sm:h-[74px] lg:h-[88px] w-auto max-w-full object-contain select-none"
                  />
                </h1>
              </div>

              {/* Đường kẻ mảnh bạc Platinum tạo điểm nhấn sang trọng, tiết chế */}
              <div
                aria-hidden="true"
                className="hero-rule-reveal h-px w-20 bg-[#BFC3C8]"
                style={{ animationDelay: '220ms' }}
              />

              <p
                className="hero-reveal text-[16px] leading-[1.62] text-[#C6C9CE] max-w-[46ch]"
                style={{ animationDelay: '280ms' }}
              >
                {UI_STRINGS.home.heroDescription[language]}
              </p>

              <div
                className="hero-reveal pt-2 flex flex-wrap items-center gap-4 sm:gap-5"
                style={{ animationDelay: '380ms' }}
              >
                <button
                  type="button"
                  onClick={() => onNavigate('reviews', 'all')}
                  className="inline-flex items-center gap-2.5 bg-[#F7F7F5] text-[#17191D] px-6 py-3.5 text-[14px] font-semibold transition-colors duration-200 hover:bg-[#E5E5E2] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F7F5]"
                >
                  <span>{UI_STRINGS.home.heroPrimaryCta[language]}</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('compare')}
                  className="inline-flex items-center gap-2 border border-[#BFC3C8]/45 text-[#F7F7F5] px-6 py-3.5 text-[14px] font-semibold transition-colors duration-200 hover:border-[#F7F7F5] hover:bg-[#2B2E34]/60 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F7F5]"
                >
                  <span>{UI_STRINGS.home.heroSecondaryCta[language]}</span>
                </button>
              </div>
            </div>

            {/* Cột phải: Ảnh studio phần cứng đơn sắc nghệ thuật với hiệu ứng zoom nhẹ khi hover */}
            <figure
              className="lg:col-span-6 hero-media-reveal"
              style={{ animationDelay: '180ms' }}
            >
              <div className="group relative overflow-hidden border border-[#BFC3C8]/25 bg-[#121418] aspect-[16/10]">
                <img
                  src={HERO_STUDIO_IMAGE}
                  alt={
                    language === 'en'
                      ? 'Minimalist studio macro photograph of precision anodized charcoal aluminum and brushed platinum edge hardware.'
                      : 'Ảnh studio cận cảnh khung nhôm anodized đen than và cạnh phay xước bạc Platinum tinh xảo.'
                  }
                  loading="eager"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-4 text-[11px] font-mono text-[#A6A6A0] tracking-[0.04em]">
                <span>{UI_STRINGS.home.heroMediaCaption[language]}</span>
                <span aria-hidden="true" className="hidden sm:inline-block w-10 h-px bg-[#BFC3C8]/40" />
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 2. PRODUCT DISCOVERY – Trưng bày 6 mẫu laptop thực tế với ảnh chính thức và thông số đã xác minh */}
      <RevealSection className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 lg:py-22 border-b border-[#E5E5E2]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E5E5E2] mb-10">
          <div>
            <div className="text-[11.5px] font-mono uppercase tracking-[0.1em] text-[#5C6066] mb-2">
              {UI_STRINGS.home.featuredProductsEyebrow[language]}
            </div>
            <h2 className="font-display text-[clamp(1.75rem,2.6vw,2.25rem)] font-bold tracking-[-0.028em] text-[#17191D]">
              {UI_STRINGS.home.featuredProductsTitle[language]}
            </h2>
            <p className="mt-2 text-[15px] leading-[1.58] text-[#5C6066] max-w-2xl">
              {UI_STRINGS.home.featuredProductsSub[language]}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('compare', 'laptops')}
            className="nav-editorial-link text-[14px] font-semibold text-[#17191D] whitespace-nowrap shrink-0 cursor-pointer py-1"
          >
            {UI_STRINGS.home.featuredProductsAllCta[language]} →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {featuredProducts.map((product) => {
            const statusLabel =
              product.dataStatus === 'verified'
                ? UI_STRINGS.compare.verifiedBadge[language]
                : UI_STRINGS.compare.partialBadge[language];
            const cpu = product.specs.processor?.[language] ?? null;
            const displaySize = product.specs.displaySize?.[language] ?? null;
            const weight = product.specs.weight?.[language] ?? null;
            const specHighlights = [
              cpu ? { label: UI_STRINGS.home.specLabels.cpu[language], value: cpu } : null,
              displaySize
                ? { label: UI_STRINGS.home.specLabels.display[language], value: displaySize }
                : null,
              weight ? { label: UI_STRINGS.home.specLabels.weight[language], value: weight } : null,
            ].filter((item): item is { label: string; value: string } => Boolean(item));

            return (
              <article
                key={product.id}
                className="group flex flex-col h-full border-b border-[#E5E5E2] pb-6 transition-colors duration-200 hover:border-[#17191D]"
              >
                <button
                  type="button"
                  onClick={() =>
                    onCompareProduct
                      ? onCompareProduct(product.id, product.category)
                      : onNavigate('compare', product.category)
                  }
                  aria-label={`${product.name[language]} — ${UI_STRINGS.home.compareAction[language]}`}
                  className="text-left block w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17191D]"
                >
                  <EditorialMedia
                    image={product.image}
                    diagramType={product.diagramType}
                    alt={product.imageAlt[language]}
                    aspectClass="aspect-[16/10]"
                    fit="contain"
                    surfaceClass="bg-white"
                    paddingClass="p-4 sm:p-5"
                    className="mb-5 border-[#E5E5E2] group-hover:border-[#BFC3C8] transition-colors duration-200"
                    imgClassName="group-hover:scale-[1.035]"
                  />
                </button>

                <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#5C6066] mb-2">
                  <span>{UI_STRINGS.categories[product.category][language]}</span>
                  <span
                    className={
                      product.dataStatus === 'verified'
                        ? 'font-medium text-[#17191D]'
                        : 'text-[#6A4E23]'
                    }
                  >
                    {statusLabel}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="text-[11.5px] font-mono text-[#5C6066]">
                    {product.brand[language]}
                  </div>
                  <h3 className="text-[17px] leading-[1.28] font-bold tracking-[-0.018em] text-[#17191D]">
                    {product.name[language]}
                  </h3>
                  {product.modelCode && (
                    <div className="text-[11px] font-mono text-[#777B80]">
                      {product.modelCode}
                    </div>
                  )}
                </div>

                {specHighlights.length > 0 && (
                  <dl className="mt-4 pt-3.5 border-t border-[#E5E5E2]/80 space-y-1.5 text-[13px] flex-1">
                    {specHighlights.map((item) => (
                      <div key={item.label} className="flex items-baseline justify-between gap-3">
                        <dt className="font-mono text-[11px] text-[#5C6066] shrink-0">
                          {item.label}
                        </dt>
                        <dd className="text-right text-[#2A2D33] truncate">{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                <div className="mt-5 pt-3 border-t border-[#E5E5E2] flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      onCompareProduct
                        ? onCompareProduct(product.id, product.category)
                        : onNavigate('compare', product.category)
                    }
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#17191D] nav-editorial-link py-0.5 cursor-pointer"
                  >
                    <span>{UI_STRINGS.home.compareAction[language]}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('compare', product.category)}
                    className="text-[12px] font-mono text-[#5C6066] hover:text-[#17191D] transition-colors cursor-pointer"
                  >
                    {UI_STRINGS.home.openInCompare[language]}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </RevealSection>

      {/* 3. FEATURED EDITORIAL – Chuyên đề biên tập nổi bật dạng tạp chí bất đối xứng */}
      <RevealSection className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 border-b border-[#E5E5E2] mb-10">
          <div className="text-[11.5px] font-mono uppercase tracking-[0.1em] text-[#5C6066]">
            {UI_STRINGS.home.featuredEyebrow[language]}
          </div>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] font-mono text-[#5C6066] tabular-nums">
            <span>{UI_STRINGS.articleTopics[featured.category][language]}</span>
            <span aria-hidden="true">·</span>
            <span>{featured.publishedDate[language]}</span>
            <span aria-hidden="true">·</span>
            <span>
              ~{estimateReadingTime(featured, language)} {UI_STRINGS.common.minRead[language]}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7">
            <button
              type="button"
              onClick={() => onSelectArticle(featured)}
              className="block w-full h-full text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17191D]"
              aria-label={featured.title[language]}
            >
              <EditorialMedia
                image={featured.image}
                alt={featured.imageAlt[language]}
                aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full"
                className="lg:min-h-[420px] border-[#E5E5E2] group-hover:border-[#BFC3C8] transition-colors duration-200 group-hover:[&_img]:scale-[1.025]"
              />
            </button>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between py-1">
            <div>
              {featuredBasis && (
                <div className="mb-4 text-[11.5px] font-mono text-[#5C6066]">
                  <EvaluationBasisNote basis={featuredBasis} language={language} compact />
                </div>
              )}
              <h2 className="font-display text-[clamp(1.75rem,2.9vw,2.45rem)] leading-[1.15] font-bold tracking-[-0.028em] text-[#17191D]">
                {featured.title[language]}
              </h2>
              <p className="mt-5 text-[15.5px] leading-[1.6] text-[#5C6066] max-w-[44ch]">
                {featured.subtitle[language]}
              </p>
            </div>

            <div className="mt-10 pt-6 border-t border-[#E5E5E2] flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onSelectArticle(featured)}
                className="inline-flex items-center gap-2.5 bg-[#17191D] text-[#F7F7F5] px-6 py-3 text-[14px] font-semibold transition-colors duration-200 hover:bg-[#2A2D33] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17191D]"
              >
                <span>{UI_STRINGS.common.readGuide[language]}</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('reviews', 'all')}
                className="nav-editorial-link text-[14px] font-semibold text-[#17191D] py-1 cursor-pointer whitespace-nowrap shrink-0"
              >
                {UI_STRINGS.common.viewAllReviews[language]}
              </button>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 3. LATEST ARTICLES – Bố cục xen kẽ giữa lưới đánh giá 3 cột và danh sách kiến thức gọn */}
      <RevealSection className="border-t border-[#E5E5E2] bg-[#EFEFEC]/45">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E5E5E2] mb-12">
            <div>
              <div className="text-[11.5px] font-mono uppercase tracking-[0.1em] text-[#5C6066] mb-2">
                {UI_STRINGS.home.latestSectionEyebrow[language]}
              </div>
              <h2 className="font-display text-[clamp(1.75rem,2.6vw,2.15rem)] font-bold tracking-[-0.028em] text-[#17191D]">
                {UI_STRINGS.home.latestSectionTitle[language]}
              </h2>
              <p className="mt-2 text-[15px] leading-[1.58] text-[#5C6066] max-w-xl">
                {UI_STRINGS.home.latestSectionSub[language]}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('reviews', 'all')}
              className="nav-editorial-link text-[14px] font-semibold text-[#17191D] whitespace-nowrap shrink-0 cursor-pointer py-1"
            >
              {UI_STRINGS.common.viewAllReviews[language]} →
            </button>
          </div>

          {/* 3 bài đánh giá tiêu biểu */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
            {latestReviews.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                language={language}
                onSelect={onSelectArticle}
              />
            ))}
          </div>

          {/* Danh sách Kiến thức & Hướng dẫn chọn mua dạng dòng kẻ biên tập */}
          <div className="mt-16 pt-12 border-t border-[#D8D8D3] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-4 space-y-3">
              <h3 className="font-display text-[22px] font-bold tracking-[-0.024em] text-[#17191D]">
                {UI_STRINGS.home.insightsTitle[language]}
              </h3>
              <p className="text-[14.5px] leading-[1.58] text-[#5C6066]">
                {UI_STRINGS.home.insightsSub[language]}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('insights')}
                  className="nav-editorial-link text-[14px] font-semibold text-[#17191D] cursor-pointer py-1"
                >
                  {UI_STRINGS.common.viewAllInsights[language]} →
                </button>
              </div>
            </div>

            <div className="lg:col-span-8">
              {latestInsights.map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  language={language}
                  onSelect={onSelectArticle}
                  variant="compact"
                />
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 4. PRODUCT DISCOVERY – Chỉ mục 6 danh mục thiết bị với ảnh tinh tế và điều hướng trực tiếp */}
      <RevealSection className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E5E5E2] mb-10">
          <div>
            <div className="text-[11.5px] font-mono uppercase tracking-[0.1em] text-[#5C6066] mb-2">
              {UI_STRINGS.home.discoveryEyebrow[language]}
            </div>
            <h2 className="font-display text-[clamp(1.75rem,2.6vw,2.15rem)] font-bold tracking-[-0.028em] text-[#17191D]">
              {UI_STRINGS.home.discoveryTitle[language]}
            </h2>
            <p className="mt-2 text-[15px] leading-[1.58] text-[#5C6066] max-w-xl">
              {UI_STRINGS.home.discoverySub[language]}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-0 border-b border-[#E5E5E2]">
          {DISCOVERY_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => onNavigate('reviews', category.id)}
              className="group text-left py-7 border-t border-[#E5E5E2] hover:border-[#17191D] transition-colors duration-200 flex items-start gap-5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17191D]"
            >
              <div className="w-24 sm:w-28 shrink-0">
                <EditorialMedia
                  image={category.image}
                  diagramType={category.diagramType}
                  alt={category.alt[language]}
                  aspectClass="aspect-[4/3]"
                  className="border-[#E5E5E2] group-hover:border-[#BFC3C8] transition-colors duration-200 group-hover:[&_img]:scale-[1.05]"
                />
              </div>
              <div className="min-w-0 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[11px] font-mono text-[#5C6066] tabular-nums">
                      {category.index}
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#777B80] transition-all duration-200 group-hover:text-[#17191D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-[16.5px] font-bold tracking-[-0.015em] text-[#17191D]">
                    {UI_STRINGS.categories[category.id][language]}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.52] text-[#5C6066]">
                    {UI_STRINGS.home.discoveryHints[category.id][language]}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </RevealSection>

      {/* 5. PRODUCT COMPARISON – Điểm nhấn đen than dẫn vào công cụ đối chiếu thông số */}
      <RevealSection className="bg-[#17191D] text-[#F7F7F5] border-y border-[#2B2E34]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="text-[11.5px] font-mono uppercase tracking-[0.1em] text-[#BFC3C8]">
                {UI_STRINGS.home.comparisonEyebrow[language]}
              </div>
              <h2 className="font-display text-[clamp(1.75rem,2.7vw,2.35rem)] leading-[1.16] font-extrabold tracking-[-0.028em] text-[#F7F7F5]">
                {UI_STRINGS.home.comparisonTitle[language]}
              </h2>
              <p className="text-[15.5px] leading-[1.6] text-[#C6C9CE] max-w-[44ch]">
                {UI_STRINGS.home.comparisonBody[language]}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('compare')}
                  className="inline-flex items-center gap-2.5 bg-[#F7F7F5] text-[#17191D] px-6 py-3.5 text-[14px] font-semibold transition-colors duration-200 hover:bg-[#E5E5E2] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F7F5]"
                >
                  <span>{UI_STRINGS.home.comparisonCta[language]}</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Bảng xem trước tinh gọn sử dụng trực tiếp hai mẫu cấu hình minh họa mặc định */}
            <div className="lg:col-span-7">
              <div className="border border-[#BFC3C8]/25 bg-[#1D2025]">
                <div className="px-5 py-3.5 border-b border-[#2B2E34] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#BFC3C8]">
                  <span>{UI_STRINGS.home.comparisonPreviewNote[language]}</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('compare')}
                    className="text-[#F7F7F5] hover:text-[#BFC3C8] underline underline-offset-4 decoration-[#BFC3C8]/50 transition-colors cursor-pointer"
                  >
                    {UI_STRINGS.home.comparisonOpenPair[language]} →
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left">
                    <thead>
                      <tr className="border-b border-[#2B2E34]">
                        <th
                          scope="col"
                          className="py-3.5 px-5 text-[11px] font-mono uppercase tracking-[0.08em] text-[#A6A6A0] w-[30%]"
                        >
                          {UI_STRINGS.compare.attributeColumn[language]}
                        </th>
                        {previewProducts.map((product) => (
                          <th
                            key={product.id}
                            scope="col"
                            className="py-4 px-4 text-[13.5px] font-bold text-[#F7F7F5] border-l border-[#2B2E34] align-top"
                          >
                            <div className="space-y-2.5">
                              <EditorialMedia
                                image={product.image}
                                diagramType={product.diagramType}
                                alt={product.imageAlt[language]}
                                aspectClass="aspect-[16/10]"
                                fit="contain"
                                surfaceClass="bg-white"
                                paddingClass="p-1.5"
                                className="w-28 border-[#2B2E34]"
                              />
                              <div>{product.name[language]}</div>
                            </div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {previewRows.map((row) => (
                        <tr key={row.key} className="border-b border-[#2B2E34] last:border-b-0">
                          <th
                            scope="row"
                            className="py-3.5 px-5 text-[13px] font-medium text-[#C6C9CE] align-top"
                          >
                            {row.label}
                          </th>
                          {row.values.map((val, idx) => (
                            <td
                              key={`${row.key}-${idx}`}
                              className={`py-3.5 px-4 text-[13px] leading-[1.5] border-l border-[#2B2E34] align-top ${
                                val === null
                                  ? 'font-mono text-[11.5px] italic text-[#A6A6A0]'
                                  : 'text-[#F7F7F5]'
                              }`}
                            >
                              {val ?? UI_STRINGS.compare.notSpecified[language]}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 6. ABOUT KOLPER – Tuyên ngôn biên tập và 4 tiêu chuẩn bằng chứng */}
      <RevealSection className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="text-[11.5px] font-mono uppercase tracking-[0.1em] text-[#5C6066]">
              {UI_STRINGS.home.aboutEyebrow[language]}
            </div>
            <h2 className="font-display text-[clamp(1.65rem,2.5vw,2.15rem)] leading-[1.18] font-bold tracking-[-0.028em] text-[#17191D]">
              {UI_STRINGS.home.manifestoTitle[language]}
            </h2>
            <p className="text-[15.5px] leading-[1.6] text-[#5C6066] max-w-[54ch]">
              {UI_STRINGS.home.manifestoBody[language]}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="nav-editorial-link text-[14px] font-semibold text-[#17191D] cursor-pointer py-1"
              >
                {UI_STRINGS.home.guidesCta[language]} →
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 pt-1">
            {EVIDENCE_ORDER.map((type, idx) => (
              <div key={type} className="border-t border-[#BFC3C8] pt-4">
                <div className="text-[11.5px] font-mono text-[#5C6066] tabular-nums mb-2">
                  0{idx + 1}. {UI_STRINGS.evidence[type].label[language]}
                </div>
                <p className="text-[14px] leading-[1.65] text-[#2A2D33]">
                  {UI_STRINGS.evidence[type].desc[language]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>
    </div>
  );
}
