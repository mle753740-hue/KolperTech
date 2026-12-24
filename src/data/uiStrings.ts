import type { EvidenceType, Language, ReviewCategory } from './types';

export const BRAND_NAME = 'Vernier';

export const PUBLICATION_EMAIL = 'editorial@vernierjournal.example';

export const UI_STRINGS = {
  tagline: {
    en: 'Technology, examined. Choices, understood.',
    vi: 'Công nghệ được phân tích. Lựa chọn được thấu hiểu.',
  },
  nav: {
    home: { en: 'Home', vi: 'Trang chủ' },
    reviews: { en: 'Reviews', vi: 'Đánh giá' },
    insights: { en: 'Insights', vi: 'Kiến thức' },
    about: { en: 'About', vi: 'Giới thiệu' },
    contact: { en: 'Contact', vi: 'Liên hệ' },
    openMenu: { en: 'Open navigation menu', vi: 'Mở menu điều hướng' },
    closeMenu: { en: 'Close navigation menu', vi: 'Đóng menu điều hướng' },
    switchLanguage: { en: 'Switch language', vi: 'Chuyển ngôn ngữ' },
  },
  categories: {
    all: { en: 'All', vi: 'Tất cả' },
    keyboards: { en: 'Keyboards', vi: 'Bàn phím' },
    mice: { en: 'Mice', vi: 'Chuột' },
    headphones: { en: 'Headphones', vi: 'Tai nghe' },
    smartphones: { en: 'Smartphones', vi: 'Điện thoại' },
    laptops: { en: 'Laptops', vi: 'Máy tính xách tay' },
    accessories: { en: 'Accessories', vi: 'Phụ kiện' },
  } as Record<'all' | ReviewCategory, { en: string; vi: string }>,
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
    resultsCount: {
      en: (count: number) => `${count} ${count === 1 ? 'article' : 'articles'}`,
      vi: (count: number) => `${count} bài viết`,
    },
    contentsTitle: { en: 'In this article', vi: 'Mục lục bài viết' },
    evidenceLegendTitle: { en: 'Evidence standard', vi: 'Tiêu chuẩn dẫn chứng' },
    relatedTitle: { en: 'Continue reading', vi: 'Đọc tiếp' },
    specColumn: { en: 'Attribute', vi: 'Hạng mục' },
    valueColumn: { en: 'Value / Status', vi: 'Giá trị / Trạng thái' },
    basisColumn: { en: 'Source basis', vi: 'Cơ sở nguồn' },
    advantagesTitle: { en: 'Advantages', vi: 'Ưu điểm' },
    limitationsTitle: { en: 'Limitations', vi: 'Hạn chế' },
  },
  home: {
    featuredEyebrow: { en: 'Featured Editorial Monograph', vi: 'Chuyên đề biên tập nổi bật' },
    manifestoTitle: {
      en: 'Clear, evidence-based technology journalism without the noise.',
      vi: 'Báo chí công nghệ rõ ràng, dựa trên bằng chứng và không chạy theo sự phô trương.',
    },
    manifestoBody: {
      en: 'Modern product marketing buries practical differences under superlatives and spec sheets. Vernier separates manufacturer claims, established engineering research, direct hands-on observations, and editorial analysis—so you can judge every trade-off for yourself.',
      vi: 'Quảng cáo hiện đại thường che lấp những khác biệt thực tế bằng lời lẽ phóng đại và thông số dày đặc. Vernier tách bạch rõ tuyên bố của nhà sản xuất, nghiên cứu kỹ thuật độc lập, quan sát thực tế và phân tích biên tập—để bạn tự đánh giá mọi sự đánh đổi.',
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
    eyebrow: { en: 'About Vernier', vi: 'Về Vernier' },
    title: {
      en: 'Independent analysis built for long-term clarity.',
      vi: 'Phân tích độc lập hướng tới sự rõ ràng bền vững.',
    },
    intro: {
      en: 'Vernier is an independent bilingual technology publication created as a calm counterpoint to hurried spec dumps and affiliate-driven product rankings. Our name comes from the vernier scale—a simple mechanical instrument designed to make careful measurement legible.',
      vi: 'Vernier là ấn phẩm công nghệ song ngữ độc lập, ra đời như một khoảng lặng trước làn sóng điểm tin vội vàng và bảng xếp hạng chạy theo hoa hồng. Tên gọi bắt nguồn từ thước du xích (vernier)—một dụng cụ cơ khí đơn giản giúp việc đo đạc chính xác trở nên dễ đọc.',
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
      en: 'This initial edition establishes Vernier’s editorial architecture and its first project template covering mechanical keyboards. Specific product reviews use clearly labeled placeholder entries ready to be replaced as review units are examined directly.',
      vi: 'Phiên bản đầu tiên này thiết lập kiến trúc biên tập của Vernier và chuyên đề khung đầu tiên về bàn phím cơ. Các mục dành cho sản phẩm cụ thể sử dụng chỗ giữ chỗ được đánh dấu rõ ràng, sẵn sàng cập nhật khi có thiết bị thực tế.',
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
        en: 'Thank you for writing to Vernier. In this static portfolio edition, your message has been previewed below rather than transmitted.',
        vi: 'Cảm ơn bạn đã liên hệ với Vernier. Ở phiên bản tĩnh này, nội dung tin nhắn được hiển thị xem trước ngay bên dưới thay vì gửi qua máy chủ.',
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
      en: 'Vernier Journal. All rights reserved.',
      vi: 'Vernier Journal. Bảo lưu mọi quyền.',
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
  },
};

export function formatCategoryLabel(category: 'all' | ReviewCategory, lang: Language): string {
  return UI_STRINGS.categories[category][lang];
}
