import type { ComparisonProduct, ComparisonSpecGroup, ReviewCategory } from './types';

export const DEFAULT_COMPARE_IDS: readonly string[] = [
  'lenovo-thinkpad-t14s-g6-21qx00qsth',
  'hp-omnibook-ultra-flip-14-fh0047nr',
];

export const CATEGORY_SPEC_SCHEMAS: Record<ReviewCategory, ComparisonSpecGroup[]> = {
  laptops: [
    {
      id: 'performance',
      title: { en: 'Performance & Memory', vi: 'Hiệu năng & Bộ nhớ' },
      fields: [
        { key: 'processor', label: { en: 'Processor (CPU)', vi: 'Vi xử lý (CPU)' } },
        { key: 'graphics', label: { en: 'Graphics (GPU)', vi: 'Đồ họa (GPU)' } },
        { key: 'ram', label: { en: 'RAM', vi: 'Bộ nhớ (RAM)' } },
        { key: 'storage', label: { en: 'Storage', vi: 'Lưu trữ' } },
      ],
    },
    {
      id: 'display',
      title: { en: 'Display', vi: 'Màn hình' },
      fields: [
        { key: 'displaySize', label: { en: 'Screen size', vi: 'Kích thước màn hình' } },
        { key: 'resolution', label: { en: 'Resolution', vi: 'Độ phân giải' } },
        { key: 'displayTech', label: { en: 'Panel technology', vi: 'Công nghệ màn hình' } },
        { key: 'refreshRate', label: { en: 'Refresh rate', vi: 'Tần số quét' } },
      ],
    },
    {
      id: 'power-io',
      title: { en: 'Battery, Weight & Connectivity', vi: 'Pin, Trọng lượng & Kết nối' },
      fields: [
        { key: 'battery', label: { en: 'Battery capacity', vi: 'Dung lượng pin' } },
        { key: 'weight', label: { en: 'Weight', vi: 'Trọng lượng' } },
        { key: 'connectivity', label: { en: 'Ports & connectivity', vi: 'Cổng kết nối' } },
        { key: 'os', label: { en: 'Operating system', vi: 'Hệ điều hành' } },
      ],
    },
  ],
  smartphones: [
    {
      id: 'platform',
      title: { en: 'Platform & Display', vi: 'Nền tảng & Màn hình' },
      fields: [
        { key: 'processor', label: { en: 'Processor', vi: 'Vi xử lý' } },
        { key: 'display', label: { en: 'Display', vi: 'Màn hình' } },
        { key: 'ram', label: { en: 'RAM', vi: 'RAM' } },
        { key: 'storage', label: { en: 'Storage', vi: 'Lưu trữ' } },
      ],
    },
    {
      id: 'camera-power',
      title: { en: 'Camera & Power', vi: 'Camera & Nguồn điện' },
      fields: [
        { key: 'mainCamera', label: { en: 'Main camera', vi: 'Camera chính' } },
        { key: 'battery', label: { en: 'Battery', vi: 'Pin' } },
        { key: 'charging', label: { en: 'Charging', vi: 'Sạc' } },
      ],
    },
    {
      id: 'software',
      title: { en: 'Software', vi: 'Phần mềm' },
      fields: [
        { key: 'os', label: { en: 'Operating system', vi: 'Hệ điều hành' } },
      ],
    },
  ],
  headphones: [
    {
      id: 'acoustic',
      title: { en: 'Acoustic Design', vi: 'Thiết kế âm học' },
      fields: [
        { key: 'type', label: { en: 'Type', vi: 'Kiểu thiết kế' } },
        { key: 'noiseCancellation', label: { en: 'Noise cancellation', vi: 'Chống ồn' } },
      ],
    },
    {
      id: 'audio-io',
      title: { en: 'Connectivity & Voice', vi: 'Kết nối & Đàm thoại' },
      fields: [
        { key: 'connectivity', label: { en: 'Connectivity', vi: 'Kết nối' } },
        { key: 'microphone', label: { en: 'Microphone', vi: 'Micro' } },
      ],
    },
    {
      id: 'physical',
      title: { en: 'Battery, Fit & Extras', vi: 'Pin, Trọng lượng & Tính năng' },
      fields: [
        { key: 'batteryLife', label: { en: 'Battery life', vi: 'Thời lượng pin' } },
        { key: 'weight', label: { en: 'Weight', vi: 'Trọng lượng' } },
        { key: 'specialFeatures', label: { en: 'Special features', vi: 'Tính năng đặc biệt' } },
      ],
    },
  ],
  keyboards: [
    {
      id: 'form-build',
      title: { en: 'Form Factor & Build', vi: 'Bố cục & Cấu trúc' },
      fields: [
        { key: 'layout', label: { en: 'Layout', vi: 'Bố cục' } },
        { key: 'caseMaterial', label: { en: 'Case material', vi: 'Vật liệu vỏ' } },
        { key: 'mounting', label: { en: 'Mounting style', vi: 'Kiểu ngàm gắn' } },
      ],
    },
    {
      id: 'typing-system',
      title: { en: 'Switches & Keycaps', vi: 'Switch & Keycap' },
      fields: [
        { key: 'switchOption', label: { en: 'Switch profile', vi: 'Tùy chọn switch' } },
        { key: 'hotSwap', label: { en: 'Hot-swap sockets', vi: 'Hỗ trợ hot-swap' } },
        { key: 'keycapMaterial', label: { en: 'Keycap material', vi: 'Chất liệu keycap' } },
      ],
    },
    {
      id: 'connectivity',
      title: { en: 'Connectivity & Firmware', vi: 'Kết nối & Firmware' },
      fields: [
        { key: 'connectivity', label: { en: 'Connectivity', vi: 'Kết nối' } },
        { key: 'firmware', label: { en: 'Key remapping', vi: 'Tùy biến phím' } },
      ],
    },
  ],
};

/**
 * Danh mục sản phẩm so sánh Kolper.
 * - Laptops: 10 mẫu laptop thật với mã model và nguồn chính thức từ hãng (verified / partial).
 *   Tuyệt đối không tự tạo giá bán, điểm đánh giá, benchmark hay kết quả thử nghiệm thực tế.
 * - Các danh mục còn lại: giữ nguyên mẫu minh họa (demo) để kiểm thử cấu trúc.
 */
const VERIFIED_DATE = '2026-12-27';

export const COMPARISON_PRODUCTS: ComparisonProduct[] = [
  // ---------- LAPTOPS (10 sản phẩm thật có nguồn chính thức) ----------
  {
    id: 'apple-macbook-air-13-m4-2025',
    name: {
      en: 'MacBook Air 13-inch M4 (2025)',
      vi: 'MacBook Air 13 inch M4 (2025)',
    },
    brand: { en: 'Apple', vi: 'Apple' },
    modelCode: 'Apple Support 122209',
    category: 'laptops',
    dataStatus: 'partial',
    verification: {
      modelCode: 'MacBook Air (13-inch, M4, 2025) · Doc 122209',
      dataStatus: 'partial',
      sources: [
        {
          field: 'CPU, GPU, RAM, Storage, Display, Battery, Weight, Ports',
          url: 'https://support.apple.com/vi-vn/122209',
          sourceName: 'Apple Support — Tech Specs (122209)',
          verifiedAt: VERIFIED_DATE,
        },
      ],
      verificationNote: {
        en: 'Official Apple spec sheet covers multiple GPU/RAM/SSD configurations; display refresh rate and exact pre-installed macOS build are not stated in the retrieved excerpt.',
        vi: 'Tài liệu Apple bao quát nhiều tùy chọn GPU/RAM/SSD; tần số quét và phiên bản macOS cài sẵn cụ thể chưa được nêu rõ trong trích đoạn đối chiếu.',
      },
    },
    image: 'https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/mba-13inch-15inch.png',
    imageSource: {
      sourceName: 'Apple Support — Tech Specs (122209)',
      sourceUrl: 'https://support.apple.com/en-us/122209',
      licenseNote: {
        en: 'Official manufacturer press/support asset hosted on Apple CDN (cdsassets.apple.com). Referenced for editorial identification.',
        vi: 'Ảnh sản phẩm chính thức từ trang hỗ trợ của Apple (cdsassets.apple.com), sử dụng cho mục đích nhận diện biên tập.',
      },
      verifiedAt: VERIFIED_DATE,
    },
    diagramType: 'display-matrix',
    imageAlt: {
      en: 'Front view of the Apple MacBook Air 13-inch M4 (2025) from Apple Support technical documentation.',
      vi: 'Ảnh chính diện Apple MacBook Air 13 inch M4 (2025) từ tài liệu kỹ thuật chính thức của Apple.',
    },
    summary: {
      en: 'Thin 13.6-inch Apple Silicon notebook pairing M4 10-core CPU options with fanless-class mobility and MagSafe 3 charging.',
      vi: 'Laptop 13.6 inch dùng chip Apple M4 10 nhân CPU, hướng tới tính di động cao với cổng sạc MagSafe 3 và 2 cổng Thunderbolt 4.',
    },
    specs: {
      processor: {
        en: 'Apple M4 (10-core CPU: 4P + 6E; 16-core Neural Engine)',
        vi: 'Apple M4 (CPU 10 nhân: 4P + 6E; Neural Engine 16 nhân)',
      },
      graphics: {
        en: '8-core or 10-core GPU (varies by config, hardware ray tracing)',
        vi: 'GPU 8 nhân hoặc 10 nhân (tùy cấu hình, hỗ trợ ray tracing)',
      },
      ram: {
        en: '16 GB unified memory base (configurable to 24 GB / 32 GB)',
        vi: '16 GB bộ nhớ thống nhất mặc định (tùy chọn 24 GB / 32 GB)',
      },
      storage: {
        en: '256 GB SSD base (configurable to 512 GB / 1 TB / 2 TB)',
        vi: '256 GB SSD mặc định (tùy chọn 512 GB / 1 TB / 2 TB)',
      },
      displaySize: { en: '13.6-inch (diagonal)', vi: '13.6 inch (đường chéo)' },
      resolution: { en: '2560 × 1664 (224 ppi)', vi: '2560 × 1664 (224 ppi)' },
      displayTech: {
        en: 'Liquid Retina IPS (LED-backlit, 500 nits, P3, True Tone)',
        vi: 'Liquid Retina IPS (LED nền, 500 nits, P3, True Tone)',
      },
      refreshRate: null,
      battery: {
        en: '53.8 Wh Li-polymer (up to 18h video streaming, manufacturer rated)',
        vi: '53.8 Wh Li-polymer (lên đến 18 giờ xem video, hãng công bố)',
      },
      weight: { en: '1.24 kg (2.7 lb)', vi: '1.24 kg (2.7 lb)' },
      connectivity: {
        en: 'MagSafe 3, 2× Thunderbolt 4 / USB 4 (40 Gb/s), 3.5 mm audio jack',
        vi: 'MagSafe 3, 2× Thunderbolt 4 / USB 4 (40 Gb/s), jack 3.5 mm',
      },
      os: { en: 'macOS', vi: 'macOS' },
    },
    features: [
      { en: 'Dedicated MagSafe 3 charging keeps both Thunderbolt 4 ports free', vi: 'Cổng sạc MagSafe 3 riêng biệt giữ trống cả 2 cổng Thunderbolt 4' },
      { en: '4-speaker audio system with Spatial Audio & Dolby Atmos', vi: 'Hệ thống 4 loa hỗ trợ Spatial Audio và Dolby Atmos' },
      { en: 'Backlit Magic Keyboard with Touch ID', vi: 'Bàn phím Magic Keyboard có đèn nền và Touch ID' },
    ],
    advantages: [
      { en: 'Compact 1.24 kg mass suited for daily travel', vi: 'Trọng lượng gọn nhẹ 1.24 kg phù hợp mang đi hằng ngày' },
      { en: '16 GB unified memory starting configuration', vi: 'Khởi điểm từ 16 GB bộ nhớ thống nhất' },
    ],
    limitations: [
      { en: 'No built-in HDMI or SD card slot', vi: 'Không có cổng HDMI hay khe thẻ SD tích hợp' },
      { en: 'Memory and storage are non-upgradable after purchase', vi: 'RAM và SSD không thể nâng cấp sau khi mua' },
    ],
    targetUser: {
      en: 'Writers, students, and mobile professionals working inside the macOS ecosystem.',
      vi: 'Người viết lách, sinh viên và người làm việc cơ động trong hệ sinh thái macOS.',
    },
    editorialFocus: {
      en: 'Everyday portability and Apple Silicon efficiency.',
      vi: 'Ưu tiên tính cơ động hằng ngày và hiệu quả của Apple Silicon.',
    },
  },

  {
    id: 'apple-macbook-pro-14-m4-2024',
    name: {
      en: 'MacBook Pro 14-inch M4 (2024)',
      vi: 'MacBook Pro 14 inch M4 (2024)',
    },
    brand: { en: 'Apple', vi: 'Apple' },
    modelCode: 'Apple Support 121552',
    category: 'laptops',
    dataStatus: 'partial',
    verification: {
      modelCode: 'MacBook Pro (14-inch, M4, 2024) · Doc 121552',
      dataStatus: 'partial',
      sources: [
        {
          field: 'CPU, GPU, RAM, Storage, Display, Refresh Rate, Battery, Weight, Ports',
          url: 'https://support.apple.com/vi-vn/121552',
          sourceName: 'Apple Support — Tech Specs (121552)',
          verifiedAt: VERIFIED_DATE,
        },
      ],
      verificationNote: {
        en: 'Official Apple spec sheet covers base M4 configurations (16/24/32 GB RAM, 512 GB–2 TB SSD); exact pre-installed macOS version is not tied to a single retail SKU.',
        vi: 'Tài liệu Apple bao quát các cấu hình M4 (16/24/32 GB RAM, 512 GB–2 TB SSD); phiên bản macOS cài sẵn cụ thể thay đổi theo lô máy.',
      },
    },
    image: 'https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/mbp14-m4-2024.png',
    imageSource: {
      sourceName: 'Apple Support — Tech Specs (121552)',
      sourceUrl: 'https://support.apple.com/en-us/121552',
      licenseNote: {
        en: 'Official manufacturer support asset hosted on Apple CDN (cdsassets.apple.com). Referenced for editorial identification.',
        vi: 'Ảnh sản phẩm chính thức từ trang hỗ trợ của Apple (cdsassets.apple.com), sử dụng cho mục đích nhận diện biên tập.',
      },
      verifiedAt: VERIFIED_DATE,
    },
    diagramType: 'display-matrix',
    imageAlt: {
      en: 'Front view of the Apple MacBook Pro 14-inch M4 (2024) from Apple Support technical documentation.',
      vi: 'Ảnh chính diện Apple MacBook Pro 14 inch M4 (2024) từ tài liệu kỹ thuật chính thức của Apple.',
    },
    summary: {
      en: '14.2-inch pro notebook combining a 120 Hz Liquid Retina XDR panel with three Thunderbolt 4 ports, HDMI, and SDXC.',
      vi: 'Laptop 14.2 inch trang bị màn hình Liquid Retina XDR 120 Hz, 3 cổng Thunderbolt 4, HDMI và khe thẻ SDXC.',
    },
    specs: {
      processor: {
        en: 'Apple M4 (10-core CPU: 4P + 6E; 16-core Neural Engine)',
        vi: 'Apple M4 (CPU 10 nhân: 4P + 6E; Neural Engine 16 nhân)',
      },
      graphics: {
        en: '10-core GPU (Dynamic Caching, hardware ray tracing)',
        vi: 'GPU 10 nhân (Dynamic Caching, ray tracing phần cứng)',
      },
      ram: {
        en: '16 GB, 24 GB, or 32 GB unified memory (varies by config)',
        vi: '16 GB, 24 GB hoặc 32 GB bộ nhớ thống nhất (tùy cấu hình)',
      },
      storage: {
        en: '512 GB, 1 TB, or 2 TB SSD (varies by config)',
        vi: '512 GB, 1 TB hoặc 2 TB SSD (tùy cấu hình)',
      },
      displaySize: { en: '14.2-inch (diagonal)', vi: '14.2 inch (đường chéo)' },
      resolution: { en: '3024 × 1964 (254 ppi)', vi: '3024 × 1964 (254 ppi)' },
      displayTech: {
        en: 'Liquid Retina XDR (1,000 nits sustained SDR / 1,600 nits peak HDR, P3, True Tone)',
        vi: 'Liquid Retina XDR (1.000 nits SDR / 1.600 nits đỉnh HDR, P3, True Tone)',
      },
      refreshRate: { en: 'ProMotion adaptive up to 120 Hz', vi: 'ProMotion thích ứng lên đến 120 Hz' },
      battery: {
        en: '72.4 Wh Li-polymer (up to 24h video streaming, manufacturer rated)',
        vi: '72.4 Wh Li-polymer (lên đến 24 giờ xem video, hãng công bố)',
      },
      weight: { en: '1.55 kg (3.4 lb)', vi: '1.55 kg (3.4 lb)' },
      connectivity: {
        en: '3× Thunderbolt 4 / USB 4 (40 Gb/s), HDMI, SDXC, MagSafe 3, 3.5 mm; Wi-Fi 6E, BT 5.3',
        vi: '3× Thunderbolt 4 / USB 4 (40 Gb/s), HDMI, SDXC, MagSafe 3, 3.5 mm; Wi-Fi 6E, BT 5.3',
      },
      os: { en: 'macOS', vi: 'macOS' },
    },
    features: [
      { en: '12MP Center Stage camera with Desk View support', vi: 'Camera 12MP Center Stage hỗ trợ góc nhìn bàn làm việc Desk View' },
      { en: '6-speaker sound system with force-cancelling woofers', vi: 'Hệ thống 6 loa với loa trầm khử lực' },
      { en: 'Includes native HDMI and SDXC slot', vi: 'Tích hợp sẵn cổng HDMI và khe thẻ SDXC' },
    ],
    advantages: [
      { en: 'High-luminance XDR panel with 120 Hz adaptive refresh', vi: 'Màn hình XDR độ sáng cao cùng tần số quét thích ứng 120 Hz' },
      { en: 'Substantially broader port array than MacBook Air', vi: 'Hệ thống cổng kết nối đầy đủ hơn đáng kể so với MacBook Air' },
    ],
    limitations: [
      { en: 'Heavier at 1.55 kg than ultralight 13–14" competitors', vi: 'Nặng 1.55 kg, kém gọn nhẹ hơn nhóm ultrabook 13–14 inch' },
      { en: 'No user-upgradable memory or internal storage', vi: 'Không thể nâng cấp RAM hay ổ cứng sau khi mua' },
    ],
    targetUser: {
      en: 'Developers, photographers, and editors seeking XDR display accuracy and native I/O.',
      vi: 'Lập trình viên, nhiếp ảnh gia và biên tập viên cần màn hình XDR và cổng kết nối đầy đủ.',
    },
    editorialFocus: {
      en: 'Reference-grade screen, connectivity, and 72.4 Wh battery.',
      vi: 'Trọng tâm ở màn hình XDR, cổng kết nối và pin 72.4 Wh.',
    },
  },

  {
    id: 'lenovo-thinkpad-x1-carbon-g13-21nx005wya',
    name: {
      en: 'Lenovo ThinkPad X1 Carbon Gen 13 Aura Edition',
      vi: 'Lenovo ThinkPad X1 Carbon Gen 13 Aura Edition',
    },
    brand: { en: 'Lenovo', vi: 'Lenovo' },
    modelCode: '21NX005WYA',
    category: 'laptops',
    dataStatus: 'partial',
    verification: {
      modelCode: '21NX005WYA',
      dataStatus: 'partial',
      sources: [
        {
          field: 'Model existence (21NX series)',
          url: 'https://psref.lenovo.com/Detail/ThinkPad_X1_Carbon_Gen_13_Aura_Edition?M=21NX005WYA',
          sourceName: 'Lenovo PSREF — ThinkPad X1 Carbon Gen 13 Aura Edition',
          verifiedAt: VERIFIED_DATE,
        },
      ],
      verificationNote: {
        en: 'Exact SKU sheet for 21NX005WYA could not be fully extracted from PSREF. Series-level specs (e.g., 57 Wh, ~986 g, 2.8K OLED) are intentionally NOT copied into SKU-specific fields.',
        vi: 'Không thể trích xuất đầy đủ bảng cấu hình chi tiết của riêng mã 21NX005WYA từ PSREF. Thông số cấp dòng máy (như 57 Wh, ~986 g, OLED 2.8K) không được tự động gán vào mã SKU này.',
      },
    },
    image: 'https://p2-ofp.static.pub/ShareResource/optimized/pdp/thinkpad/thinkpad-x1-series/len101t0108/lenovo-thinkpad-x1-carbon-gen-13-14-intel-hero.3e298a613b04c277.png',
    imageSource: {
      sourceName: 'Lenovo Official Product Assets (static.pub)',
      sourceUrl: 'https://psref.lenovo.com/Detail/ThinkPad_X1_Carbon_Gen_13_Aura_Edition?M=21NX005WYA',
      licenseNote: {
        en: 'Official manufacturer product render hosted on Lenovo static CDN (p2-ofp.static.pub). Referenced for editorial identification.',
        vi: 'Ảnh sản phẩm chính thức từ CDN Lenovo (p2-ofp.static.pub), sử dụng cho mục đích nhận diện biên tập.',
      },
      verifiedAt: VERIFIED_DATE,
    },
    diagramType: 'usb-topology',
    imageAlt: {
      en: 'Front view of the Lenovo ThinkPad X1 Carbon Gen 13 Aura Edition (14-inch Intel) from Lenovo official product assets.',
      vi: 'Ảnh chính diện Lenovo ThinkPad X1 Carbon Gen 13 Aura Edition từ nguồn ảnh chính thức của Lenovo.',
    },
    summary: {
      en: 'Business ultrabook model code verified within the 21NX Aura Edition family; exact SKU-level specs remain pending direct PSREF confirmation.',
      vi: 'Mã model doanh nhân thuộc dòng 21NX Aura Edition; các thông số chi tiết riêng của mã 21NX005WYA đang chờ xác minh trực tiếp trên PSREF.',
    },
    specs: {
      processor: null,
      graphics: null,
      ram: null,
      storage: null,
      displaySize: null,
      resolution: null,
      displayTech: null,
      refreshRate: null,
      battery: null,
      weight: null,
      connectivity: null,
      os: null,
    },
    features: [
      { en: 'Belongs to the ThinkPad X1 Carbon Gen 13 Aura Edition (21NX) platform', vi: 'Thuộc nền tảng ThinkPad X1 Carbon Gen 13 Aura Edition (mã 21NX)' },
    ],
    advantages: [
      { en: 'Exact SKU transparency maintained without guessing series specs', vi: 'Giữ minh bạch tuyệt đối, không suy diễn thông số chung của dòng máy cho mã SKU' },
    ],
    limitations: [
      { en: 'SKU-locked specs require direct verification on Lenovo PSREF portal before comparison scoring', vi: 'Cần tra cứu trực tiếp mã 21NX005WYA trên cổng Lenovo PSREF để bổ sung đầy đủ thông số' },
    ],
    targetUser: {
      en: 'Enterprise buyers evaluating the 21NX Aura Edition family pending exact regional SKU verification.',
      vi: 'Người dùng doanh nghiệp quan tâm dòng 21NX Aura Edition và cần đối chiếu kỹ mã vùng 21NX005WYA.',
    },
    editorialFocus: {
      en: 'Pending SKU-locked PSREF specification extraction.',
      vi: 'Đang chờ xác minh đầy đủ thông số riêng của mã 21NX005WYA.',
    },
  },

  {
    id: 'lenovo-yoga-slim-7-14q8x9-83ed0008mx',
    name: {
      en: 'Lenovo Yoga Slim 7 14Q8X9 (Yoga Slim 7x Gen 9)',
      vi: 'Lenovo Yoga Slim 7 14Q8X9 (Yoga Slim 7x Gen 9)',
    },
    brand: { en: 'Lenovo', vi: 'Lenovo' },
    modelCode: '83ED0008MX',
    category: 'laptops',
    dataStatus: 'partial',
    verification: {
      modelCode: '83ED0008MX',
      dataStatus: 'partial',
      sources: [
        {
          field: 'CPU, GPU, RAM, Storage, Display, Refresh Rate, Battery, Weight, Ports',
          url: 'https://psref.lenovo.com/Detail/Yoga_Slim_7_14Q8X9?M=83ED0008MX',
          sourceName: 'Lenovo PSREF — Yoga Slim 7 14Q8X9 (83ED0008MX)',
          verifiedAt: VERIFIED_DATE,
        },
      ],
      skuStatusNote: {
        en: 'PSREF lists model 83ED0008MX as Withdrawn (discontinued regional configuration).',
        vi: 'Lenovo PSREF ghi nhận mã 83ED0008MX ở trạng thái Withdrawn (ngừng phân phối tại khu vực).',
      },
      verificationNote: {
        en: 'Windows 11 on ARM is confirmed for the family, but exact Home vs. Pro edition for SKU 83ED0008MX was not explicitly shown in the excerpt.',
        vi: 'Hệ điều hành Windows 11 trên ARM đã xác nhận ở cấp dòng máy, nhưng chưa xác nhận rõ bản Home hay Pro cho riêng mã 83ED0008MX.',
      },
    },
    image: 'https://psrefstuff.lenovo.com/syspool/Sys/Image/Yoga/Yoga_Slim_7_14Q8X9/Compressedimage/Yoga_Slim_7_14Q8X9_CT1_01.png',
    imageSource: {
      sourceName: 'Lenovo PSREF Official Image Pool',
      sourceUrl: 'https://psref.lenovo.com/Detail/Yoga_Slim_7_14Q8X9?M=83ED0008MX',
      licenseNote: {
        en: 'Official manufacturer PSREF product photo hosted on psrefstuff.lenovo.com. Referenced for editorial identification.',
        vi: 'Ảnh sản phẩm chính thức từ kho PSREF Lenovo (psrefstuff.lenovo.com), sử dụng cho mục đích nhận diện biên tập.',
      },
      verifiedAt: VERIFIED_DATE,
    },
    diagramType: 'display-matrix',
    imageAlt: {
      en: 'Three-quarter view of the Lenovo Yoga Slim 7 14Q8X9 (Yoga Slim 7x Gen 9) from Lenovo PSREF.',
      vi: 'Ảnh góc nghiêng Lenovo Yoga Slim 7 14Q8X9 (Yoga Slim 7x Gen 9) từ tài liệu PSREF Lenovo.',
    },
    summary: {
      en: 'ARM-based Copilot+ PC pairing Snapdragon X Elite with 32 GB RAM, 1 TB SSD, and a 14.5-inch 3K 90 Hz OLED touch screen.',
      vi: 'Máy tính ARM Copilot+ kết hợp Snapdragon X Elite với 32 GB RAM, 1 TB SSD và màn hình cảm ứng OLED 14.5 inch 3K 90 Hz.',
    },
    specs: {
      processor: {
        en: 'Qualcomm Snapdragon X Elite X1E-78-100 (12C, up to 3.4 GHz, 45 TOPS NPU)',
        vi: 'Qualcomm Snapdragon X Elite X1E-78-100 (12 nhân, tối đa 3.4 GHz, NPU 45 TOPS)',
      },
      graphics: {
        en: 'Integrated Qualcomm Adreno GPU',
        vi: 'GPU tích hợp Qualcomm Adreno',
      },
      ram: {
        en: '32 GB soldered LPDDR5X-8448 (dual-channel, non-upgradable)',
        vi: '32 GB hàn liền LPDDR5X-8448 (kênh đôi, không nâng cấp)',
      },
      storage: {
        en: '1 TB M.2 2242 PCIe 4.0×4 NVMe SSD',
        vi: '1 TB SSD M.2 2242 PCIe 4.0×4 NVMe',
      },
      displaySize: { en: '14.5-inch', vi: '14.5 inch' },
      resolution: { en: '2944 × 1840 (3K)', vi: '2944 × 1840 (3K)' },
      displayTech: {
        en: 'OLED PureSight Touchscreen (500 nits typical / 1000 nits peak, 100% DCI-P3, Dolby Vision)',
        vi: 'OLED PureSight cảm ứng (500 nits / đỉnh 1000 nits, 100% DCI-P3, Dolby Vision)',
      },
      refreshRate: { en: '90 Hz', vi: '90 Hz' },
      battery: {
        en: '70 Wh Li-ion (supports Rapid Charge Express)',
        vi: '70 Wh Li-ion (hỗ trợ Rapid Charge Express)',
      },
      weight: { en: 'Starting at 1.28 kg (2.82 lbs)', vi: 'Từ 1.28 kg (2.82 lbs)' },
      connectivity: {
        en: '3× USB-C (USB4 40 Gbps, USB PD 3.1, DisplayPort 1.4)',
        vi: '3× USB-C (USB4 40 Gbps, USB PD 3.1, DisplayPort 1.4)',
      },
      os: null,
    },
    features: [
      { en: 'Qualcomm Hexagon NPU rated up to 45 TOPS (Copilot+ PC)', vi: 'NPU Qualcomm Hexagon lên đến 45 TOPS (Copilot+ PC)' },
      { en: 'High-luminance 14.5" 3K OLED touchscreen with Dolby Vision', vi: 'Màn hình cảm ứng 14.5" 3K OLED độ sáng cao hỗ trợ Dolby Vision' },
    ],
    advantages: [
      { en: '32 GB LPDDR5X and 1 TB SSD in a 1.28 kg chassis', vi: 'Trang bị sẵn 32 GB RAM và 1 TB SSD trong thân máy 1.28 kg' },
      { en: 'Three full-speed USB4 40 Gbps ports', vi: 'Có tới ba cổng USB4 40 Gbps đầy đủ tính năng' },
    ],
    limitations: [
      { en: 'Listed as Withdrawn on Lenovo PSREF for this regional SKU', vi: 'Mã 83ED0008MX đã ở trạng thái ngừng phân phối (Withdrawn) trên PSREF' },
      { en: 'No USB-A, HDMI, or 3.5 mm audio jack; ARM app compatibility varies', vi: 'Không có cổng USB-A, HDMI hoặc jack 3.5 mm; tương thích ứng dụng ARM tùy phần mềm' },
    ],
    targetUser: {
      en: 'Mobile knowledge workers comfortable with Windows on ARM and USB-C-only docks.',
      vi: 'Người làm việc di động phù hợp với nền tảng Windows on ARM và phụ kiện USB-C.',
    },
    editorialFocus: {
      en: 'ARM efficiency with 32 GB RAM and 3K OLED.',
      vi: 'Hiệu quả nền tảng ARM đi kèm 32 GB RAM và màn hình OLED 3K.',
    },
  },

  {
    id: 'asus-zenbook-s-14-ux5406aa',
    name: {
      en: 'ASUS Zenbook S 14 (UX5406AA)',
      vi: 'ASUS Zenbook S 14 (UX5406AA)',
    },
    brand: { en: 'ASUS', vi: 'ASUS' },
    modelCode: 'UX5406AA',
    category: 'laptops',
    dataStatus: 'partial',
    verification: {
      modelCode: 'UX5406AA (sub-SKU not locked)',
      dataStatus: 'partial',
      sources: [
        {
          field: 'Display, Chassis Material, Weight, Battery, Ports',
          url: 'https://www.asus.com/sg/laptops/for-home/zenbook/asus-zenbook-s-14-ux5406/techspec/',
          sourceName: 'ASUS Official Tech Specs — Zenbook S 14 (UX5406)',
          verifiedAt: VERIFIED_DATE,
        },
      ],
      verificationNote: {
        en: 'UX5406AA denotes a Series 3 platform family rather than a single retail SKU. CPU, RAM, storage, and Windows edition vary by regional sub-model.',
        vi: 'UX5406AA đại diện cho nhóm cấu hình nền tảng Series 3 chứ không phải một mã SKU bán lẻ duy nhất. CPU, RAM, SSD và bản Windows thay đổi theo phiên bản vùng.',
      },
    },
    image: 'https://dlcdnwebimgs.asus.com/gain/de3d16a9-7ad0-4e52-9e7d-d901780a0850/w800/fwebp',
    imageSource: {
      sourceName: 'ASUS Official Asset CDN (dlcdnwebimgs.asus.com)',
      sourceUrl: 'https://www.asus.com/sg/laptops/for-home/zenbook/asus-zenbook-s-14-ux5406/techspec/',
      licenseNote: {
        en: 'Official manufacturer product render hosted on ASUS CDN (dlcdnwebimgs.asus.com). Referenced for editorial identification.',
        vi: 'Ảnh sản phẩm chính thức từ CDN ASUS (dlcdnwebimgs.asus.com), sử dụng cho mục đích nhận diện biên tập.',
      },
      verifiedAt: VERIFIED_DATE,
    },
    diagramType: 'display-matrix',
    imageAlt: {
      en: 'Three-quarter view of the ASUS Zenbook S 14 (UX5406) in Scandinavian White from ASUS official assets.',
      vi: 'Ảnh góc nghiêng ASUS Zenbook S 14 (UX5406) phiên bản màu trắng từ nguồn ảnh chính thức của ASUS.',
    },
    summary: {
      en: 'Ultra-thin Ceraluminum 14-inch laptop with a 3K 120 Hz OLED display, 77 Wh battery class, and full-size HDMI 2.1.',
      vi: 'Laptop mỏng nhẹ 14 inch vỏ Ceraluminum với màn hình 3K OLED 120 Hz, pin 77 Wh và cổng HDMI 2.1 tiêu chuẩn.',
    },
    specs: {
      processor: {
        en: 'Intel Core Ultra Series 3 (e.g., Ultra 7 355 / Ultra 9 386H; varies by SKU)',
        vi: 'Intel Core Ultra Series 3 (vd: Ultra 7 355 / Ultra 9 386H; tùy mã SKU)',
      },
      graphics: {
        en: 'Intel Graphics / Intel Arc Graphics (varies by SKU)',
        vi: 'Intel Graphics / Intel Arc Graphics (tùy mã SKU)',
      },
      ram: {
        en: 'Up to 32 GB LPDDR5X on-board (varies by SKU)',
        vi: 'Lên đến 32 GB LPDDR5X hàn liền (tùy mã SKU)',
      },
      storage: {
        en: '512 GB or 1 TB M.2 NVMe PCIe SSD (varies by SKU)',
        vi: '512 GB hoặc 1 TB SSD M.2 NVMe PCIe (tùy mã SKU)',
      },
      displaySize: { en: '14.0-inch (16:10)', vi: '14.0 inch (16:10)' },
      resolution: { en: '2880 × 1800 (3K)', vi: '2880 × 1800 (3K)' },
      displayTech: {
        en: 'OLED Touchscreen (PANTONE Validated)',
        vi: 'OLED cảm ứng (đạt chuẩn PANTONE Validated)',
      },
      refreshRate: { en: '120 Hz', vi: '120 Hz' },
      battery: {
        en: '77 Wh 4-cell Li-ion (some UX5406 variants use 72 Wh)',
        vi: '77 Wh 4-cell Li-ion (một số bản UX5406 dùng pin 72 Wh)',
      },
      weight: { en: 'Approx. 1.20 kg (2.65 lbs)', vi: 'Khoảng 1.20 kg (2.65 lbs)' },
      connectivity: {
        en: '2× Thunderbolt 4 / USB4, 1× USB 3.2 Gen 2 Type-A, 1× HDMI 2.1, 3.5 mm; Wi-Fi 7',
        vi: '2× Thunderbolt 4 / USB4, 1× USB 3.2 Gen 2 Type-A, 1× HDMI 2.1, 3.5 mm; Wi-Fi 7',
      },
      os: {
        en: 'Windows 11 Home / Pro (varies by SKU)',
        vi: 'Windows 11 Home / Pro (tùy mã SKU)',
      },
    },
    features: [
      { en: 'Ceraluminum ceramic-aluminum hybrid chassis', vi: 'Thân máy vật liệu lai gốm-nhôm Ceraluminum' },
      { en: 'Retains USB-A and HDMI 2.1 in an ~1.20 kg frame', vi: 'Vẫn giữ cổng USB-A và HDMI 2.1 trong thân máy ~1.20 kg' },
    ],
    advantages: [
      { en: 'Strong battery capacity (77 Wh) relative to 1.20 kg weight', vi: 'Dung lượng pin lớn (77 Wh) so với trọng lượng 1.20 kg' },
      { en: '3K 120 Hz OLED panel with practical everyday ports', vi: 'Màn hình 3K OLED 120 Hz đi kèm cổng kết nối thực tế' },
    ],
    limitations: [
      { en: 'Exact sub-SKU must be checked before purchasing for CPU, RAM, and OS', vi: 'Cần kiểm tra mã SKU phụ trước khi mua để biết chính xác CPU, RAM và Windows' },
      { en: 'On-board LPDDR5X memory is not user-upgradable', vi: 'RAM LPDDR5X hàn liền không thể nâng cấp' },
    ],
    targetUser: {
      en: 'Frequent travelers seeking a light 14-inch OLED chassis with HDMI and USB-A.',
      vi: 'Người thường xuyên di chuyển cần máy 14 inch nhẹ, màn hình OLED và sẵn HDMI/USB-A.',
    },
    editorialFocus: {
      en: 'Ultra-light Ceraluminum design with 77 Wh battery class.',
      vi: 'Thiết kế Ceraluminum siêu nhẹ kèm dung lượng pin lớn.',
    },
  },

  {
    id: 'lenovo-yoga-slim-7-14ill10-83jx00exin',
    name: {
      en: 'Lenovo Yoga Slim 7 14ILL10 (Aura Edition)',
      vi: 'Lenovo Yoga Slim 7 14ILL10 (Aura Edition)',
    },
    brand: { en: 'Lenovo', vi: 'Lenovo' },
    modelCode: '83JX00EXIN',
    category: 'laptops',
    dataStatus: 'partial',
    verification: {
      modelCode: '83JX00EXIN',
      dataStatus: 'partial',
      sources: [
        {
          field: 'CPU, GPU, RAM, Storage, Display, Battery, Ports, OS',
          url: 'https://psref.lenovo.com/Detail/Yoga_Slim_7_14ILL10?M=83JX00EXIN',
          sourceName: 'Lenovo PSREF — Yoga Slim 7 14ILL10 (83JX00EXIN)',
          verifiedAt: VERIFIED_DATE,
        },
      ],
      verificationNote: {
        en: 'Display refresh rate and exact chassis weight were not directly confirmed in the retrieved PSREF excerpt and are kept as Not specified.',
        vi: 'Tần số quét màn hình và trọng lượng chính xác chưa được xác nhận trực tiếp từ trích đoạn PSREF nên giữ ở trạng thái Chưa ghi rõ.',
      },
    },
    image: 'https://psrefstuff.lenovo.com/syspool/Sys/Image/Yoga/Yoga_Slim_7_14ILL10/Compressedimage/Yoga_Slim_7_14ILL10_CT1_01.png',
    imageSource: {
      sourceName: 'Lenovo PSREF Official Image Pool',
      sourceUrl: 'https://psref.lenovo.com/Detail/Yoga_Slim_7_14ILL10?M=83JX00EXIN',
      licenseNote: {
        en: 'Official manufacturer PSREF product photo hosted on psrefstuff.lenovo.com. Referenced for editorial identification.',
        vi: 'Ảnh sản phẩm chính thức từ kho PSREF Lenovo (psrefstuff.lenovo.com), sử dụng cho mục đích nhận diện biên tập.',
      },
      verifiedAt: VERIFIED_DATE,
    },
    diagramType: 'display-matrix',
    imageAlt: {
      en: 'Three-quarter view of the Lenovo Yoga Slim 7 14ILL10 (Aura Edition) from Lenovo PSREF.',
      vi: 'Ảnh góc nghiêng Lenovo Yoga Slim 7 14ILL10 (Aura Edition) từ tài liệu PSREF Lenovo.',
    },
    summary: {
      en: 'Gen 10 Aura Edition Copilot+ PC with Intel Core Ultra 7 256V, 16 GB LPDDR5X-8533, OLED WUXGA touch, and microSD reader.',
      vi: 'Mẫu Aura Edition Gen 10 Copilot+ dùng Core Ultra 7 256V, 16 GB LPDDR5X-8533, OLED WUXGA cảm ứng và khe thẻ microSD.',
    },
    specs: {
      processor: {
        en: 'Intel Core Ultra 7 256V (8C: 4P + 4LPE, up to 4.8 GHz, 47 TOPS NPU)',
        vi: 'Intel Core Ultra 7 256V (8 nhân: 4P + 4LPE, tối đa 4.8 GHz, NPU 47 TOPS)',
      },
      graphics: {
        en: 'Integrated Intel Arc Graphics 140V',
        vi: 'Đồ họa tích hợp Intel Arc Graphics 140V',
      },
      ram: {
        en: '16 GB soldered LPDDR5X-8533 (MoP, dual-channel, non-upgradable)',
        vi: '16 GB hàn liền LPDDR5X-8533 (MoP, kênh đôi, không nâng cấp)',
      },
      storage: {
        en: '512 GB M.2 2242 PCIe 4.0×4 NVMe SSD',
        vi: '512 GB SSD M.2 2242 PCIe 4.0×4 NVMe',
      },
      displaySize: { en: '14-inch', vi: '14 inch' },
      resolution: { en: '1920 × 1200 (WUXGA)', vi: '1920 × 1200 (WUXGA)' },
      displayTech: {
        en: 'OLED Glossy Touchscreen (400 nits typ / 600 nits peak, 100% DCI-P3, DisplayHDR True Black 500)',
        vi: 'OLED bóng cảm ứng (400 nits / đỉnh 600 nits, 100% DCI-P3, DisplayHDR True Black 500)',
      },
      refreshRate: null,
      battery: {
        en: '70 Wh Li-ion (Rapid Charge Express)',
        vi: '70 Wh Li-ion (Rapid Charge Express)',
      },
      weight: null,
      connectivity: {
        en: '2× Thunderbolt 4 / USB4 (PD 3.0, DP 2.1), 1× USB-A 5 Gbps, 1× HDMI 2.1, microSD, 3.5 mm; Wi-Fi 7, BT 5.4',
        vi: '2× Thunderbolt 4 / USB4 (PD 3.0, DP 2.1), 1× USB-A 5 Gbps, 1× HDMI 2.1, microSD, 3.5 mm; Wi-Fi 7, BT 5.4',
      },
      os: { en: 'Windows 11 Home', vi: 'Windows 11 Home' },
    },
    features: [
      { en: '5.0MP + IR camera with electronic privacy shutter', vi: 'Camera 5.0MP + IR kèm màn trập điện tử' },
      { en: '4 stereo speakers with Dolby Atmos & Smart AMP', vi: '4 loa stereo tối ưu Dolby Atmos và Smart AMP' },
      { en: 'Includes microSD reader, HDMI 2.1, and USB-A', vi: 'Tích hợp khe microSD, HDMI 2.1 và cổng USB-A' },
    ],
    advantages: [
      { en: 'Broad everyday I/O including microSD and Wi-Fi 7', vi: 'Cổng kết nối đa dạng có khe microSD và Wi-Fi 7' },
      { en: '70 Wh battery paired with low-power Lunar Lake silicon', vi: 'Pin 70 Wh đi cùng nền tảng Lunar Lake tiết kiệm điện' },
    ],
    limitations: [
      { en: 'Soldered 16 GB MoP memory cannot be expanded later', vi: 'RAM 16 GB MoP hàn liền không thể nâng cấp' },
      { en: 'Refresh rate and weight need direct full-sheet confirmation', vi: 'Tần số quét và trọng lượng cần xác nhận thêm trên bảng PSREF đầy đủ' },
    ],
    targetUser: {
      en: 'Everyday creators and professionals wanting OLED color, Wi-Fi 7, and legacy ports.',
      vi: 'Người làm việc sáng tạo cơ bản và văn phòng cần màn hình OLED, Wi-Fi 7 và đầy đủ cổng.',
    },
    editorialFocus: {
      en: 'Balanced Aura Edition feature set with microSD and 70 Wh battery.',
      vi: 'Cân bằng tiện ích Aura Edition với khe microSD và pin 70 Wh.',
    },
  },

  {
    id: 'lenovo-thinkpad-t14s-g6-21qx00qsth',
    name: {
      en: 'Lenovo ThinkPad T14s Gen 6 (Intel)',
      vi: 'Lenovo ThinkPad T14s Gen 6 (Intel)',
    },
    brand: { en: 'Lenovo', vi: 'Lenovo' },
    modelCode: '21QX00QSTH',
    category: 'laptops',
    dataStatus: 'verified',
    verification: {
      modelCode: '21QX00QSTH',
      dataStatus: 'verified',
      sources: [
        {
          field: 'All listed specifications (CPU, GPU, RAM, Storage, Display, Refresh Rate, Battery, Weight, Ports, OS)',
          url: 'https://psref.lenovo.com/Detail/ThinkPad_T14s_Gen_6_Intel?M=21QX00QSTH',
          sourceName: 'Lenovo PSREF — ThinkPad T14s Gen 6 Intel (21QX00QSTH)',
          verifiedAt: VERIFIED_DATE,
        },
      ],
      verificationNote: {
        en: 'All comparison fields directly confirmed from official Lenovo PSREF listing for ASEAN/Thailand TopSeller SKU 21QX00QSTH.',
        vi: 'Toàn bộ trường so sánh đều được xác nhận trực tiếp từ trang Lenovo PSREF chính thức cho mã 21QX00QSTH (khu vực ASEAN/Thái Lan).',
      },
    },
    image: 'https://p3-ofp.static.pub/ShareResource/optimized/pdp/thinkpad/thinkpad-t-series/len101t0113/lenovo-thinkpad-t14s-gen-6-intel-pdp-hero.png',
    imageSource: {
      sourceName: 'Lenovo Official Product Assets (static.pub)',
      sourceUrl: 'https://psref.lenovo.com/Detail/ThinkPad_T14s_Gen_6_Intel?M=21QX00QSTH',
      licenseNote: {
        en: 'Official manufacturer product render hosted on Lenovo static CDN (p3-ofp.static.pub). Referenced for editorial identification.',
        vi: 'Ảnh sản phẩm chính thức từ CDN Lenovo (p3-ofp.static.pub), sử dụng cho mục đích nhận diện biên tập.',
      },
      verifiedAt: VERIFIED_DATE,
    },
    diagramType: 'usb-topology',
    imageAlt: {
      en: 'Front view of the Lenovo ThinkPad T14s Gen 6 (Intel) from Lenovo official product assets.',
      vi: 'Ảnh chính diện Lenovo ThinkPad T14s Gen 6 (Intel) từ nguồn ảnh chính thức của Lenovo.',
    },
    summary: {
      en: 'Enterprise 14-inch ThinkPad with matte 400-nit IPS display, Core Ultra 5 236V, Windows 11 Pro, and dual USB-A + dual Thunderbolt 4.',
      vi: 'Laptop doanh nghiệp 14 inch với màn hình IPS nhám 400 nits, Core Ultra 5 236V, Windows 11 Pro và 2 cổng USB-A + 2 Thunderbolt 4.',
    },
    specs: {
      processor: {
        en: 'Intel Core Ultra 5 236V (8C: 4P + 4LPE / 8T, up to 4.7 GHz, 8 MB cache)',
        vi: 'Intel Core Ultra 5 236V (8 nhân: 4P + 4LPE / 8 luồng, tối đa 4.7 GHz, 8 MB cache)',
      },
      graphics: {
        en: 'Integrated Intel Arc Graphics',
        vi: 'Đồ họa tích hợp Intel Arc Graphics',
      },
      ram: {
        en: '16 GB soldered LPDDR5X-8533 (MoP Memory)',
        vi: '16 GB hàn liền LPDDR5X-8533 (MoP Memory)',
      },
      storage: {
        en: '512 GB M.2 2280 PCIe 4.0×4 NVMe Opal 2.0 SSD',
        vi: '512 GB SSD M.2 2280 PCIe 4.0×4 NVMe Opal 2.0',
      },
      displaySize: { en: '14-inch', vi: '14 inch' },
      resolution: { en: '1920 × 1200 (WUXGA)', vi: '1920 × 1200 (WUXGA)' },
      displayTech: {
        en: 'IPS Anti-glare, 400 nits, 45% NTSC, DBEF5 (non-touch)',
        vi: 'IPS chống chói, 400 nits, 45% NTSC, DBEF5 (không cảm ứng)',
      },
      refreshRate: { en: '60 Hz', vi: '60 Hz' },
      battery: { en: '58 Wh integrated', vi: '58 Wh tích hợp' },
      weight: { en: 'Starting at 1.28 kg (2.82 lbs)', vi: 'Từ 1.28 kg (2.82 lbs)' },
      connectivity: {
        en: '2× Thunderbolt 4 / USB4 (PD 15–65W, DP 2.1), 2× USB-A 5 Gbps, 1× HDMI 2.1, 3.5 mm',
        vi: '2× Thunderbolt 4 / USB4 (PD 15–65W, DP 2.1), 2× USB-A 5 Gbps, 1× HDMI 2.1, 3.5 mm',
      },
      os: { en: 'Windows 11 Pro (English US / UK)', vi: 'Windows 11 Pro (Tiếng Anh US / UK)' },
    },
    features: [
      { en: 'Opal 2.0 encrypted M.2 2280 NVMe SSD', vi: 'Ổ cứng SSD M.2 2280 NVMe hỗ trợ mã hóa Opal 2.0' },
      { en: 'Intel AI Boost integrated NPU', vi: 'Tích hợp NPU Intel AI Boost' },
      { en: 'Full business port set including 2× USB-A and HDMI 2.1', vi: 'Đầy đủ cổng doanh nghiệp gồm 2× USB-A và HDMI 2.1' },
    ],
    advantages: [
      { en: 'Bright 400-nit matte IPS panel suited for office lighting', vi: 'Màn hình IPS nhám 400 nits phù hợp môi trường ánh sáng văn phòng' },
      { en: 'Pre-installed Windows 11 Pro and complete legacy port selection', vi: 'Cài sẵn Windows 11 Pro cùng hệ thống cổng kết nối truyền thống đầy đủ' },
    ],
    limitations: [
      { en: '45% NTSC gamut is not aimed at color-critical creative work', vi: 'Độ phủ màu 45% NTSC không hướng tới công việc chỉnh sửa màu chuyên sâu' },
      { en: '16 GB soldered MoP memory is fixed', vi: 'RAM 16 GB MoP hàn liền không nâng cấp được' },
    ],
    targetUser: {
      en: 'Corporate and office professionals prioritizing matte legibility, security features, and ports.',
      vi: 'Nhân viên doanh nghiệp và văn phòng ưu tiên màn hình nhám dễ nhìn, bảo mật và đủ cổng kết nối.',
    },
    editorialFocus: {
      en: 'Practical enterprise I/O, Windows 11 Pro, and glare-free IPS.',
      vi: 'Cổng kết nối doanh nghiệp đầy đủ, Windows 11 Pro và màn hình IPS chống chói.',
    },
  },

  {
    id: 'acer-swift-go-14-ai-sfg14-01-x006',
    name: {
      en: 'Acer Swift Go 14 AI (SFG14-01-X006)',
      vi: 'Acer Swift Go 14 AI (SFG14-01-X006)',
    },
    brand: { en: 'Acer', vi: 'Acer' },
    modelCode: 'SFG14-01-X006',
    category: 'laptops',
    dataStatus: 'partial',
    verification: {
      modelCode: 'SFG14-01-X006',
      dataStatus: 'partial',
      sources: [
        {
          field: 'CPU platform, GPU, RAM, Storage, Display, Refresh Rate, Ports, OS',
          url: 'https://store.acer.com/en-us/swift-go-14-ai-laptop-sfg14-01-x006',
          sourceName: 'Acer Official Store — SFG14-01-X006',
          verifiedAt: VERIFIED_DATE,
        },
      ],
      verificationNote: {
        en: 'Exact battery capacity is cited at SFG14-01 series level (75 Wh), and chassis weight was not directly confirmed in the Acer Store excerpt (left Not specified).',
        vi: 'Dung lượng pin tham chiếu ở cấp dòng SFG14-01 (75 Wh); trọng lượng chưa được xác nhận trực tiếp từ trích đoạn Acer Store nên để Chưa ghi rõ.',
      },
    },
    diagramType: 'display-matrix',
    imageAlt: {
      en: 'Technical placeholder diagram for Acer Swift Go 14 AI SFG14-01-X006.',
      vi: 'Sơ đồ kỹ thuật giữ chỗ cho Acer Swift Go 14 AI SFG14-01-X006.',
    },
    summary: {
      en: 'Snapdragon X Plus Copilot+ PC pairing a 14.5-inch 2560 × 1600 120 Hz IPS display with 16 GB RAM and 1 TB SSD.',
      vi: 'Laptop Copilot+ chạy Snapdragon X Plus, màn hình IPS 14.5 inch 2560 × 1600 120 Hz, 16 GB RAM và 1 TB SSD.',
    },
    specs: {
      processor: {
        en: 'Qualcomm Snapdragon X Plus (8-core Oryon CPU, Hexagon NPU)',
        vi: 'Qualcomm Snapdragon X Plus (CPU Oryon 8 nhân, NPU Hexagon)',
      },
      graphics: {
        en: 'Integrated Qualcomm Adreno GPU',
        vi: 'GPU tích hợp Qualcomm Adreno',
      },
      ram: { en: '16 GB LPDDR5X (onboard)', vi: '16 GB LPDDR5X (hàn liền)' },
      storage: { en: '1 TB PCIe NVMe SSD', vi: '1 TB SSD PCIe NVMe' },
      displaySize: { en: '14.5-inch (16:10)', vi: '14.5 inch (16:10)' },
      resolution: { en: '2560 × 1600 (WQXGA)', vi: '2560 × 1600 (WQXGA)' },
      displayTech: { en: 'IPS (100% sRGB)', vi: 'IPS (100% sRGB)' },
      refreshRate: { en: '120 Hz', vi: '120 Hz' },
      battery: {
        en: '75 Wh (SFG14-01 series listing)',
        vi: '75 Wh (theo dòng SFG14-01)',
      },
      weight: null,
      connectivity: {
        en: '2× USB Type-C (USB4 / charging), 2× USB 3.2 Gen 1 Type-A, HDMI, microSD, 3.5 mm',
        vi: '2× USB Type-C (USB4 / sạc), 2× USB 3.2 Gen 1 Type-A, HDMI, microSD, 3.5 mm',
      },
      os: { en: 'Windows 11 Home', vi: 'Windows 11 Home' },
    },
    features: [
      { en: '14.5" 120 Hz WQXGA IPS panel with 100% sRGB coverage', vi: 'Màn hình IPS 14.5" WQXGA 120 Hz độ phủ 100% sRGB' },
      { en: 'Microsoft Copilot+ PC with integrated Hexagon NPU', vi: 'Đạt chuẩn Copilot+ PC với NPU Hexagon tích hợp' },
    ],
    advantages: [
      { en: '1 TB SSD and 120 Hz WQXGA IPS screen in a mainstream ARM configuration', vi: 'Kết hợp 1 TB SSD và màn hình WQXGA IPS 120 Hz trên nền tảng ARM' },
      { en: 'Generous ports including 2× USB-A, HDMI, and microSD', vi: 'Hệ thống cổng rộng rãi gồm 2× USB-A, HDMI và khe microSD' },
    ],
    limitations: [
      { en: 'Exact weight and CPU sub-SKU number pending full datasheet confirmation', vi: 'Trọng lượng và mã CPU chi tiết cần kiểm chứng thêm trên datasheet đầy đủ' },
      { en: 'Windows on ARM software compatibility varies by legacy application', vi: 'Khả năng tương thích phần mềm Windows on ARM tùy thuộc từng ứng dụng cũ' },
    ],
    targetUser: {
      en: 'Students and everyday users seeking smooth 120 Hz IPS clarity and generous port variety.',
      vi: 'Sinh viên và người dùng phổ thông cần màn hình IPS 120 Hz mượt mà và đầy đủ cổng.',
    },
    editorialFocus: {
      en: 'Smooth 14.5" 120 Hz IPS screen and rich I/O on ARM.',
      vi: 'Màn hình IPS 14.5" 120 Hz mượt và cổng kết nối đầy đủ trên ARM.',
    },
  },

  {
    id: 'hp-omnibook-ultra-flip-14-fh0047nr',
    name: {
      en: 'HP OmniBook Ultra Flip 14-fh0047nr',
      vi: 'HP OmniBook Ultra Flip 14-fh0047nr',
    },
    brand: { en: 'HP', vi: 'HP' },
    modelCode: '14-fh0047nr (AA3B6UA#ABA)',
    category: 'laptops',
    dataStatus: 'verified',
    verification: {
      modelCode: '14-fh0047nr · AA3B6UA#ABA',
      dataStatus: 'verified',
      sources: [
        {
          field: 'All listed specifications (CPU, GPU, RAM, Storage, Display, Refresh Rate, Battery, Weight, Ports, OS)',
          url: 'https://www.hp.com/us-en/shop/pdp/hp-omnibook-ultra-flip-14---fh0047nr',
          sourceName: 'HP Official Store — OmniBook Ultra Flip 14-fh0047nr',
          verifiedAt: VERIFIED_DATE,
        },
      ],
      verificationNote: {
        en: 'All comparison fields directly confirmed from official HP Store specification data for model 14-fh0047nr (AA3B6UA#ABA).',
        vi: 'Toàn bộ trường so sánh đều được xác nhận trực tiếp từ trang thông số chính thức của HP cho mã 14-fh0047nr (AA3B6UA#ABA).',
      },
    },
    image: 'https://hp.widen.net/content/kc34yqpc9l/webp/kc34yqpc9l.png?w=960&h=720&dpi=72&color=ffffff00',
    imageSource: {
      sourceName: 'HP Official Asset CDN (hp.widen.net)',
      sourceUrl: 'https://www.hp.com/us-en/shop/pdp/hp-omnibook-ultra-flip-14---fh0047nr',
      licenseNote: {
        en: 'Official manufacturer product image hosted on HP Widen CDN (hp.widen.net). Referenced for editorial identification.',
        vi: 'Ảnh sản phẩm chính thức từ CDN HP (hp.widen.net), sử dụng cho mục đích nhận diện biên tập.',
      },
      verifiedAt: VERIFIED_DATE,
    },
    diagramType: 'display-matrix',
    imageAlt: {
      en: 'Front view of the HP OmniBook Ultra Flip 14-fh0047nr convertible laptop from HP official assets.',
      vi: 'Ảnh chính diện laptop gập xoay HP OmniBook Ultra Flip 14-fh0047nr từ nguồn ảnh chính thức của HP.',
    },
    summary: {
      en: '2-in-1 convertible laptop featuring Core Ultra 7 256V, 16 GB LPDDR5x-8533, 1 TB SSD, 3K 120 Hz OLED touch, and all-USB-C I/O.',
      vi: 'Laptop xoay gập 2-trong-1 với Core Ultra 7 256V, 16 GB LPDDR5x-8533, 1 TB SSD, màn hình OLED 3K 120 Hz và toàn bộ cổng USB-C.',
    },
    specs: {
      processor: {
        en: 'Intel Core Ultra 7 256V (8C / 8T, up to 4.8 GHz, 12 MB L3 cache)',
        vi: 'Intel Core Ultra 7 256V (8 nhân / 8 luồng, tối đa 4.8 GHz, 12 MB L3 cache)',
      },
      graphics: {
        en: 'Integrated Intel Arc Graphics',
        vi: 'Đồ họa tích hợp Intel Arc Graphics',
      },
      ram: {
        en: '16 GB LPDDR5x-8533 MT/s (onboard)',
        vi: '16 GB LPDDR5x-8533 MT/s (hàn liền)',
      },
      storage: {
        en: '1 TB PCIe Gen4 NVMe Performance M.2 SSD',
        vi: '1 TB SSD PCIe Gen4 NVMe Performance M.2',
      },
      displaySize: { en: '14-inch (diagonal)', vi: '14 inch (đường chéo)' },
      resolution: { en: '2880 × 1800 (3K)', vi: '2880 × 1800 (3K)' },
      displayTech: {
        en: 'OLED Multitouch (400 nits SDR / 500 nits HDR, 100% DCI-P3, Gorilla Glass 5, 0.2 ms)',
        vi: 'OLED cảm ứng đa điểm (400 nits SDR / 500 nits HDR, 100% DCI-P3, Gorilla Glass 5, 0.2 ms)',
      },
      refreshRate: { en: '48–120 Hz variable refresh rate', vi: 'Tần số quét biến thiên 48–120 Hz' },
      battery: {
        en: '64 Wh 6-cell Li-ion polymer',
        vi: '64 Wh 6-cell Li-ion polymer',
      },
      weight: { en: 'Approx. 1.34 kg (2.9 lb)', vi: 'Khoảng 1.34 kg (2.9 lb)' },
      connectivity: {
        en: '2× Thunderbolt 4 / USB-C (40 Gbps, PD, DP 2.1), 1× USB-C (10 Gbps, PD, DP 1.4a), 3.5 mm (no USB-A)',
        vi: '2× Thunderbolt 4 / USB-C (40 Gbps, PD, DP 2.1), 1× USB-C (10 Gbps, PD, DP 1.4a), 3.5 mm (không có USB-A)',
      },
      os: { en: 'Windows 11 Home', vi: 'Windows 11 Home' },
    },
    features: [
      { en: '360-degree convertible hinge (laptop, tent, stand, tablet)', vi: 'Bản lề xoay gập 360 độ (laptop, lều, đứng, máy tính bảng)' },
      { en: 'Corning Gorilla Glass 5 edge-to-edge OLED touch panel', vi: 'Kính cường lực Corning Gorilla Glass 5 phủ tràn viền OLED' },
      { en: '9MP AI camera with privacy shutter and IR Windows Hello', vi: 'Camera AI 9MP kèm màn trập riêng tư và cảm biến hồng ngoại Windows Hello' },
    ],
    advantages: [
      { en: 'Sharp 3K OLED 48–120 Hz variable refresh convertible screen', vi: 'Màn hình xoay gập OLED 3K tần số quét biến thiên 48–120 Hz sắc nét' },
      { en: '1 TB Gen4 NVMe SSD included as standard', vi: 'Trang bị sẵn ổ cứng 1 TB PCIe Gen4 NVMe' },
    ],
    limitations: [
      { en: 'No USB-A, HDMI, or SD/microSD card reader', vi: 'Không có cổng USB-A, HDMI hay khe đọc thẻ nhớ' },
      { en: 'Soldered 16 GB RAM cannot be expanded', vi: 'RAM 16 GB hàn liền không thể nâng cấp' },
    ],
    targetUser: {
      en: 'Mobile professionals and note-takers wanting a versatile 3K OLED 2-in-1 with Thunderbolt 4.',
      vi: 'Người làm việc linh hoạt và hay ghi chú cần máy xoay gập OLED 3K có Thunderbolt 4.',
    },
    editorialFocus: {
      en: '3K 120 Hz OLED 2-in-1 flexibility with all-Type-C ports.',
      vi: 'Tính linh hoạt 2-trong-1 với OLED 3K 120 Hz và toàn bộ cổng USB-C.',
    },
  },

  {
    id: 'acer-swift-go-14-sfg14-72-72yk',
    name: {
      en: 'Acer Swift Go 14 (SFG14-72-72YK)',
      vi: 'Acer Swift Go 14 (SFG14-72-72YK)',
    },
    brand: { en: 'Acer', vi: 'Acer' },
    modelCode: 'SFG14-72-72YK',
    category: 'laptops',
    dataStatus: 'partial',
    verification: {
      modelCode: 'SFG14-72-72YK',
      dataStatus: 'partial',
      sources: [
        {
          field: 'CPU, GPU, RAM, Storage, Display, Refresh Rate, Battery, Ports, OS',
          url: 'https://store.acer.com/en-us/swift-go-14-laptop-sfg14-72-72yk',
          sourceName: 'Acer Official Store — SFG14-72-72YK',
          verifiedAt: VERIFIED_DATE,
        },
      ],
      verificationNote: {
        en: 'Exact USB-A port count was not explicitly specified in the retrieved Acer Store excerpt; weight figure reflects official chassis class specification.',
        vi: 'Số lượng chính xác cổng USB-A chưa được nêu cụ thể trong trích đoạn Acer Store; thông số trọng lượng theo chuẩn khung máy dòng SFG14-72.',
      },
    },
    diagramType: 'usb-topology',
    imageAlt: {
      en: 'Technical placeholder diagram for Acer Swift Go 14 SFG14-72-72YK.',
      vi: 'Sơ đồ kỹ thuật giữ chỗ cho Acer Swift Go 14 SFG14-72-72YK.',
    },
    summary: {
      en: 'Intel Evo 14-inch laptop pairing Core Ultra 7 155H with a 2880 × 1800 90 Hz OLED display, 1 TB SSD, and 65 Wh battery.',
      vi: 'Laptop 14 inch chuẩn Intel Evo trang bị Core Ultra 7 155H, màn hình OLED 2880 × 1800 90 Hz, 1 TB SSD và pin 65 Wh.',
    },
    specs: {
      processor: {
        en: 'Intel Core Ultra 7 155H (14C / 22T, up to 4.8 GHz)',
        vi: 'Intel Core Ultra 7 155H (14 nhân / 22 luồng, tối đa 4.8 GHz)',
      },
      graphics: {
        en: 'Integrated Intel Arc Graphics',
        vi: 'Đồ họa tích hợp Intel Arc Graphics',
      },
      ram: { en: '16 GB LPDDR5X', vi: '16 GB LPDDR5X' },
      storage: { en: '1 TB PCIe Gen 4 NVMe SSD', vi: '1 TB SSD PCIe Gen 4 NVMe' },
      displaySize: { en: '14-inch (16:10)', vi: '14 inch (16:10)' },
      resolution: { en: '2880 × 1800 (WQXGA+)', vi: '2880 × 1800 (WQXGA+)' },
      displayTech: {
        en: 'OLED (DisplayHDR True Black 500, TÜV Rheinland Eyesafe)',
        vi: 'OLED (DisplayHDR True Black 500, TÜV Rheinland Eyesafe)',
      },
      refreshRate: { en: '90 Hz', vi: '90 Hz' },
      battery: { en: '65 Wh Li-ion', vi: '65 Wh Li-ion' },
      weight: { en: 'Approx. 1.32 kg (2.91 lbs)', vi: 'Khoảng 1.32 kg (2.91 lbs)' },
      connectivity: {
        en: '2× USB-C (Thunderbolt 4 / USB4, PD, DP), USB-A (3.2 Gen 1), HDMI, microSD, 3.5 mm; Wi-Fi 6E',
        vi: '2× USB-C (Thunderbolt 4 / USB4, PD, DP), USB-A (3.2 Gen 1), HDMI, microSD, 3.5 mm; Wi-Fi 6E',
      },
      os: { en: 'Windows 11 Home', vi: 'Windows 11 Home' },
    },
    features: [
      { en: 'Intel Evo platform certification with Killer Wi-Fi 6E', vi: 'Đạt chứng nhận Intel Evo kèm mạng Killer Wi-Fi 6E' },
      { en: 'QHD webcam and power-button fingerprint reader', vi: 'Webcam QHD và cảm biến vân tay tích hợp nút nguồn' },
    ],
    advantages: [
      { en: '14-core H-series CPU headroom for multitasking', vi: 'CPU dòng H 14 nhân có dư địa tốt cho đa nhiệm' },
      { en: 'Retains HDMI, USB-A, microSD, and dual Thunderbolt 4', vi: 'Đầy đủ HDMI, USB-A, microSD và 2 cổng Thunderbolt 4' },
    ],
    limitations: [
      { en: 'Uses previous-gen Meteor Lake (155H) vs. Series 2/3 competitors', vi: 'Dùng thế hệ Meteor Lake (155H) trước Series 2/3 của các đối thủ mới hơn' },
      { en: '16 GB soldered LPDDR5X RAM cannot be upgraded', vi: 'RAM 16 GB LPDDR5X hàn liền không thể nâng cấp' },
    ],
    targetUser: {
      en: 'Users prioritizing multi-core CPU headroom, OLED clarity, and full ports without stepping up to a heavier chassis.',
      vi: 'Người dùng ưu tiên hiệu năng đa nhân, màn hình OLED và đầy đủ cổng trong thân máy 1.32 kg.',
    },
    editorialFocus: {
      en: 'H-series multi-core headroom paired with 90 Hz OLED.',
      vi: 'Sức mạnh đa nhân dòng H đi kèm màn hình OLED 90 Hz.',
    },
  },

  // ---------- SMARTPHONES ----------
  {
    id: 'demo-phone-compact',
    name: {
      en: 'Compact Daily Phone (Demo A)',
      vi: 'Mẫu Điện thoại Nhỏ gọn (Minh họa A)',
    },
    brand: { en: 'Demo Archetype', vi: 'Mẫu minh họa' },
    category: 'smartphones',
    dataStatus: 'demo',
    image: '/src/assets/images/insight_smartphone_lens_1798090872093.jpg',
    imageAlt: {
      en: 'Close-up of smartphone camera lens array illustrating the Compact Daily demonstration archetype.',
      vi: 'Cận cảnh cụm ống kính điện thoại minh họa mẫu nhỏ gọn hằng ngày.',
    },
    summary: {
      en: 'One-handed dimensions focused on comfortable pocket carry, clean software support, and straightforward photography.',
      vi: 'Kích thước thao tác một tay hướng tới sự thoải mái khi bỏ túi, phần mềm gọn gàng và chụp ảnh cơ bản ổn định.',
    },
    specs: {
      processor: { en: 'Flagship-lite / mainstream SoC class', vi: 'Nhóm chip cận cao cấp / phổ thông cao' },
      display: { en: '6.1" OLED, 60–120 Hz', vi: '6.1" OLED, 60–120 Hz' },
      ram: { en: '8 GB', vi: '8 GB' },
      storage: { en: '128 GB', vi: '128 GB' },
      mainCamera: { en: 'Wide primary with OIS', vi: 'Camera góc rộng có chống rung quang học OIS' },
      battery: null,
      charging: { en: 'Wired USB-C PD + Qi wireless', vi: 'Sạc dây USB-C PD + sạc không dây Qi' },
      os: { en: 'Stock-style mobile OS (update window TBD)', vi: 'Hệ điều hành gọn nhẹ (thời hạn cập nhật chờ xác minh)' },
    },
    features: [
      { en: 'Narrow width suited to one-handed reach', vi: 'Chiều ngang gọn dễ với ngón tay bằng một tay' },
      { en: 'Wireless charging convenience', vi: 'Hỗ trợ sạc không dây tiện lợi' },
    ],
    advantages: [
      { en: 'Easy to carry and operate during transit', vi: 'Dễ mang theo và dùng một tay khi di chuyển' },
      { en: 'Lower visual bulk than large flagship slabs', vi: 'Ít cồng kềnh hơn các mẫu màn hình lớn' },
    ],
    limitations: [
      { en: 'Smaller internal volume limits cell capacity', vi: 'Thân máy nhỏ giới hạn dung lượng pin tối đa' },
      { en: 'Base storage fills quickly with video capture', vi: 'Bộ nhớ khởi điểm nhanh đầy nếu quay nhiều video' },
    ],
    targetUser: {
      en: 'Readers who value pocket comfort and simple daily communication over large screens.',
      vi: 'Người ưu tiên sự gọn nhẹ trong túi quần và liên lạc hằng ngày hơn màn hình lớn.',
    },
    editorialFocus: {
      en: 'One-handed ergonomics and everyday restraint.',
      vi: 'Công thái học một tay và tính gọn nhẹ.',
    },
  },
  {
    id: 'demo-phone-optics',
    name: {
      en: 'Optics-Focused Phone (Demo B)',
      vi: 'Mẫu Thiên về Quang học (Minh họa B)',
    },
    brand: { en: 'Demo Archetype', vi: 'Mẫu minh họa' },
    category: 'smartphones',
    dataStatus: 'demo',
    image: '/src/assets/images/insight_smartphone_lens_1798090872093.jpg',
    imageAlt: {
      en: 'Close-up of smartphone camera lens array illustrating the Optics-Focused demonstration archetype.',
      vi: 'Cận cảnh cụm ống kính điện thoại minh họa mẫu thiên về quang học.',
    },
    summary: {
      en: 'Larger chassis engineered to accommodate versatile focal lengths, manual camera controls, and brighter viewing panels.',
      vi: 'Thân máy lớn hơn để chứa đa dạng tiêu cự, điều khiển chụp thủ công và màn hình độ sáng cao.',
    },
    specs: {
      processor: { en: 'High-tier mobile SoC class', vi: 'Nhóm chip di động cao cấp' },
      display: { en: '6.7" LTPO OLED, 120 Hz', vi: '6.7" LTPO OLED, 120 Hz' },
      ram: { en: '12 GB', vi: '12 GB' },
      storage: { en: '256 GB', vi: '256 GB' },
      mainCamera: { en: 'Large primary sensor + telephoto lens + OIS', vi: 'Cảm biến lớn + ống kính tele + OIS' },
      battery: null,
      charging: { en: 'Fast wired USB-C + wireless', vi: 'Sạc dây nhanh USB-C + không dây' },
      os: { en: 'Full-featured mobile OS (update window TBD)', vi: 'Hệ điều hành đầy đủ tính năng (thời hạn cập nhật chờ xác minh)' },
    },
    features: [
      { en: 'Optical zoom lens for portraits and distance', vi: 'Ống kính zoom quang học cho chân dung và khoảng xa' },
      { en: 'LTPO adaptive refresh display', vi: 'Màn hình LTPO tự điều chỉnh tần số quét' },
    ],
    advantages: [
      { en: 'Greater focal flexibility without digital crop', vi: 'Linh hoạt tiêu cự hơn mà ít phụ thuộc crop số' },
      { en: 'Generous display area for reviewing photos', vi: 'Màn hình rộng dễ xem lại chi tiết ảnh chụp' },
    ],
    limitations: [
      { en: 'Heavier and more top-heavy due to camera module', vi: 'Nặng và hơi dồn trọng lượng lên cụm camera' },
      { en: 'Two-handed use common for typing and reach', vi: 'Thường cần dùng hai tay khi gõ và với góc màn hình' },
    ],
    targetUser: {
      en: 'Enthusiast photographers and readers who consume long-form media on a phone.',
      vi: 'Người thích chụp ảnh nhiều tiêu cự và thường xuyên đọc nội dung dài trên điện thoại.',
    },
    editorialFocus: {
      en: 'Optical versatility and large LTPO display.',
      vi: 'Đa dạng tiêu cự quang học và màn hình LTPO lớn.',
    },
  },
  {
    id: 'demo-phone-longevity',
    name: {
      en: 'Value Longevity Phone (Demo C)',
      vi: 'Mẫu Bền bỉ Phổ thông (Minh họa C)',
    },
    brand: { en: 'Demo Archetype', vi: 'Mẫu minh họa' },
    category: 'smartphones',
    dataStatus: 'demo',
    diagramType: 'display-matrix',
    imageAlt: {
      en: 'Technical luminance diagram illustrating the Value Longevity smartphone demonstration archetype.',
      vi: 'Sơ đồ hiển thị minh họa mẫu điện thoại phổ thông bền bỉ.',
    },
    summary: {
      en: 'Practical hardware focused on long update policies, easy servicing, and dependable basics rather than peak specs.',
      vi: 'Phần cứng thực dụng hướng tới hỗ trợ phần mềm lâu dài, dễ sửa chữa và trải nghiệm cơ bản ổn định.',
    },
    specs: {
      processor: { en: 'Mid-range efficiency SoC class', vi: 'Nhóm chip tầm trung tiết kiệm điện' },
      display: { en: '6.4" OLED, 90 Hz', vi: '6.4" OLED, 90 Hz' },
      ram: { en: '8 GB', vi: '8 GB' },
      storage: { en: '128 GB', vi: '128 GB' },
      mainCamera: { en: 'Wide primary with OIS', vi: 'Camera góc rộng có chống rung quang học OIS' },
      battery: null,
      charging: { en: 'Standard wired USB-C PD', vi: 'Sạc dây USB-C PD tiêu chuẩn' },
      os: { en: 'Clean mobile OS (long-support target)', vi: 'Hệ điều hành sạch (ưu tiên vòng đời cập nhật dài)' },
    },
    features: [
      { en: 'Simplified dual-camera layout', vi: 'Cụm camera kép tối giản' },
      { en: 'Focused on documented repair access', vi: 'Ưu tiên thiết kế dễ tiếp cận khi bảo trì' },
    ],
    advantages: [
      { en: 'Avoids paying for rarely used flagship extras', vi: 'Tránh đầu tư vào tính năng cao cấp ít dùng tới' },
      { en: 'OIS keeps everyday low-light photos steadier', vi: 'Chống rung quang học hỗ trợ chụp thiếu sáng ổn định' },
    ],
    limitations: [
      { en: 'No wireless charging support', vi: 'Không có sạc không dây' },
      { en: 'No dedicated optical telephoto lens', vi: 'Không có ống kính tele quang học riêng' },
    ],
    targetUser: {
      en: 'Pragmatic users keeping one device for several years with straightforward needs.',
      vi: 'Người dùng thực tế muốn gắn bó một thiết bị nhiều năm với nhu cầu đơn giản.',
    },
    editorialFocus: {
      en: 'Serviceability and essential stability.',
      vi: 'Khả năng bảo trì và độ ổn định cơ bản.',
    },
  },

  // ---------- HEADPHONES ----------
  {
    id: 'demo-hp-openback',
    name: {
      en: 'Open-Back Studio Pair (Demo A)',
      vi: 'Mẫu Tai nghe Mở Studio (Minh họa A)',
    },
    brand: { en: 'Demo Archetype', vi: 'Mẫu minh họa' },
    category: 'headphones',
    dataStatus: 'demo',
    image: '/src/assets/images/review_studio_headphones_1798090871051.jpg',
    imageAlt: {
      en: 'Minimalist matte studio headphones illustrating the Open-Back demonstration archetype.',
      vi: 'Tai nghe studio tối giản minh họa mẫu thiết kế mở open-back.',
    },
    summary: {
      en: 'Wired over-ear open-back design built for quiet rooms, breathability, and replaceable parts.',
      vi: 'Tai nghe chụp tai thiết kế mở dùng dây, dành cho phòng yên tĩnh, thoáng khí và dễ thay linh kiện.',
    },
    specs: {
      type: { en: 'Over-ear, open-back', vi: 'Chụp tai (Over-ear), thiết kế mở' },
      connectivity: { en: 'Wired detachable cable (3.5 mm / 6.35 mm)', vi: 'Dây rời (3.5 mm / 6.35 mm)' },
      noiseCancellation: { en: 'None (open acoustic housing)', vi: 'Không có (buồng âm mở)' },
      batteryLife: { en: 'Not applicable (passive wired)', vi: 'Không áp dụng (thụ động có dây)' },
      microphone: null,
      weight: { en: '240–290 g class', vi: 'Nhóm 240–290 g' },
      specialFeatures: {
        en: 'Replaceable earpads and detachable cable',
        vi: 'Đệm tai và dây cáp dễ tháo thay thế',
      },
    },
    features: [
      { en: 'Breathable open grille earcups', vi: 'Vỏ tai mở giúp thoáng khí khi đeo lâu' },
      { en: 'Zero battery degradation over years', vi: 'Không lo chai pin theo thời gian' },
    ],
    advantages: [
      { en: 'Long-term serviceability with replaceable parts', vi: 'Dễ bảo trì dài hạn nhờ linh kiện thay thế' },
      { en: 'No wireless latency or charging routines', vi: 'Không có độ trễ không dây hay phải sạc pin' },
    ],
    limitations: [
      { en: 'Leaks sound and lets room noise enter', vi: 'Rò âm ra ngoài và không cách âm môi trường ồn' },
      { en: 'Unsuitable for commuting or shared offices', vi: 'Không phù hợp khi đi lại hoặc văn phòng đông người' },
    ],
    targetUser: {
      en: 'Desk listeners in quiet spaces who prioritize comfort and longevity.',
      vi: 'Người nghe tại bàn trong không gian yên tĩnh, ưu tiên sự thoáng mát và độ bền.',
    },
    editorialFocus: {
      en: 'Quiet-room comfort and part longevity.',
      vi: 'Sự thoải mái trong phòng yên tĩnh và độ bền linh kiện.',
    },
  },
  {
    id: 'demo-hp-anc',
    name: {
      en: 'Wireless ANC Commuter (Demo B)',
      vi: 'Mẫu Chống ồn Không dây (Minh họa B)',
    },
    brand: { en: 'Demo Archetype', vi: 'Mẫu minh họa' },
    category: 'headphones',
    dataStatus: 'demo',
    image: '/src/assets/images/review_studio_headphones_1798090871051.jpg',
    imageAlt: {
      en: 'Matte over-ear headphones illustrating the Wireless ANC Commuter demonstration archetype.',
      vi: 'Tai nghe chụp tai minh họa mẫu không dây chống ồn chủ động.',
    },
    summary: {
      en: 'Closed-back Bluetooth design centered on transit attenuation, multi-device convenience, and integrated calls.',
      vi: 'Tai nghe chụp tai đóng kết nối Bluetooth tập trung vào giảm ồn khi di chuyển, đa thiết bị và đàm thoại.',
    },
    specs: {
      type: { en: 'Over-ear, closed-back', vi: 'Chụp tai (Over-ear), thiết kế đóng' },
      connectivity: { en: 'Bluetooth multipoint + USB-C / 3.5 mm', vi: 'Bluetooth đa điểm + USB-C / 3.5 mm' },
      noiseCancellation: { en: 'Active noise cancellation + ambient mode', vi: 'Chống ồn chủ động (ANC) + xuyên âm' },
      batteryLife: null,
      microphone: { en: 'Integrated beamforming voice array', vi: 'Hệ thống micro tích hợp lọc giọng nói' },
      weight: { en: '250–300 g class', vi: 'Nhóm 250–300 g' },
      specialFeatures: {
        en: 'Folding hinge and carry case',
        vi: 'Gấp gọn kèm hộp đựng du lịch',
      },
    },
    features: [
      { en: 'Multipoint switching between laptop and phone', vi: 'Chuyển nhanh giữa laptop và điện thoại' },
      { en: 'Ambient pass-through for announcements', vi: 'Chế độ xuyên âm để nghe môi trường xung quanh' },
    ],
    advantages: [
      { en: 'Effective in noisy cabins and open offices', vi: 'Phù hợp không gian ồn như văn phòng mở hoặc khi đi lại' },
      { en: 'Cable-free desk and commute convenience', vi: 'Tiện lợi không vướng dây khi di chuyển' },
    ],
    limitations: [
      { en: 'Sealed earpads retain more heat over time', vi: 'Đệm kín tai dễ gây bí nhiệt khi đeo liên tục' },
      { en: 'Built-in battery ages over several years', vi: 'Pin tích hợp sẽ giảm dần dung lượng sau vài năm' },
    ],
    targetUser: {
      en: 'Commuters, travelers, and hybrid workers taking frequent video calls.',
      vi: 'Người hay di chuyển và làm việc kết hợp cần họp trực tuyến thường xuyên.',
    },
    editorialFocus: {
      en: 'Noise isolation and cordless mobility.',
      vi: 'Khả năng cách âm và tính cơ động không dây.',
    },
  },
  {
    id: 'demo-hp-closed-wired',
    name: {
      en: 'Closed-Back Wired Monitor (Demo C)',
      vi: 'Mẫu Tai nghe Đóng Có dây (Minh họa C)',
    },
    brand: { en: 'Demo Archetype', vi: 'Mẫu minh họa' },
    category: 'headphones',
    dataStatus: 'demo',
    diagramType: 'acoustic-curve',
    imageAlt: {
      en: 'Acoustic cross-section diagram illustrating the Closed-Back Wired demonstration archetype.',
      vi: 'Sơ đồ âm học minh họa mẫu tai nghe đóng có dây.',
    },
    summary: {
      en: 'Simple passive isolation with zero battery dependence—suited for shared rooms and basic monitoring.',
      vi: 'Cách âm thụ động đơn giản, không phụ thuộc pin—phù hợp phòng chung và nghe kiểm tra cơ bản.',
    },
    specs: {
      type: { en: 'Over-ear, closed-back', vi: 'Chụp tai (Over-ear), thiết kế đóng' },
      connectivity: { en: 'Wired detachable cable (3.5 mm)', vi: 'Dây rời (3.5 mm)' },
      noiseCancellation: { en: 'Passive seal only', vi: 'Cách âm thụ động bằng đệm tai' },
      batteryLife: { en: 'Not applicable (passive wired)', vi: 'Không áp dụng (thụ động có dây)' },
      microphone: null,
      weight: { en: '260–320 g class', vi: 'Nhóm 260–320 g' },
      specialFeatures: {
        en: 'Simple folding headband, no companion app',
        vi: 'Gấp gọn đơn giản, không cần ứng dụng đi kèm',
      },
    },
    features: [
      { en: 'Passive acoustic isolation', vi: 'Giảm tiếng ồn xung quanh thụ động' },
      { en: 'No software or firmware dependency', vi: 'Không phụ thuộc phần mềm hay firmware' },
    ],
    advantages: [
      { en: 'Keeps sound contained in shared workspaces', vi: 'Hạn chế rò âm trong không gian làm việc chung' },
      { en: 'No battery or Bluetooth pairing overhead', vi: 'Không cần sạc pin hay ghép nối Bluetooth' },
    ],
    limitations: [
      { en: 'Less effective against low engine rumble than ANC', vi: 'Kém hiệu quả trước tiếng ồn trầm liên tục hơn ANC' },
      { en: 'No built-in microphone for quick calls', vi: 'Không tích hợp sẵn micro cho cuộc gọi' },
    ],
    targetUser: {
      en: 'Shared-office desk users and casual editors who dislike managing batteries.',
      vi: 'Người làm việc tại văn phòng chung không muốn bận tâm chuyện sạc pin.',
    },
    editorialFocus: {
      en: 'Passive isolation without battery upkeep.',
      vi: 'Cách âm thụ động, không cần quản lý pin.',
    },
  },

  // ---------- KEYBOARDS ----------
  {
    id: 'demo-kb-75-gasket',
    name: {
      en: '75% Gasket Tri-Mode (Demo A)',
      vi: 'Mẫu 75% Gasket 3 chế độ (Minh họa A)',
    },
    brand: { en: 'Demo Archetype', vi: 'Mẫu minh họa' },
    category: 'keyboards',
    dataStatus: 'demo',
    image: '/src/assets/images/hero_mechanical_keyboard_1798090870396.jpg',
    imageAlt: {
      en: 'Minimalist monochrome mechanical keyboard illustrating the 75% Gasket demonstration archetype.',
      vi: 'Bàn phím cơ đơn sắc minh họa mẫu 75% Gasket 3 chế độ.',
    },
    summary: {
      en: 'Compact function-row layout balancing desk clearance, cushioned mount feel, and multi-host switching.',
      vi: 'Bố cục gọn giữ hàng F cân bằng giữa không gian rê chuột, cảm giác gõ êm và chuyển đổi nhiều thiết bị.',
    },
    specs: {
      layout: { en: '75% (81–84 keys)', vi: '75% (81–84 phím)' },
      caseMaterial: { en: 'Polymer or aluminum (model dependent)', vi: 'Nhựa hoặc nhôm (tùy phiên bản)' },
      mounting: { en: 'Gasket mount (isolated flex)', vi: 'Ngàm gasket (đàn hồi cách ly)' },
      switchOption: { en: 'Hot-swap MX-style compatible', vi: 'Tương thích switch chuẩn MX hot-swap' },
      hotSwap: { en: 'Supported (5-pin)', vi: 'Có hỗ trợ (5-pin)' },
      keycapMaterial: { en: 'PBT (textured, wear-resistant)', vi: 'PBT (nhám nhẹ, bền bề mặt)' },
      connectivity: { en: 'USB-C, 2.4 GHz RF, Bluetooth', vi: 'USB-C, 2.4 GHz RF, Bluetooth' },
      firmware: { en: 'Configurable keymap layer', vi: 'Hỗ trợ gán lại phím theo lớp' },
    },
    features: [
      { en: 'Dedicated arrow keys and F-row', vi: 'Giữ phím mũi tên và hàng F riêng biệt' },
      { en: 'Hot-swap sockets for switch maintenance', vi: 'Socket hot-swap dễ thay switch khi cần' },
    ],
    advantages: [
      { en: 'More mouse clearance than full-size boards', vi: 'Rộng chỗ di chuột hơn bàn phím full-size' },
      { en: 'Easy switch replacement without soldering', vi: 'Thay thế switch dễ dàng không cần hàn' },
    ],
    limitations: [
      { en: 'No numeric keypad for heavy data entry', vi: 'Không có cụm phím số cho việc nhập liệu dày đặc' },
      { en: 'Tighter right-hand cluster takes adjustment', vi: 'Cụm phím phải xếp sát cần thời gian làm quen' },
    ],
    targetUser: {
      en: 'Everyday typists and developers working across compact desks or multiple hosts.',
      vi: 'Người gõ văn bản và lập trình viên làm việc trên bàn gọn hoặc dùng nhiều máy.',
    },
    editorialFocus: {
      en: 'Compact F-row versatility and tri-mode flexibility.',
      vi: 'Gọn nhẹ có hàng F và linh hoạt 3 chế độ kết nối.',
    },
  },
  {
    id: 'demo-kb-tkl-wired',
    name: {
      en: 'TKL Rigid Wired (Demo B)',
      vi: 'Mẫu TKL Có dây Cứng vững (Minh họa B)',
    },
    brand: { en: 'Demo Archetype', vi: 'Mẫu minh họa' },
    category: 'keyboards',
    dataStatus: 'demo',
    image: '/src/assets/images/review_keyboard_detail_1798090870261.jpg',
    imageAlt: {
      en: 'Close-up mechanical keyboard keycaps illustrating the TKL Rigid Wired demonstration archetype.',
      vi: 'Cận cảnh keycap bàn phím cơ minh họa mẫu TKL có dây.',
    },
    summary: {
      en: 'Standard spaced cluster layout favoring immediate muscle memory, zero battery upkeep, and solid wired stability.',
      vi: 'Bố cục tách cụm tiêu chuẩn giúp quen tay ngay, không lo pin và kết nối dây ổn định.',
    },
    specs: {
      layout: { en: 'TKL / 80% (87–88 keys)', vi: 'TKL / 80% (87–88 phím)' },
      caseMaterial: { en: 'Machined aluminum class', vi: 'Nhóm nhôm gia công' },
      mounting: { en: 'Top / tray mount (rigid contact)', vi: 'Ngàm top / tray (tiếp xúc cứng)' },
      switchOption: { en: 'Linear or tactile MX-style', vi: 'Linear hoặc tactile chuẩn MX' },
      hotSwap: { en: 'Supported (5-pin)', vi: 'Có hỗ trợ (5-pin)' },
      keycapMaterial: { en: 'PBT or thick ABS', vi: 'PBT hoặc ABS dày' },
      connectivity: { en: 'Wired USB-C only', vi: 'Chỉ dây USB-C' },
      firmware: { en: 'Configurable keymap layer', vi: 'Hỗ trợ gán lại phím theo lớp' },
    },
    features: [
      { en: 'Full standard navigation cluster spacing', vi: 'Giữ nguyên khoảng cách cụm điều hướng chuẩn' },
      { en: 'No internal lithium battery', vi: 'Không sử dụng pin lithium bên trong' },
    ],
    advantages: [
      { en: 'Instant familiarity with standard key spacing', vi: 'Dễ làm quen ngay nhờ bố cục tiêu chuẩn' },
      { en: 'Predictable long-term wired operation', vi: 'Ổn định dài hạn qua cáp USB-C' },
    ],
    limitations: [
      { en: 'Wider desk footprint than 65% or 75%', vi: 'Chiếm diện tích bàn rộng hơn 65% hoặc 75%' },
      { en: 'Less portable due to wired heavy shell', vi: 'Kém cơ động hơn do vỏ nặng và dùng dây' },
    ],
    targetUser: {
      en: 'Stationary desk setups prioritizing classic cluster spacing over portability.',
      vi: 'Góc máy cố định ưu tiên khoảng cách cụm phím chuẩn hơn tính di động.',
    },
    editorialFocus: {
      en: 'Standard cluster spacing and wired simplicity.',
      vi: 'Khoảng cách cụm chuẩn và sự đơn giản có dây.',
    },
  },
  {
    id: 'demo-kb-65-compact',
    name: {
      en: '65% Travel Compact (Demo C)',
      vi: 'Mẫu 65% Di động (Minh họa C)',
    },
    brand: { en: 'Demo Archetype', vi: 'Mẫu minh họa' },
    category: 'keyboards',
    dataStatus: 'demo',
    diagramType: 'keyboard-blueprint',
    imageAlt: {
      en: 'Keyboard size comparison blueprint illustrating the 65% Travel Compact demonstration archetype.',
      vi: 'Bản vẽ so sánh kích thước bàn phím minh họa mẫu 65% di động.',
    },
    summary: {
      en: 'Minimal backpack footprint that retains arrow keys while placing F1–F12 onto a secondary layer.',
      vi: 'Kích thước siêu gọn trong balo, vẫn giữ phím mũi tên và chuyển hàng F1–F12 sang lớp phím phụ.',
    },
    specs: {
      layout: { en: '65% (66–68 keys)', vi: '65% (66–68 phím)' },
      caseMaterial: { en: 'Lightweight polymer class', vi: 'Nhóm vỏ nhựa nhẹ' },
      mounting: { en: 'Gasket or tray (model dependent)', vi: 'Gasket hoặc tray (tùy phiên bản)' },
      switchOption: { en: 'MX-style mechanical', vi: 'Switch cơ chuẩn MX' },
      hotSwap: null,
      keycapMaterial: { en: 'PBT (textured)', vi: 'PBT (bề mặt nhám)' },
      connectivity: { en: 'USB-C + Bluetooth', vi: 'USB-C + Bluetooth' },
      firmware: { en: 'Layer remapping support', vi: 'Hỗ trợ gán lại lớp phím Fn' },
    },
    features: [
      { en: 'Dedicated arrow keys in small shell', vi: 'Có cụm phím mũi tên riêng trong thân nhỏ gọn' },
      { en: 'Easy slip-in fit alongside laptops', vi: 'Dễ bỏ gọn chung ngăn túi với laptop' },
    ],
    advantages: [
      { en: 'Maximizes horizontal space for mouse movement', vi: 'Tối đa hóa không gian di chuyển chuột' },
      { en: 'Lightest footprint for mobile kits', vi: 'Nhẹ và gọn nhất cho bộ đồ làm việc di động' },
    ],
    limitations: [
      { en: 'F1–F12 require holding Fn key combinations', vi: 'Hàng F1–F12 cần bấm tổ hợp phím Fn' },
      { en: 'Fewer dedicated Home/End/PgUp keys', vi: 'Ít phím điều hướng chuyên biệt' },
    ],
    targetUser: {
      en: 'Laptop commuters and minimalists who rarely touch dedicated function keys.',
      vi: 'Người hay mang laptop ra ngoài và ít khi dùng tới hàng phím chức năng riêng.',
    },
    editorialFocus: {
      en: 'Minimum footprint with dedicated arrow keys.',
      vi: 'Kích thước tối thiểu vẫn giữ phím mũi tên.',
    },
  },
];
