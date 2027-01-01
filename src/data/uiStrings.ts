import type {
  ArticleCategory,
  EvaluationBasis,
  EvaluationCriterion,
  EvidenceType,
  Language,
  ReferenceSourceType,
  ReviewCategory,
} from './types';

export const BRAND_NAME = 'Kolper';

export const PUBLICATION_EMAIL = '[contact-email-placeholder]';

export const UI_STRINGS = {
  siteTitleSuffix: {
    en: 'Independent Technology Editorial & Product Comparison',
    vi: 'Nền tảng Biên tập & So sánh Công nghệ Độc lập',
  },
  nav: {
    home: { en: 'Home', vi: 'Trang chủ' },
    reviews: { en: 'Reviews', vi: 'Đánh giá' },
    insights: { en: 'Insights', vi: 'Kiến thức' },
    compare: { en: 'Compare', vi: 'So sánh' },
    about: { en: 'About', vi: 'Giới thiệu' },
    contact: { en: 'Contact', vi: 'Liên hệ' },
    openMenu: { en: 'Open navigation menu', vi: 'Mở menu điều hướng' },
    closeMenu: { en: 'Close navigation menu', vi: 'Đóng menu điều hướng' },
    switchLanguage: { en: 'Switch language', vi: 'Chuyển ngôn ngữ' },
  },
  categories: {
    all: { en: 'All', vi: 'Tất cả' },
    laptops: { en: 'Laptops', vi: 'Laptop' },
    smartphones: { en: 'Smartphones', vi: 'Điện thoại' },
    headphones: { en: 'Headphones & Earbuds', vi: 'Tai nghe & Earbuds' },
    keyboards: { en: 'Keyboards', vi: 'Bàn phím' },
  } as Record<'all' | ReviewCategory, { en: string; vi: string }>,
  articleTopics: {
    laptops: { en: 'Laptops', vi: 'Laptop' },
    smartphones: { en: 'Smartphones', vi: 'Điện thoại' },
    headphones: { en: 'Headphones & Earbuds', vi: 'Tai nghe & Earbuds' },
    keyboards: { en: 'Keyboards', vi: 'Bàn phím' },
    general: { en: 'General Tech', vi: 'Công nghệ chung' },
  } as Record<ArticleCategory, { en: string; vi: string }>,
  kinds: {
    review: { en: 'Review', vi: 'Đánh giá' },
    insight: { en: 'Tech Insight', vi: 'Kiến thức công nghệ' },
    guide: { en: 'Buying Guide', vi: 'Hướng dẫn chọn mua' },
  },
  evidence: {
    verified: {
      label: { en: 'Verified specification', vi: 'Thông số xác minh' },
      short: { en: 'Verified spec', vi: 'Thông số NSX' },
      desc: {
        en: 'Confirmed directly from official manufacturer documentation or standards.',
        vi: 'Được xác nhận trực tiếp từ tài liệu chính thức của nhà sản xuất hoặc tiêu chuẩn kỹ thuật.',
      },
    },
    research: {
      label: { en: 'Independent research', vi: 'Nghiên cứu độc lập' },
      short: { en: 'Research', vi: 'Nghiên cứu' },
      desc: {
        en: 'Grounded in established hardware engineering principles and third-party technical literature.',
        vi: 'Dựa trên nguyên lý kỹ thuật phần cứng đã được kiểm chứng và tài liệu kỹ thuật bên thứ ba.',
      },
    },
    tested: {
      label: { en: 'Direct observation', vi: 'Quan sát thực tế' },
      short: { en: 'Test placeholder', vi: 'Chờ đo thực tế' },
      desc: {
        en: 'Reserved strictly for hands-on evaluations. Unverified slots remain clearly marked as placeholders.',
        vi: 'Dành riêng cho trải nghiệm cầm tay thực tế. Các mục chưa có thiết bị mẫu được đánh dấu rõ ràng.',
      },
    },
    analysis: {
      label: { en: 'Editorial analysis', vi: 'Phân tích biên tập' },
      short: { en: 'Analysis', vi: 'Phân tích' },
      desc: {
        en: 'Structured evaluation of practical trade-offs, usability, and audience fit.',
        vi: 'Tổng hợp khách quan về sự đánh đổi thực tiễn, tính tiện dụng và nhóm người dùng phù hợp.',
      },
    },
  } as Record<
    EvidenceType,
    {
      label: { en: string; vi: string };
      short: { en: string; vi: string };
      desc: { en: string; vi: string };
    }
  >,
  common: {
    minRead: { en: 'min read', vi: 'phút đọc' },
    readArticle: { en: 'Read article', vi: 'Đọc bài viết' },
    readGuide: { en: 'Read the guide', vi: 'Đọc bài hướng dẫn' },
    viewAllReviews: { en: 'All reviews', vi: 'Xem tất cả đánh giá' },
    viewAllInsights: { en: 'All insights', vi: 'Xem tất cả bài viết' },
    backToReviews: { en: 'Back to Reviews', vi: 'Quay lại trang Đánh giá' },
    backToInsights: { en: 'Back to Tech Insights', vi: 'Quay lại trang Kiến thức' },
    backToHome: { en: 'Back to Home', vi: 'Quay lại Trang chủ' },
    searchPlaceholder: {
      en: 'Search articles, topics, or terms…',
      vi: 'Tìm bài viết, chủ đề hoặc thuật ngữ…',
    },
    clearFilters: { en: 'Clear search & filters', vi: 'Xóa bộ lọc & tìm kiếm' },
    noResultsTitle: { en: 'No matching articles found', vi: 'Không tìm thấy bài viết phù hợp' },
    noResultsBody: {
      en: 'Try adjusting your search query or switching to another category.',
      vi: 'Hãy thử từ khóa khác hoặc chọn lại danh mục sản phẩm.',
    },
    templateLabel: { en: 'Editorial Reference Template', vi: 'Khung biên tập tham chiếu' },
    copyEmail: { en: 'Copy email address', vi: 'Sao chép địa chỉ email' },
    emailCopied: { en: 'Email copied to clipboard', vi: 'Đã sao chép địa chỉ email' },
    emailCopyFailed: {
      en: 'Unable to copy email automatically',
      vi: 'Không thể tự động sao chép địa chỉ email',
    },
    resultsCount: {
      en: (count: number) => `${count} ${count === 1 ? 'article' : 'articles'}`,
      vi: (count: number) => `${count} bài viết`,
    },
    contentsTitle: { en: 'In this article', vi: 'Mục lục bài viết' },
    onThisPage: { en: 'On this page', vi: 'Trên trang này' },
    evidenceLegendTitle: { en: 'Evidence standard', vi: 'Tiêu chuẩn dẫn chứng' },
    relatedTitle: { en: 'Continue reading', vi: 'Đọc tiếp' },
    previousArticle: { en: 'Previous', vi: 'Bài trước' },
    nextArticle: { en: 'Next', vi: 'Bài tiếp theo' },
    backToTop: { en: 'Back to top', vi: 'Lên đầu trang' },
    tableScrollHint: {
      en: 'Scroll horizontally to view the full table',
      vi: 'Vuốt ngang để xem toàn bộ bảng',
    },
    articleNotFoundTitle: { en: 'Article not found', vi: 'Không tìm thấy bài viết' },
    articleNotFoundBody: {
      en: 'The link may be incomplete or the article slug does not match a published entry in this edition.',
      vi: 'Liên kết có thể chưa đầy đủ hoặc đường dẫn bài viết không khớp với nội dung nào trong ấn bản này.',
    },
    specColumn: { en: 'Attribute', vi: 'Hạng mục' },
    valueColumn: { en: 'Value / Status', vi: 'Giá trị / Trạng thái' },
    basisColumn: { en: 'Source basis', vi: 'Cơ sở nguồn' },
    advantagesTitle: { en: 'Advantages', vi: 'Ưu điểm' },
    limitationsTitle: { en: 'Limitations', vi: 'Hạn chế' },
  },
  home: {
    heroEdition: {
      en: 'Independent Technology Editorial · Bilingual EN / VI',
      vi: 'Ấn phẩm Công nghệ Độc lập · Song ngữ EN / VI',
    },
    heroDescription: {
      en: 'Measured product examinations, clear hardware fundamentals, and structured comparisons—stripped of marketing noise.',
      vi: 'Phân tích sản phẩm chừng mực, kiến thức phần cứng rõ ràng và so sánh có cấu trúc—loại bỏ mọi sự phô trương quảng cáo.',
    },
    heroPrimaryCta: {
      en: 'Explore Reviews',
      vi: 'Khám phá Đánh giá',
    },
    heroSecondaryCta: {
      en: 'Compare Products',
      vi: 'So sánh sản phẩm',
    },
    heroMediaCaption: {
      en: 'Precision hardware · Study in obsidian & platinum',
      vi: 'Phần cứng chính xác · Sắc đen than & bạc Platinum',
    },
    featuredEyebrow: { en: 'Featured Editorial Monograph', vi: 'Chuyên đề biên tập nổi bật' },
    latestSectionEyebrow: { en: 'Recent Dispatches', vi: 'Bài viết mới nhất' },
    latestSectionTitle: { en: 'Latest articles', vi: 'Bài viết mới' },
    latestSectionSub: {
      en: 'A calm mix of product examinations, hardware primers, and structured buying frameworks.',
      vi: 'Sự kết hợp giữa bài đánh giá sản phẩm, kiến thức phần cứng nền tảng và khung chọn mua thực tế.',
    },
    featuredProductsEyebrow: {
      en: 'Verified Hardware Profiles',
      vi: 'Hồ sơ sản phẩm xác minh',
    },
    featuredProductsTitle: {
      en: 'Product discovery',
      vi: 'Khám phá sản phẩm',
    },
    featuredProductsSub: {
      en: 'Real laptop models with official manufacturer imagery and verified specifications—ready to compare side by side.',
      vi: 'Các mẫu laptop thực tế với hình ảnh và thông số chính thức từ hãng—sẵn sàng đối chiếu trực tiếp.',
    },
    featuredProductsAllCta: {
      en: 'View all 10 laptops',
      vi: 'Xem tất cả 10 laptop',
    },
    compareAction: {
      en: 'Compare',
      vi: 'So sánh',
    },
    openInCompare: {
      en: 'View specs',
      vi: 'Xem thông số',
    },
    specLabels: {
      cpu: { en: 'CPU', vi: 'CPU' },
      display: { en: 'Display', vi: 'Màn hình' },
      weight: { en: 'Weight', vi: 'Trọng lượng' },
    },
    discoveryEyebrow: { en: 'Coverage Index', vi: 'Danh mục thiết bị' },
    discoveryTitle: { en: 'Explore categories', vi: 'Khám phá danh mục' },
    discoverySub: {
      en: 'Four core hardware categories examined with tailored evaluation criteria.',
      vi: 'Bốn nhóm thiết bị cốt lõi được phân tích theo hệ tiêu chí riêng biệt.',
    },
    discoveryBrowseAction: { en: 'Browse category', vi: 'Xem danh mục' },
    discoveryHints: {
      laptops: {
        en: 'Thermals, portability, ports & upgrade paths.',
        vi: 'Tản nhiệt, di động, cổng kết nối & nâng cấp.',
      },
      smartphones: {
        en: 'Optics, display restraint, software lifespan & repair.',
        vi: 'Quang học, hiển thị, vòng đời phần mềm & sửa chữa.',
      },
      headphones: {
        en: 'Over-ear, on-ear, in-ear, TWS & wired acoustics.',
        vi: 'Thiết kế chụp tai, nhét tai, TWS, độ êm & bảo trì.',
      },
      keyboards: {
        en: 'Mechanical, low-profile, wireless & wired typing.',
        vi: 'Cơ, low-profile, không dây, layout, switch & âm học.',
      },
    } as Record<ReviewCategory, { en: string; vi: string }>,
    comparisonEyebrow: { en: 'Product Intelligence', vi: 'Công cụ đối chiếu' },
    comparisonTitle: {
      en: 'Compare specifications with quiet precision.',
      vi: 'So sánh thông số với sự chính xác điềm tĩnh.',
    },
    comparisonBody: {
      en: 'Place up to three profiles side by side within the same category. Differing attributes surface cleanly while unverified fields remain honestly marked.',
      vi: 'Đặt tối đa ba mẫu cùng chuyên mục cạnh nhau. Điểm khác biệt nổi bật nhẹ nhàng, còn thông số chưa xác thực luôn được đánh dấu minh bạch.',
    },
    comparisonCta: {
      en: 'Open Product Comparison',
      vi: 'Mở trang So sánh',
    },
    comparisonPreviewNote: {
      en: 'Preview · Official manufacturer specs (verified)',
      vi: 'Xem trước · Thông số chính thức từ hãng (đã xác minh)',
    },
    comparisonOpenPair: {
      en: 'View full matrix',
      vi: 'Xem bảng đầy đủ',
    },
    aboutEyebrow: { en: 'About Kolper', vi: 'Về Kolper' },
    manifestoTitle: {
      en: 'Clear, evidence-based technology journalism without the noise.',
      vi: 'Báo chí công nghệ rõ ràng, dựa trên bằng chứng và không chạy theo sự phô trương.',
    },
    manifestoBody: {
      en: 'Modern product marketing buries practical differences under superlatives and spec sheets. Kolper separates manufacturer claims, established engineering research, direct hands-on observations, and editorial analysis—so you can judge every trade-off for yourself.',
      vi: 'Quảng cáo hiện đại thường che lấp những khác biệt thực tế bằng lời lẽ phóng đại và thông số dày đặc. Kolper tách bạch rõ tuyên bố của nhà sản xuất, nghiên cứu kỹ thuật độc lập, quan sát thực tế và phân tích biên tập—để bạn tự đánh giá mọi sự đánh đổi.',
    },
    latestReviewsTitle: { en: 'Latest reviews & frameworks', vi: 'Đánh giá & khung tham chiếu mới' },
    latestReviewsSub: {
      en: 'Structured product examinations and open review templates across everyday hardware.',
      vi: 'Các bài phân tích sản phẩm có cấu trúc và khung đánh giá chuẩn cho thiết bị thường nhật.',
    },
    insightsTitle: { en: 'Technology insights', vi: 'Kiến thức công nghệ nền tảng' },
    insightsSub: {
      en: 'Plain-language guides to specifications, hardware architecture, and physical mechanics.',
      vi: 'Giải thích dễ hiểu về thông số kỹ thuật, kiến trúc phần cứng và nguyên lý hoạt động.',
    },
    guidesTitle: { en: 'Buying guides', vi: 'Hướng dẫn chọn mua' },
    guidesSub: {
      en: 'Decision frameworks built around real workloads, ergonomics, and longevity.',
      vi: 'Khung ra quyết định tập trung vào nhu cầu thực tế, công thái học và độ bền lâu dài.',
    },
    guidesCta: { en: 'Explore methodology', vi: 'Tìm hiểu phương pháp' },
  },
  reviews: {
    eyebrow: { en: 'Product Reviews', vi: 'Đánh giá sản phẩm' },
    title: {
      en: 'Structured examinations of everyday tools.',
      vi: 'Phân tích có cấu trúc cho những thiết bị thường nhật.',
    },
    description: {
      en: 'Every review follows a transparent nine-section framework. Where a physical unit has not yet been measured, fields are explicitly marked as placeholders rather than estimated.',
      vi: 'Mỗi bài đánh giá tuân thủ khung chín phần minh bạch. Với các thiết bị chưa qua đo kiểm trực tiếp, thông số chưa có sẽ được đánh dấu rõ ràng thay vì suy đoán.',
    },
  },
  insights: {
    eyebrow: { en: 'Tech Insights', vi: 'Kiến thức công nghệ' },
    title: {
      en: 'How specifications translate into daily use.',
      vi: 'Thông số kỹ thuật ảnh hưởng ra sao đến trải nghiệm thực tế.',
    },
    description: {
      en: 'Reference essays explaining core hardware concepts in calm, accessible prose—no engineering degree required.',
      vi: 'Các bài viết nền tảng giải thích khái niệm phần cứng cốt lõi bằng ngôn ngữ điềm tĩnh, dễ tiếp cận.',
    },
    allTopics: { en: 'All topics', vi: 'Mọi chủ đề' },
  },
  about: {
    eyebrow: { en: 'About Kolper', vi: 'Về Kolper' },
    title: {
      en: 'Independent analysis built for long-term clarity.',
      vi: 'Phân tích độc lập hướng tới sự rõ ràng bền vững.',
    },
    intro: {
      en: 'Kolper is an independent bilingual technology publication created as a calm counterpoint to hurried spec dumps and affiliate-driven product rankings. Every article is structured to make trade-offs, hardware fundamentals, and evidence sources legible at a glance.',
      vi: 'Kolper là ấn phẩm công nghệ song ngữ độc lập, ra đời như một khoảng lặng trước làn sóng điểm tin vội vàng và bảng xếp hạng chạy theo hoa hồng. Mỗi bài viết đều được cấu trúc rõ ràng để người đọc dễ dàng cân nhắc sự đánh đổi, nguyên lý phần cứng và cơ sở nguồn tin.',
    },
    philosophyTitle: { en: 'Editorial principles', vi: 'Nguyên tắc biên tập' },
    principles: [
      {
        index: '01',
        title: { en: 'Zero fabricated data', vi: 'Không bịa đặt dữ liệu' },
        body: {
          en: 'We never invent benchmark numbers, prices, battery runtimes, or personal anecdotes. Unknown values remain visibly marked until verified from primary documentation or direct testing.',
          vi: 'Chúng tôi tuyệt đối không tự tạo số liệu đo kiểm, giá bán, thời lượng pin hay trải nghiệm cá nhân. Các giá trị chưa xác thực sẽ luôn được đánh dấu rõ cho tới khi có nguồn gốc chính thức.',
        },
      },
      {
        index: '02',
        title: { en: 'Readable without oversimplifying', vi: 'Dễ hiểu nhưng không hời hợt' },
        body: {
          en: 'Technical terms are explained when introduced, preserving engineering accuracy while staying welcoming to curious general readers.',
          vi: 'Thuật ngữ chuyên môn được giải thích ngay khi xuất hiện, giữ trọn tính chính xác kỹ thuật nhưng vẫn thân thiện với người đọc phổ thông.',
        },
      },
      {
        index: '03',
        title: { en: 'Evidence separation', vi: 'Tách bạch cơ sở bằng chứng' },
        body: {
          en: 'Every major claim and table entry states whether it comes from verified manufacturer specs, independent research, direct hands-on observation, or editorial analysis.',
          vi: 'Mỗi nhận định quan trọng và dòng thông số đều nêu rõ xuất xứ: thông số nhà sản xuất, nghiên cứu độc lập, quan sát thực tế hay phân tích biên tập.',
        },
      },
      {
        index: '04',
        title: { en: 'Parity across English and Vietnamese', vi: 'Chất lượng tương đương Anh – Việt' },
        body: {
          en: 'Both editions are written as natural editorial publications rather than literal word-for-word machine fragments.',
          vi: 'Cả hai phiên bản đều được biên tập tự nhiên, trọn vẹn về ngữ nghĩa thay vì chỉ dịch thô từng cụm từ rời rạc.',
        },
      },
    ],
    taxonomyTitle: { en: 'How we classify information', vi: 'Cách chúng tôi phân loại thông tin' },
    taxonomyBody: {
      en: 'Inside every review and technical monograph, statements carry one of four quiet classifications so you can immediately weigh reliability.',
      vi: 'Trong mỗi bài đánh giá và chuyên đề kỹ thuật, các nhận định được gắn một trong bốn phân loại để bạn chủ động cân nhắc độ tin cậy.',
    },
    templatePolicyTitle: { en: 'Transparency note on sample content', vi: 'Lưu ý minh bạch về nội dung mẫu' },
    templatePolicyBody: {
      en: 'This initial edition establishes Kolper’s editorial architecture and its first project template covering mechanical keyboards. Specific product reviews use clearly labeled placeholder entries ready to be replaced as review units are examined directly.',
      vi: 'Phiên bản đầu tiên này thiết lập kiến trúc biên tập của Kolper và chuyên đề khung đầu tiên về bàn phím cơ. Các mục dành cho sản phẩm cụ thể sử dụng chỗ giữ chỗ được đánh dấu rõ ràng, sẵn sàng cập nhật khi có thiết bị thực tế.',
    },
  },
  contact: {
    eyebrow: { en: 'Contact', vi: 'Liên hệ' },
    title: {
      en: 'Write to the editorial desk.',
      vi: 'Gửi thư tới ban biên tập.',
    },
    description: {
      en: 'Questions about a technical explanation, suggestions for future coverage, correction notes, or collaboration inquiries are welcome.',
      vi: 'Mọi câu hỏi về giải thích kỹ thuật, đề xuất chủ đề mới, phản hồi hiệu đính hoặc lời mời hợp tác đều được trân trọng tiếp nhận.',
    },
    form: {
      name: { en: 'Full name', vi: 'Họ và tên' },
      namePlaceholder: { en: 'Your name', vi: 'Tên của bạn' },
      email: { en: 'Email address', vi: 'Địa chỉ email' },
      emailPlaceholder: { en: 'you@example.com', vi: 'ban@example.com' },
      subject: { en: 'Subject', vi: 'Chủ đề' },
      subjectPlaceholder: {
        en: 'e.g., Keyboard guide suggestion or correction',
        vi: 'Ví dụ: Góp ý bài viết bàn phím cơ hoặc hiệu đính',
      },
      message: { en: 'Message', vi: 'Nội dung' },
      messagePlaceholder: {
        en: 'Share your question, context, or editorial note…',
        vi: 'Chia sẻ câu hỏi, ngữ cảnh hoặc góp ý của bạn…',
      },
      submit: { en: 'Send message', vi: 'Gửi tin nhắn' },
      sendAnother: { en: 'Send another message', vi: 'Gửi tin nhắn khác' },
      clientOnlyNote: {
        en: 'Form submissions are validated locally in this initial static edition—no personal data is transmitted to an external server or database.',
        vi: 'Biểu mẫu được kiểm tra trực tiếp trên trình duyệt ở phiên bản tĩnh ban đầu này—không có dữ liệu cá nhân nào được gửi lên máy chủ hay cơ sở dữ liệu bên ngoài.',
      },
      successTitle: {
        en: 'Message validated and recorded locally',
        vi: 'Tin nhắn đã được xác thực hợp lệ',
      },
      successBody: {
        en: 'Thank you for writing to Kolper. In this static portfolio edition, your message has been previewed below rather than transmitted.',
        vi: 'Cảm ơn bạn đã liên hệ với Kolper. Ở phiên bản tĩnh này, nội dung tin nhắn được hiển thị xem trước ngay bên dưới thay vì gửi qua máy chủ.',
      },
      errors: {
        nameRequired: { en: 'Please enter your name.', vi: 'Vui lòng nhập họ và tên.' },
        nameShort: {
          en: 'Name must be at least 2 characters.',
          vi: 'Tên cần có ít nhất 2 ký tự.',
        },
        emailRequired: { en: 'Please enter your email address.', vi: 'Vui lòng nhập địa chỉ email.' },
        emailInvalid: {
          en: 'Please enter a valid email address.',
          vi: 'Vui lòng nhập địa chỉ email hợp lệ.',
        },
        subjectRequired: { en: 'Please add a subject line.', vi: 'Vui lòng nhập chủ đề tin nhắn.' },
        messageRequired: { en: 'Please write a message.', vi: 'Vui lòng nhập nội dung tin nhắn.' },
        messageShort: {
          en: 'Please include at least 20 characters so we can understand your note.',
          vi: 'Vui lòng viết tối thiểu 20 ký tự để chúng tôi hiểu rõ góp ý của bạn.',
        },
      },
    },
    deskTitle: { en: 'Correspondence', vi: 'Kênh liên hệ' },
    responseNote: {
      en: 'We read every correction note and prioritize factual updates whenever a specification changes or a source is clarified.',
      vi: 'Chúng tôi đọc kỹ mọi phản hồi hiệu đính và ưu tiên cập nhật chính xác khi thông số hoặc nguồn tham khảo có sự thay đổi.',
    },
    topicsTitle: { en: 'Preferred topics', vi: 'Chủ đề phù hợp' },
    topics: [
      {
        en: 'Factual corrections or source updates',
        vi: 'Hiệu đính dữ liệu hoặc cập nhật nguồn tham khảo',
      },
      {
        en: 'Hardware topics you want explained clearly',
        vi: 'Đề xuất khái niệm phần cứng cần giải thích dễ hiểu',
      },
      {
        en: 'Bilingual terminology feedback (EN / VI)',
        vi: 'Góp ý thuật ngữ song ngữ Anh – Việt',
      },
      {
        en: 'Independent editorial inquiries',
        vi: 'Trao đổi và hợp tác biên tập độc lập',
      },
    ],
  },
  footer: {
    navigate: { en: 'Publication', vi: 'Chuyên mục' },
    categories: { en: 'Coverage', vi: 'Lĩnh vực' },
    connect: { en: 'Connect', vi: 'Kết nối' },
    commitment: {
      en: 'Independent editorial publication. Zero affiliate clutter. Clear separation between verified specifications, research, observation, and analysis.',
      vi: 'Ấn phẩm biên tập độc lập. Không chèn liên kết tiếp thị dày đặc. Tách bạch rõ giữa thông số xác minh, nghiên cứu, quan sát thực tế và phân tích.',
    },
    copyright: {
      en: 'Kolper. All rights reserved.',
      vi: 'Kolper. Bảo lưu mọi quyền.',
    },
    languageLabel: { en: 'Edition', vi: 'Phiên bản' },
  },
  interactive: {
    layoutExplorerTitle: {
      en: 'Interactive layout comparison',
      vi: 'So sánh trực quan các bố cục bàn phím',
    },
    layoutExplorerHint: {
      en: 'Select a form factor to compare key sections, approximate relative width, and daily trade-offs.',
      vi: 'Chọn một kích thước để đối chiếu các cụm phím, độ rộng tương đối và sự đánh đổi khi sử dụng.',
    },
    typicalKeys: { en: 'Typical key count', vi: 'Số phím phổ biến' },
    relativeWidth: { en: 'Width ratio vs. Full-size', vi: 'Tỷ lệ độ rộng so với Full-size' },
    includedClusters: { en: 'Physical clusters included', vi: 'Các cụm phím hiện diện' },
    fnRow: { en: 'Function row (F1–F12)', vi: 'Hàng phím chức năng (F1–F12)' },
    arrowCluster: { en: 'Dedicated arrows', vi: 'Cụm phím mũi tên riêng' },
    navCluster: { en: 'Navigation cluster', vi: 'Cụm điều hướng (Ins/Del/PgUp)' },
    numpad: { en: 'Numeric keypad', vi: 'Cụm phím số (Numpad)' },
    included: { en: 'Included', vi: 'Có' },
    omitted: { en: 'Layer / Omitted', vi: 'Tích hợp lớp / Lược bỏ' },
    bestFor: { en: 'Best suited for', vi: 'Phù hợp nhất cho' },
    keyTradeOff: { en: 'Primary trade-off', vi: 'Đánh đổi chính' },
    switchDiagramNote: {
      en: 'Conceptual force-travel profiles illustrating tactile feedback geometry only—exact operating forces vary by individual switch model and must be checked against manufacturer datasheets.',
      vi: 'Đồ thị lực – hành trình mang tính minh họa nguyên lý phản hồi cơ học—lực nhấn thực tế thay đổi theo từng dòng switch và cần đối chiếu tài liệu từ nhà sản xuất.',
    },
    travelLabel: { en: 'Travel →', vi: 'Hành trình →' },
    forceLabel: { en: 'Force ↑', vi: 'Lực nhấn ↑' },
    mechanismLabel: { en: 'Mechanism', vi: 'Cơ chế' },
    feelLabel: { en: 'Tactile feel', vi: 'Cảm giác nhấn' },
    soundLabel: { en: 'Acoustic character', vi: 'Đặc tính âm thanh' },
    useLabel: { en: 'Common scenarios', vi: 'Tình huống phổ biến' },
    actuationLabel: { en: 'Operating force slot', vi: 'Mục thông số lực nhấn' },
    layoutTabsLabel: { en: 'Keyboard layout sizes', vi: 'Kích thước bố cục bàn phím' },
    switchTabsLabel: { en: 'Mechanical switch types', vi: 'Các loại switch cơ học' },
  },
  credibility: {
    publishedLabel: { en: 'Published', vi: 'Xuất bản' },
    updatedLabel: { en: 'Updated', vi: 'Cập nhật' },
    authorSectionTitle: { en: 'Authorship', vi: 'Tác giả & biên tập' },
    aboutAuthorsTitle: { en: 'Authorship & Editorial Identity', vi: 'Tác giả & danh nghĩa biên tập' },
    aboutAuthorsIntro: {
      en: 'Kolper currently publishes under a single institutional byline. No fictional reviewers or unverified personal credentials are used.',
      vi: 'Kolper hiện xuất bản dưới một danh nghĩa biên tập chung duy nhất. Chúng tôi không sử dụng tên tác giả giả định hay hồ sơ bằng cấp chưa được kiểm chứng.',
    },
    methodologyTitle: {
      en: 'Review Methodology & Evaluation Criteria',
      vi: 'Phương pháp đánh giá & tiêu chí chuyên mục',
    },
    methodologyIntro: {
      en: 'Every category is judged against criteria relevant to how the hardware is actually used. Manufacturer specifications, independently verified findings, documented research, and subjective editorial analysis are kept visibly distinct.',
      vi: 'Mỗi nhóm sản phẩm được xem xét dựa trên các tiêu chí gắn liền với nhu cầu sử dụng thực tế. Thông số nhà sản xuất, dữ liệu kiểm chứng độc lập, nghiên cứu tài liệu và nhận định chủ quan luôn được tách bạch rõ ràng.',
    },
    methodologyLink: { en: 'View editorial methodology', vi: 'Xem phương pháp biên tập' },
    criteriaHeading: { en: 'Category-specific criteria', vi: 'Tiêu chí theo từng chuyên mục' },
    criteriaFocusLabel: { en: 'What we examine', vi: 'Nội dung xem xét' },
    criteriaBasisLabel: { en: 'Evidence expectation', vi: 'Cơ sở bằng chứng' },
    sourcesHeading: { en: 'Sources and References', vi: 'Nguồn tài liệu & tham khảo' },
    sourcesEmptyTitle: {
      en: 'No external citations attached yet',
      vi: 'Chưa gắn nguồn tham khảo bên ngoài',
    },
    sourcesEmptyBody: {
      en: 'This entry is currently maintained as an editorial template or conceptual primer. Specific manufacturer datasheets, standards, or test logs will be listed here only after direct verification.',
      vi: 'Bài viết này hiện được duy trì dưới dạng khung biên tập hoặc tài liệu khái niệm. Tài liệu nhà sản xuất, tiêu chuẩn kỹ thuật hoặc nhật ký đo kiểm sẽ chỉ được bổ sung sau khi xác minh trực tiếp.',
    },
    sourcePublisherLabel: { en: 'Publisher', vi: 'Đơn vị phát hành' },
    sourcePublishedLabel: { en: 'Date', vi: 'Ngày phát hành' },
    sourceAccessedLabel: { en: 'Checked', vi: 'Ngày kiểm tra' },
    sourceOpenExternal: { en: 'View source', vi: 'Xem nguồn' },
    sourceNewTabHint: { en: 'opens in a new tab', vi: 'mở trong tab mới' },
    sourcePlaceholderTag: { en: 'Placeholder entry', vi: 'Mục giữ chỗ' },
    evaluationLabel: { en: 'Evaluation basis', vi: 'Cơ sở đánh giá' },
    factOpinionNote: {
      en: 'Specifications and standards are kept separate from subjective editorial opinions.',
      vi: 'Thông số kỹ thuật và tiêu chuẩn luôn được tách riêng khỏi nhận định chủ quan của biên tập.',
    },
    evaluationBasis: {
      hands_on_tested: {
        short: { en: 'Hands-on tested', vi: 'Đã thử nghiệm thực tế' },
        label: { en: 'Independently tested', vi: 'Đã kiểm nghiệm độc lập' },
        desc: {
          en: 'Based on direct hands-on examination of the physical product, with observations distinguished from manufacturer specs.',
          vi: 'Dựa trên quá trình kiểm tra trực tiếp thiết bị thực tế, phân biệt rõ quan sát cá nhân với thông số từ hãng.',
        },
      },
      research_based: {
        short: { en: 'Research-based', vi: 'Dựa trên nghiên cứu' },
        label: { en: 'Research-based evaluation', vi: 'Đánh giá dựa trên nghiên cứu' },
        desc: {
          en: 'Synthesized from cited manufacturer documentation, technical standards, and independent references without claiming direct hands-on testing.',
          vi: 'Tổng hợp từ tài liệu hãng, tiêu chuẩn kỹ thuật và nguồn độc lập có trích dẫn rõ ràng mà không nhận định đã thử nghiệm cầm tay.',
        },
      },
      template: {
        short: { en: 'Template', vi: 'Khung mẫu' },
        label: { en: 'Editorial template / unverified draft', vi: 'Khung biên tập / bản nháp chưa kiểm chứng' },
        desc: {
          en: 'Structured framework or illustrative primer. Product measurements, hands-on impressions, or verified citations are pending.',
          vi: 'Khung cấu trúc hoặc bài giải thích mang tính minh họa. Số liệu thực tế, trải nghiệm cầm tay hoặc nguồn trích dẫn xác thực vẫn đang chờ bổ sung.',
        },
      },
    } as Record<
      EvaluationBasis,
      {
        short: { en: string; vi: string };
        label: { en: string; vi: string };
        desc: { en: string; vi: string };
      }
    >,
    sourceTypes: {
      manufacturer_spec: { en: 'Manufacturer specification', vi: 'Thông số nhà sản xuất' },
      technical_standard: { en: 'Technical standard', vi: 'Tiêu chuẩn kỹ thuật' },
      independent_research: { en: 'Independent research', vi: 'Nghiên cứu độc lập' },
      direct_measurement: { en: 'Direct measurement', vi: 'Đo kiểm trực tiếp' },
      placeholder: { en: 'Placeholder — pending source', vi: 'Giữ chỗ — chờ nguồn' },
    } as Record<ReferenceSourceType, { en: string; vi: string }>,
    categoryMethodology: {
      keyboards: [
        {
          label: { en: 'Layout & ergonomics', vi: 'Bố cục & công thái học' },
          focus: {
            en: 'Key count, cluster spacing, front height, typing angle, and shoulder alignment with pointing devices.',
            vi: 'Số lượng phím, khoảng cách cụm phím, độ cao cạnh trước, góc nghiêng và vị trí đặt chuột.',
          },
          basisNote: {
            en: 'Dimensions from verified spec or caliper; posture comfort noted as subjective analysis.',
            vi: 'Kích thước lấy từ thông số hoặc thước kẹp; cảm giác cổ tay ghi nhận là phân tích chủ quan.',
          },
        },
        {
          label: { en: 'Build, mounting & acoustics', vi: 'Hoàn thiện, ngàm gắn & âm học' },
          focus: {
            en: 'Enclosure material, mounting architecture, stabilizer stability on wide keys, and resonance control.',
            vi: 'Vật liệu vỏ, cấu trúc ngàm plate, độ chắc thanh cân bằng trên phím dài và khả năng kiểm soát cộng hưởng.',
          },
          basisNote: {
            en: 'Materials from official docs; sound impressions strictly reserved for hands-on sessions.',
            vi: 'Vật liệu từ tài liệu hãng; nhận xét âm thanh chỉ thực hiện khi trải nghiệm trực tiếp.',
          },
        },
        {
          label: { en: 'Switches, keycaps & repairability', vi: 'Switch, keycap & khả năng sửa chữa' },
          focus: {
            en: 'Hot-swap socket support, switch datasheet specs, plastic type, legend durability, and firmware remapping.',
            vi: 'Hỗ trợ hot-swap, thông số datasheet switch, chất liệu nhựa, độ bền ký tự và khả năng gán phím.',
          },
          basisNote: {
            en: 'Force/travel cited from switch datasheets; wear longevity grounded in materials research.',
            vi: 'Lực/hành trình trích từ tài liệu switch; độ bền bề mặt dựa trên tài liệu vật liệu.',
          },
        },
      ],
      headphones: [
        {
          label: { en: 'Acoustic design & isolation', vi: 'Thiết kế âm học & cách âm' },
          focus: {
            en: 'Open-back vs. closed-back trade-offs, sound leakage, and ambient attenuation.',
            vi: 'Đánh đổi giữa thiết kế mở và đóng, độ rò âm và khả năng hạn chế tiếng ồn xung quanh.',
          },
          basisNote: {
            en: 'Subjective listening impressions are never extrapolated from impedance or graphs alone.',
            vi: 'Cảm nhận nghe nhạc không bao giờ được suy diễn chỉ từ trở kháng hay đồ thị đáp tuyến.',
          },
        },
        {
          label: { en: 'Comfort & serviceability', vi: 'Độ thoải mái & khả năng bảo trì' },
          focus: {
            en: 'Clamping force, earpad heat buildup, cable replaceability, and headband durability.',
            vi: 'Lực kẹp, độ bí nhiệt đệm tai, dây cáp rời và độ bền quai đeo.',
          },
          basisNote: {
            en: 'Electrical ratings (Ω, dB/mW) from datasheets; wear comfort strictly from prolonged testing.',
            vi: 'Chỉ số điện (Ω, dB/mW) từ hãng; độ êm khi đeo lâu chỉ đánh giá qua thử nghiệm thực tế.',
          },
        },
      ],
      smartphones: [
        {
          label: { en: 'Optics & display fundamentals', vi: 'Quang học & hiển thị' },
          focus: {
            en: 'Sensor dimensions, optical stabilization, sustained outdoor brightness, and color restraint.',
            vi: 'Kích thước cảm biến, chống rung quang học, độ sáng duy trì ngoài trời và độ tự nhiên màu sắc.',
          },
          basisNote: {
            en: 'Hardware specs verified; no simulated camera samples or fabricated scores.',
            vi: 'Xác minh thông số phần cứng; không dùng ảnh chụp giả lập hay điểm số tự đặt.',
          },
        },
        {
          label: { en: 'Software lifespan & repair', vi: 'Vòng đời phần mềm & sửa chữa' },
          focus: {
            en: 'Documented OS/security update windows, battery replacement access, and parts availability.',
            vi: 'Thời hạn cập nhật hệ điều hành/bảo mật chính thức, khả năng thay pin và linh kiện.',
          },
          basisNote: {
            en: 'Verified against published manufacturer support and repair documentation.',
            vi: 'Đối chiếu trực tiếp từ chính sách hỗ trợ và tài liệu sửa chữa chính thức của hãng.',
          },
        },
      ],
      laptops: [
        {
          label: { en: 'Thermals, acoustics & portability', vi: 'Tản nhiệt, độ ồn & di động' },
          focus: {
            en: 'Measured weight with charger, fan pitch under steady workloads, and hinge/deck rigidity.',
            vi: 'Trọng lượng thực kèm sạc, âm sắc quạt khi tải ổn định và độ cứng bản lề/khung phím.',
          },
          basisNote: {
            en: 'No synthetic benchmark scores are published without reproducible test conditions.',
            vi: 'Không đăng điểm số benchmark nếu thiếu điều kiện đo có thể kiểm chứng lại.',
          },
        },
        {
          label: { en: 'Ports & upgradeability', vi: 'Cổng kết nối & khả năng nâng cấp' },
          focus: {
            en: 'Display/data ratings per port, soldered vs. socketed RAM/SSD, and battery serviceability.',
            vi: 'Chuẩn xuất hình/dữ liệu từng cổng, RAM/SSD hàn liền hay tháo rời và khả năng thay pin.',
          },
          basisNote: {
            en: 'Confirmed against official service manuals and specification sheets.',
            vi: 'Xác nhận dựa trên tài liệu bảo trì và bảng thông số chính thức.',
          },
        },
      ],
    } as Record<ReviewCategory, EvaluationCriterion[]>,
  },
  compare: {
    eyebrow: { en: 'Product Comparison', vi: 'So sánh sản phẩm' },
    title: {
      en: 'Side-by-side specifications, without the sales pitch.',
      vi: 'Đối chiếu thông số trực diện, không lời lẽ quảng cáo.',
    },
    description: {
      en: 'Compare up to 4 profiles within the same category. Differences are highlighted quietly, identical fields step back, and missing specifications remain clearly marked.',
      vi: 'So sánh tối đa 4 mẫu trong cùng chuyên mục. Điểm khác biệt được nhấn nhẹ, thông số giống nhau lùi lại và dữ liệu chưa có luôn được đánh dấu rõ ràng.',
    },
    demoBannerTitle: {
      en: 'Data Status & Source Transparency',
      vi: 'Minh bạch trạng thái dữ liệu & nguồn tham khảo',
    },
    demoBannerBody: {
      en: 'The Laptops category now uses 10 real manufacturer-referenced models labeled verified or partial (missing fields remain Not specified). Other categories still contain clearly labeled demo profiles. Kolper does not fabricate prices, ratings, benchmarks, or hands-on test claims.',
      vi: 'Danh mục Máy tính xách tay hiện sử dụng 10 mẫu laptop thật có mã model và nguồn chính thức, gắn nhãn Đã xác minh hoặc Một phần (trường thiếu luôn ghi Chưa ghi rõ). Các danh mục khác vẫn dùng mẫu minh họa có nhãn Demo rõ ràng. Kolper không tự tạo giá bán, điểm số, benchmark hay kết quả thử nghiệm thực tế.',
    },
    laptopsNoticeTitle: {
      en: 'Official Manufacturer Specs (Laptops)',
      vi: 'Thông số chính thức từ hãng (Laptop)',
    },
    laptopsNoticeBody: {
      en: 'Laptops reflect published manufacturer documentation only—not independent lab tests. Fields that vary by sub-SKU or could not be confirmed for the exact model code stay explicitly marked as Not specified.',
      vi: 'Dữ liệu laptop chỉ phản ánh tài liệu chính thức từ nhà sản xuất—chưa phải kết quả đo kiểm độc lập. Các thông số thay đổi theo cấu hình con hoặc chưa xác nhận được cho đúng mã model sẽ được giữ ở trạng thái Chưa ghi rõ.',
    },
    verifiedBadge: { en: 'Verified', vi: 'Đã xác minh' },
    partialBadge: { en: 'Partial', vi: 'Một phần' },
    demoBadge: { en: 'Demo', vi: 'Minh họa' },
    modelCodeLabel: { en: 'Model', vi: 'Mã model' },
    modelRow: { en: 'Model code', vi: 'Mã model' },
    sourcesHeading: { en: 'Sources & Verification', vi: 'Nguồn tham khảo & xác minh' },
    sourcesSub: {
      en: 'Official manufacturer documentation checked for each selected product. Dates indicate verification check date, not product launch date.',
      vi: 'Tài liệu chính thức từ nhà sản xuất được đối chiếu cho từng sản phẩm đang chọn. Ngày ghi nhận là ngày kiểm tra nguồn, không phải ngày ra mắt sản phẩm.',
    },
    sourcesFieldLabel: { en: 'Fields', vi: 'Thông số' },
    sourcesCheckedLabel: { en: 'Checked', vi: 'Kiểm tra' },
    sourcesEmpty: {
      en: 'Demonstration profile — no external manufacturer source attached.',
      vi: 'Mẫu minh họa — không gắn nguồn tài liệu hãng bên ngoài.',
    },
    openSource: { en: 'Open source', vi: 'Mở nguồn' },
    imagePlaceholderNote: {
      en: 'Technical placeholder (no verified official photo bundled)',
      vi: 'Hình sơ đồ giữ chỗ (chưa đính kèm ảnh chính thức)',
    },
    browseTitle: { en: 'Select products to compare', vi: 'Chọn sản phẩm để so sánh' },
    browseHint: {
      en: 'Choose up to 4 profiles from the same category.',
      vi: 'Chọn tối đa 4 mẫu trong cùng một danh mục.',
    },
    searchPlaceholder: {
      en: 'Search by name, brand, model code, or trait…',
      vi: 'Tìm theo tên, hãng, mã model hoặc đặc điểm…',
    },
    clearSearch: { en: 'Clear search', vi: 'Xóa tìm kiếm' },
    allCategories: { en: 'All categories', vi: 'Mọi danh mục' },
    addToCompare: { en: 'Add to compare', vi: 'Thêm so sánh' },
    selectedLabel: { en: 'Selected', vi: 'Đã chọn' },
    removeLabel: { en: 'Remove', vi: 'Bỏ chọn' },
    limitReached: { en: 'Limit reached (4/4)', vi: 'Đã đủ tối đa (4/4)' },
    differentCategoryHint: {
      en: 'Different category',
      vi: 'Khác danh mục',
    },
    categoryConflictTitle: {
      en: 'Comparisons are scoped to one category at a time.',
      vi: 'Mỗi bảng so sánh chỉ đối chiếu các sản phẩm cùng chuyên mục.',
    },
    categoryConflictAction: {
      en: (cat: string) => `Switch to ${cat}`,
      vi: (cat: string) => `Chuyển sang ${cat}`,
    },
    dismiss: { en: 'Dismiss', vi: 'Đóng' },
    clearComparison: { en: 'Clear comparison', vi: 'Xóa toàn bộ' },
    jumpToTable: { en: 'View table', vi: 'Xem bảng' },
    trayLabel: { en: 'Selected for comparison', vi: 'Đang chọn để so sánh' },
    selectedCount: {
      en: (count: number, max: number) => `${count} / ${max} selected`,
      vi: (count: number, max: number) => `Đã chọn ${count} / ${max}`,
    },
    productCount: {
      en: (count: number) => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
      vi: (count: number) => `${count} mẫu sản phẩm`,
    },
    noMatchesTitle: {
      en: 'No matching profiles found',
      vi: 'Không tìm thấy mẫu sản phẩm phù hợp',
    },
    noMatchesBody: {
      en: 'Try another search term or switch the category filter.',
      vi: 'Hãy thử từ khóa khác hoặc đổi bộ lọc danh mục.',
    },
    emptyTitle: {
      en: 'No products selected for comparison',
      vi: 'Chưa có sản phẩm nào trong bảng so sánh',
    },
    emptyBody: {
      en: 'Select 1 to 4 profiles from the catalog above to inspect structured specifications, differences, and editorial trade-offs.',
      vi: 'Chọn từ 1 đến 4 mẫu ở danh sách phía trên để đối chiếu thông số, điểm khác biệt và phân tích biên tập.',
    },
    loadExample: {
      en: 'Load example laptop comparison',
      vi: 'Mở ví dụ so sánh laptop',
    },
    tableHeading: { en: 'Specification Matrix', vi: 'Bảng đối chiếu thông số' },
    showDiffOnly: { en: 'Show differences only', vi: 'Chỉ hiện điểm khác biệt' },
    diffSummary: {
      en: (differing: number, identical: number) =>
        `${differing} differing · ${identical} identical`,
      vi: (differing: number, identical: number) =>
        `${differing} khác biệt · ${identical} giống nhau`,
    },
    noDiffsTitle: {
      en: 'No differing specifications under the current selection.',
      vi: 'Chưa có thông số khác biệt trong lựa chọn hiện tại.',
    },
    noDiffsBody: {
      en: 'Add a second profile in the same category or disable "Show differences only" to view every row.',
      vi: 'Thêm một mẫu khác cùng chuyên mục hoặc tắt chế độ "Chỉ hiện điểm khác biệt" để xem toàn bộ hàng.',
    },
    singleProductNote: {
      en: 'Select at least one more profile in this category to highlight side-by-side differences.',
      vi: 'Chọn thêm ít nhất một mẫu nữa trong chuyên mục này để làm nổi bật điểm khác biệt.',
    },
    diffBadge: { en: 'Differs', vi: 'Khác nhau' },
    partialMissingBadge: { en: 'Incomplete', vi: 'Chưa đủ dữ liệu' },
    notSpecified: { en: 'Not specified', vi: 'Chưa ghi rõ' },
    attributeColumn: { en: 'Specification', vi: 'Thông số' },
    overviewGroup: { en: 'Overview', vi: 'Tổng quan' },
    brandRow: { en: 'Brand / Status', vi: 'Thương hiệu / Nguồn' },
    categoryRow: { en: 'Category', vi: 'Danh mục' },
    qualitativeGroup: { en: 'Editorial Evaluation', vi: 'Đánh giá biên tập' },
    featuresRow: { en: 'Important features', vi: 'Tính năng đáng chú ý' },
    advantagesRow: { en: 'Advantages', vi: 'Ưu điểm' },
    limitationsRow: { en: 'Limitations', vi: 'Hạn chế' },
    targetUserRow: { en: 'Target user / Use case', vi: 'Đối tượng phù hợp' },
    insightsHeading: { en: 'Editorial Summary', vi: 'Tóm tắt biên tập' },
    insightsSub: {
      en: 'Structured observations derived solely from the displayed attributes—no score or objective winner is assigned.',
      vi: 'Nhận định có cấu trúc chỉ dựa trên các thông số đang hiển thị—không chấm điểm hay tuyên bố người thắng tuyệt đối.',
    },
    keyDifferencesTitle: { en: 'Most important differences', vi: 'Các khác biệt chính' },
    keyDifferencesEmpty: {
      en: 'Add at least two profiles in the same category to compare concrete differences.',
      vi: 'Hãy chọn ít nhất hai mẫu trong cùng chuyên mục để đối chiếu các khác biệt cụ thể.',
    },
    strengthsByProductTitle: {
      en: 'What each profile emphasizes',
      vi: 'Điểm mạnh nổi bật của từng mẫu',
    },
    audienceByProductTitle: {
      en: 'Who each profile may suit',
      vi: 'Nhóm người dùng phù hợp',
    },
    noWinnerNote: {
      en: 'Note: Choosing between these profiles depends on workflow priorities, budget, and direct verification of final retail specifications. Kolper does not issue unverified ratings or declare a universal winner.',
      vi: 'Lưu ý: Lựa chọn giữa các mẫu phụ thuộc vào nhu cầu thực tế, ngân sách và việc đối chiếu thông số chính thức của sản phẩm thương mại. Kolper không chấm điểm thiếu kiểm chứng hay chọn một mẫu chiến thắng cho mọi người.',
    },
    scrollCue: {
      en: 'Scroll horizontally to compare all columns',
      vi: 'Vuốt ngang để xem đầy đủ các cột',
    },
    imageSourceLabel: {
      en: 'Image source',
      vi: 'Nguồn hình ảnh',
    },
    imageSourcePending: {
      en: 'Official product image unavailable — using technical placeholder diagram.',
      vi: 'Chưa trích xuất được ảnh chính thức — đang dùng sơ đồ kỹ thuật giữ chỗ.',
    },
  },
};

export function formatCategoryLabel(category: 'all' | ReviewCategory, lang: Language): string {
  return UI_STRINGS.categories[category][lang];
}
