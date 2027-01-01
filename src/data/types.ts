export type Language = 'en' | 'vi';

export type PageRoute =
  | 'home'
  | 'reviews'
  | 'insights'
  | 'compare'
  | 'about'
  | 'contact'
  | 'article';

export type ArticleKind = 'review' | 'insight' | 'guide';

// 4 danh mục sản phẩm chính thức của Kolper Tech
export type ProductCategory =
  | 'laptops'
  | 'smartphones'
  | 'headphones'
  | 'keyboards';

export type ReviewCategory = ProductCategory;

// Tách danh mục bài viết để giữ nguyên các bài viết biên tập chung mà không giữ mice/accessories làm danh mục sản phẩm
export type ArticleCategory = ReviewCategory | 'general';

export type EvidenceType = 'verified' | 'research' | 'tested' | 'analysis';

export interface BilingualText {
  en: string;
  vi: string;
}

export interface ArticleParagraph {
  text: BilingualText;
  evidence?: EvidenceType;
}

export interface SpecRow {
  label: BilingualText;
  value: BilingualText;
  evidence: EvidenceType;
  note?: BilingualText;
}

export interface ComparisonList {
  advantages: { text: BilingualText; evidence?: EvidenceType }[];
  limitations: { text: BilingualText; evidence?: EvidenceType }[];
}

export type EvaluationBasis = 'hands_on_tested' | 'research_based' | 'template';

export type ReferenceSourceType =
  | 'manufacturer_spec'
  | 'technical_standard'
  | 'independent_research'
  | 'direct_measurement'
  | 'placeholder';

export interface AuthorProfile {
  id: string;
  name: string;
  role: BilingualText;
  bio: BilingualText;
  isInstitutional: boolean;
  disclosure: BilingualText;
}

export interface EvaluationCriterion {
  label: BilingualText;
  focus: BilingualText;
  basisNote: BilingualText;
}

export interface ReferenceItem {
  id: string;
  title: BilingualText;
  source: string;
  publisher?: string;
  publishedDate?: BilingualText;
  accessedDate?: BilingualText;
  url?: string;
  sourceType?: ReferenceSourceType;
  isPlaceholder?: boolean;
  note: BilingualText;
}

export interface ArticleSection {
  id: string;
  index: string;
  title: BilingualText;
  paragraphs: ArticleParagraph[];
  subheadings?: {
    title: BilingualText;
    paragraphs: ArticleParagraph[];
  }[];
  specs?: SpecRow[];
  comparison?: ComparisonList;
  references?: ReferenceItem[];
  interactiveModule?: 'keyboard-layouts' | 'switch-types' | 'keycap-materials' | 'connectivity';
  pullQuote?: BilingualText;
}

export interface Article {
  id: string;
  slug: string;
  kind: ArticleKind;
  category: ArticleCategory;
  featured?: boolean;
  isTemplate?: boolean;
  evaluationBasis?: EvaluationBasis;
  image?: string;
  diagramType?: 'keyboard-blueprint' | 'latency-wave' | 'acoustic-curve' | 'usb-topology' | 'display-matrix' | 'cable-spec';
  imageAlt: BilingualText;
  imageCaption?: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  summary: BilingualText;
  publishedDate: BilingualText;
  updatedDate?: BilingualText;
  readingTimeMinutes: number;
  author: string;
  authorId?: string;
  statusNote?: BilingualText;
  references?: ReferenceItem[];
  tags: string[];
  sections: ArticleSection[];
}

export interface KeyboardLayoutSpec {
  id: '60' | '65' | '75' | 'tkl' | 'full';
  label: string;
  typicalKeyRange: string;
  relativeWidthPercent: number;
  hasFunctionRow: boolean;
  hasArrowKeys: boolean;
  hasNavCluster: boolean;
  hasNumpad: boolean;
  bestFor: BilingualText;
  tradeOff: BilingualText;
  rows: { keys: { label: string; width: number; group: 'alpha' | 'mod' | 'fn' | 'arrow' | 'nav' | 'num' }[] }[];
}

export interface SwitchTypeSpec {
  id: 'linear' | 'tactile' | 'clicky';
  name: BilingualText;
  mechanism: BilingualText;
  feelProfile: BilingualText;
  soundProfile: BilingualText;
  typicalUse: BilingualText;
  actuationPlaceholder: BilingualText;
  forceCurvePath: string;
}

export interface KeycapMaterialSpec {
  material: string;
  fullName: BilingualText;
  surfaceFeel: BilingualText;
  wearResistance: BilingualText;
  acousticTendency: BilingualText;
  legendMethods: BilingualText;
  evidence: EvidenceType;
}

export interface ConnectivitySpec {
  mode: BilingualText;
  mechanism: BilingualText;
  strengths: BilingualText;
  constraints: BilingualText;
  evidence: EvidenceType;
}

export interface ComparisonSpecField {
  key: string;
  label: BilingualText;
}

export interface ComparisonSpecGroup {
  id: string;
  title: BilingualText;
  fields: ComparisonSpecField[];
}

export type ProductDataStatus = 'verified' | 'partial' | 'demo';

export interface ProductSource {
  field: string;
  url: string;
  sourceName: string;
  verifiedAt: string; // Ngày thực tế kiểm tra nguồn (YYYY-MM-DD)
}

export interface ProductVerification {
  modelCode: string;
  dataStatus: ProductDataStatus;
  sources: ProductSource[];
  verificationNote?: BilingualText;
  skuStatusNote?: BilingualText;
}

export interface ProductImageSource {
  sourceName: string;
  sourceUrl: string;
  licenseNote: BilingualText;
  verifiedAt: string; // Ngày thực tế kiểm tra ảnh và nguồn (YYYY-MM-DD)
}

export interface ComparisonProduct {
  id: string;
  name: BilingualText;
  brand: BilingualText;
  modelCode?: string;
  category: ReviewCategory;
  dataStatus: ProductDataStatus;
  verification?: ProductVerification;
  image?: string;
  imageSource?: ProductImageSource;
  diagramType?: Article['diagramType'];
  imageAlt: BilingualText;
  summary: BilingualText;
  specs: Record<string, BilingualText | null>;
  features: BilingualText[];
  advantages: BilingualText[];
  limitations: BilingualText[];
  targetUser: BilingualText;
  editorialFocus: BilingualText;
}
