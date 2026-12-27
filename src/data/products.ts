import type { ComparisonProduct, ComparisonSpecGroup, ReviewCategory } from './types';

export const DEFAULT_COMPARE_IDS: readonly string[] = [
  'demo-laptop-ultralight',
  'demo-laptop-balanced',
];

export const CATEGORY_SPEC_SCHEMAS: Record<ReviewCategory, ComparisonSpecGroup[]> = {
  laptops: [
    {
      id: 'performance',
      title: { en: 'Performance & Memory', vi: 'Hiệu năng & Bộ nhớ' },
      fields: [
        { key: 'processor', label: { en: 'Processor', vi: 'Vi xử lý' } },
        { key: 'ram', label: { en: 'RAM', vi: 'RAM' } },
        { key: 'storage', label: { en: 'Storage', vi: 'Lưu trữ' } },
        { key: 'graphics', label: { en: 'Graphics', vi: 'Đồ họa' } },
      ],
    },
    {
      id: 'display-portability',
      title: { en: 'Display & Portability', vi: 'Màn hình & Di động' },
      fields: [
        { key: 'display', label: { en: 'Display', vi: 'Màn hình' } },
        { key: 'weight', label: { en: 'Weight', vi: 'Trọng lượng' } },
      ],
    },
    {
      id: 'power-io',
      title: { en: 'Power & Connectivity', vi: 'Pin & Kết nối' },
      fields: [
        { key: 'battery', label: { en: 'Battery', vi: 'Pin' } },
        { key: 'connectivity', label: { en: 'Connectivity', vi: 'Kết nối' } },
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
  mice: [
    {
      id: 'ergonomics',
      title: { en: 'Shape & Build', vi: 'Dáng cầm & Vỏ' },
      fields: [
        { key: 'shape', label: { en: 'Shape profile', vi: 'Kiểu dáng' } },
        { key: 'weightClass', label: { en: 'Weight class', vi: 'Nhóm trọng lượng' } },
        { key: 'dimensions', label: { en: 'Dimensions', vi: 'Kích thước' } },
      ],
    },
    {
      id: 'tracking',
      title: { en: 'Tracking & Input', vi: 'Cảm biến & Nút bấm' },
      fields: [
        { key: 'sensorClass', label: { en: 'Sensor class', vi: 'Nhóm cảm biến' } },
        { key: 'switches', label: { en: 'Primary switches', vi: 'Công tắc chính' } },
        { key: 'polling', label: { en: 'Polling mode', vi: 'Chế độ polling' } },
      ],
    },
    {
      id: 'power',
      title: { en: 'Connectivity & Power', vi: 'Kết nối & Pin' },
      fields: [
        { key: 'connectivity', label: { en: 'Connectivity', vi: 'Kết nối' } },
        { key: 'battery', label: { en: 'Battery design', vi: 'Thiết kế nguồn pin' } },
      ],
    },
  ],
  accessories: [
    {
      id: 'standards',
      title: { en: 'Power, Data & Display', vi: 'Nguồn, Dữ liệu & Xuất hình' },
      fields: [
        { key: 'powerDelivery', label: { en: 'Power Delivery', vi: 'Chuẩn sạc PD' } },
        { key: 'dataThroughput', label: { en: 'Data throughput', vi: 'Tốc độ dữ liệu' } },
        { key: 'displayAltMode', label: { en: 'Display Alt Mode', vi: 'Xuất hình Alt Mode' } },
      ],
    },
    {
      id: 'physical-spec',
      title: { en: 'Physical & Standards', vi: 'Cấu tạo & Chứng nhận' },
      fields: [
        { key: 'connectorType', label: { en: 'Connectors', vi: 'Đầu kết nối' } },
        { key: 'lengthOrForm', label: { en: 'Length / Form factor', vi: 'Chiều dài / Kiểu dáng' } },
        { key: 'certification', label: { en: 'Certification listing', vi: 'Hồ sơ chứng nhận' } },
      ],
    },
  ],
};

/**
 * Demonstration-only archetype catalog.
 * These entries are NOT real retail SKUs and intentionally omit fabricated prices,
 * ratings, benchmarks, citations, and hands-on testing claims.
 */
export const COMPARISON_PRODUCTS: ComparisonProduct[] = [
  // ---------- LAPTOPS ----------
  {
    id: 'demo-laptop-ultralight',
    name: {
      en: 'Ultralight 13" Profile (Demo A)',
      vi: 'Mẫu Ultralight 13" (Minh họa A)',
    },
    brand: { en: 'Demo Archetype', vi: 'Mẫu minh họa' },
    category: 'laptops',
    dataStatus: 'demonstration',
    image: '/src/assets/images/review_laptop_profile_1798090871032.jpg',
    imageAlt: {
      en: 'Minimalist thin aluminum laptop profile illustrating the Ultralight 13-inch demonstration archetype.',
      vi: 'Góc nghiêng máy tính xách tay nhôm mỏng minh họa nhóm thiết bị Ultralight 13 inch.',
    },
    summary: {
      en: 'A low-mass portable profile prioritizing quiet acoustics, daily travel ease, and compact desk footprint.',
      vi: 'Cấu hình di động gọn nhẹ ưu tiên độ yên tĩnh, sự thuận tiện khi di chuyển và diện tích đặt máy nhỏ.',
    },
    specs: {
      processor: {
        en: 'Low-power mobile CPU class (exact SKU pending)',
        vi: 'Nhóm CPU di động tiết kiệm điện (chưa gắn mã SKU)',
      },
      ram: { en: '16 GB unified / soldered', vi: '16 GB hàn liền' },
      storage: { en: '512 GB NVMe SSD', vi: '512 GB NVMe SSD' },
      graphics: { en: 'Integrated graphics', vi: 'Đồ họa tích hợp' },
      display: { en: '13.3" matte IPS-class, 60 Hz', vi: '13.3" nhám IPS-class, 60 Hz' },
      weight: { en: 'Under 1.3 kg class', vi: 'Nhóm dưới 1.3 kg' },
      battery: null,
      connectivity: {
        en: '2× USB-C (PD/Display), 3.5 mm audio',
        vi: '2× USB-C (PD/Display), jack 3.5 mm',
      },
    },
    features: [
      { en: 'Silent or low-fan idle profile', vi: 'Vận hành êm ái ở tác vụ nhẹ' },
      { en: 'Single-cable USB-C charging class', vi: 'Hỗ trợ sạc một dây qua USB-C' },
    ],
    advantages: [
      { en: 'Minimal carrying weight for commuting', vi: 'Trọng lượng nhẹ, phù hợp mang đi hằng ngày' },
      { en: 'Low glare on matte panel under office lighting', vi: 'Bề mặt nhám giảm lóa dưới ánh đèn văn phòng' },
    ],
    limitations: [
      { en: 'Limited port variety often requires a hub', vi: 'Số cổng ít, thường cần thêm bộ chuyển đổi' },
      { en: 'Soldered memory restricts later expansion', vi: 'RAM hàn liền khó nâng cấp về sau' },
    ],
    targetUser: {
      en: 'Writers, students, and remote workers prioritizing mobility and quiet document work.',
      vi: 'Người viết lách, sinh viên và nhân viên làm việc từ xa ưu tiên tính cơ động và sự yên tĩnh.',
    },
    editorialFocus: {
      en: 'Mobility and low noise over raw sustained power.',
      vi: 'Ưu tiên tính di động và sự yên tĩnh hơn công suất tải nặng.',
    },
  },
  {
    id: 'demo-laptop-creator',
    name: {
      en: 'Creator 15" Profile (Demo B)',
      vi: 'Mẫu Creator 15" (Minh họa B)',
    },
    brand: { en: 'Demo Archetype', vi: 'Mẫu minh họa' },
    category: 'laptops',
    dataStatus: 'demonstration',
    image: '/src/assets/images/review_laptop_profile_1798090871032.jpg',
    imageAlt: {
      en: 'Aluminum laptop profile illustrating the Creator 15-inch demonstration archetype.',
      vi: 'Góc nghiêng máy tính xách tay minh họa nhóm thiết bị Creator 15 inch.',
    },
    summary: {
      en: 'A larger workspace profile designed around sustained creative loads, broader port selection, and roomier cooling.',
      vi: 'Cấu hình không gian làm việc rộng rãi hướng tới tải công việc sáng tạo kéo dài, nhiều cổng kết nối và tản nhiệt thoáng.',
    },
    specs: {
      processor: {
        en: 'Performance mobile CPU class (exact SKU pending)',
        vi: 'Nhóm CPU di động hiệu năng cao (chưa gắn mã SKU)',
      },
      ram: { en: '32 GB (upgrade slot varies by chassis)', vi: '32 GB (khả năng nâng cấp tùy khung máy)' },
      storage: { en: '1 TB NVMe SSD', vi: '1 TB NVMe SSD' },
      graphics: { en: 'Discrete laptop GPU class', vi: 'Nhóm GPU rời cho laptop' },
      display: { en: '15.6" high-color panel, 120 Hz', vi: '15.6" độ phủ màu rộng, 120 Hz' },
      weight: { en: '1.8–2.1 kg class', vi: 'Nhóm 1.8–2.1 kg' },
      battery: null,
      connectivity: {
        en: '2× USB-C, 2× USB-A, HDMI, SD reader, 3.5 mm',
        vi: '2× USB-C, 2× USB-A, HDMI, khe thẻ SD, 3.5 mm',
      },
    },
    features: [
      { en: 'Dedicated card reader and full-size HDMI', vi: 'Khe thẻ SD và cổng HDMI tiêu chuẩn' },
      { en: 'Higher thermal headroom for long exports', vi: 'Dư địa tản nhiệt lớn hơn cho tác vụ xuất file dài' },
    ],
    advantages: [
      { en: 'Comfortable screen area for timelines and split views', vi: 'Màn hình lớn thuận tiện cho dựng phim và chia đôi cửa sổ' },
      { en: 'Reduced dongle reliance for external gear', vi: 'Hạn chế phụ thuộc adapter khi gắn thiết bị ngoại vi' },
    ],
    limitations: [
      { en: 'Heavier total bag weight with power adapter', vi: 'Tổng trọng lượng kèm sạc lớn hơn khi di chuyển' },
      { en: 'Noticeably louder fans under sustained loads', vi: 'Tiếng quạt rõ hơn khi chạy tác vụ nặng liên tục' },
    ],
    targetUser: {
      en: 'Designers, editors, and engineers who work mostly at a desk with occasional travel.',
      vi: 'Nhà thiết kế, biên tập viên và kỹ sư chủ yếu làm việc tại bàn nhưng đôi lúc cần di chuyển.',
    },
    editorialFocus: {
      en: 'Screen space, ports, and thermal headroom.',
      vi: 'Ưu tiên không gian hiển thị, cổng kết nối và tản nhiệt.',
    },
  },
  {
    id: 'demo-laptop-balanced',
    name: {
      en: 'Balanced 14" Profile (Demo C)',
      vi: 'Mẫu Balanced 14" (Minh họa C)',
    },
    brand: { en: 'Demo Archetype', vi: 'Mẫu minh họa' },
    category: 'laptops',
    dataStatus: 'demonstration',
    diagramType: 'display-matrix',
    imageAlt: {
      en: 'Display luminance and matrix diagram illustrating the Balanced 14-inch demonstration archetype.',
      vi: 'Sơ đồ hiển thị minh họa nhóm thiết bị Balanced 14 inch.',
    },
    summary: {
      en: 'A middle-ground 14-inch configuration attempting to balance backpack portability with everyday port practicality.',
      vi: 'Cấu hình 14 inch cân bằng giữa sự gọn nhẹ trong balo và các cổng kết nối thiết yếu hằng ngày.',
    },
    specs: {
      processor: {
        en: 'Mid-tier mobile CPU class (exact SKU pending)',
        vi: 'Nhóm CPU di động tầm trung (chưa gắn mã SKU)',
      },
      ram: { en: '16 GB unified / soldered', vi: '16 GB hàn liền' },
      storage: { en: '512 GB NVMe SSD', vi: '512 GB NVMe SSD' },
      graphics: { en: 'Integrated graphics', vi: 'Đồ họa tích hợp' },
      display: { en: '14" matte IPS-class, 90–120 Hz', vi: '14" nhám IPS-class, 90–120 Hz' },
      weight: { en: '1.4–1.55 kg class', vi: 'Nhóm 1.4–1.55 kg' },
      battery: null,
      connectivity: {
        en: '2× USB-C, 1× USB-A, HDMI, 3.5 mm audio',
        vi: '2× USB-C, 1× USB-A, HDMI, jack 3.5 mm',
      },
    },
    features: [
      { en: 'Retains legacy USB-A and HDMI ports', vi: 'Giữ lại cổng USB-A và HDMI cơ bản' },
      { en: 'Compact footprint with smooth refresh rate', vi: 'Kích thước gọn cùng tần số quét mượt' },
    ],
    advantages: [
      { en: 'Practical compromise for mixed office and travel', vi: 'Sự dung hòa thực tế giữa làm văn phòng và đi lại' },
      { en: 'Fewer adapters needed than ultra-thin shells', vi: 'Ít cần adapter hơn nhóm máy siêu mỏng' },
    ],
    limitations: [
      { en: 'Less graphics headroom than discrete GPU models', vi: 'Không mạnh về đồ họa bằng nhóm có GPU rời' },
      { en: 'Heavier than minimalist 13-inch travel builds', vi: 'Nặng hơn các dòng 13 inch chuyên di động' },
    ],
    targetUser: {
      en: 'General professionals wanting one dependable laptop without extreme trade-offs.',
      vi: 'Người dùng văn phòng cần một chiếc máy ổn định, không đánh đổi quá lớn ở mặt nào.',
    },
    editorialFocus: {
      en: 'Balanced portability and practical I/O.',
      vi: 'Cân bằng giữa tính cơ động và cổng kết nối thực tế.',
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
    dataStatus: 'demonstration',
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
    dataStatus: 'demonstration',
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
    dataStatus: 'demonstration',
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
    dataStatus: 'demonstration',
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
    dataStatus: 'demonstration',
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
    dataStatus: 'demonstration',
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
    dataStatus: 'demonstration',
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
    dataStatus: 'demonstration',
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
    dataStatus: 'demonstration',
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

  // ---------- MICE ----------
  {
    id: 'demo-mouse-ergo',
    name: {
      en: 'Asymmetric Ergo Wireless (Demo A)',
      vi: 'Mẫu Chuột Công thái học (Minh họa A)',
    },
    brand: { en: 'Demo Archetype', vi: 'Mẫu minh họa' },
    category: 'mice',
    dataStatus: 'demonstration',
    image: '/src/assets/images/review_wireless_mouse_1798090870956.jpg',
    imageAlt: {
      en: 'Minimalist matte wireless mouse illustrating the Asymmetric Ergo demonstration archetype.',
      vi: 'Chuột không dây tối giản minh họa mẫu công thái học bất đối xứng.',
    },
    summary: {
      en: 'Right-handed sculpted shell built around relaxed palm contact and long office or editing sessions.',
      vi: 'Thân chuột uốn cong cho tay phải, hướng tới tư thế ôm tay thoải mái trong các phiên làm việc dài.',
    },
    specs: {
      shape: { en: 'Right-handed ergonomic', vi: 'Công thái học tay phải' },
      weightClass: { en: '75–95 g class', vi: 'Nhóm 75–95 g' },
      dimensions: null,
      sensorClass: { en: 'Optical desktop sensor class', vi: 'Nhóm cảm biến quang học văn phòng' },
      switches: { en: 'Standard tactile micro-switches', vi: 'Micro-switch cơ bản' },
      polling: { en: 'Up to 1000 Hz (2.4 GHz / wired)', vi: 'Lên tới 1000 Hz (2.4 GHz / dây)' },
      connectivity: { en: 'USB-C, 2.4 GHz RF, Bluetooth', vi: 'USB-C, 2.4 GHz RF, Bluetooth' },
      battery: { en: 'Rechargeable internal cell', vi: 'Pin sạc tích hợp' },
    },
    features: [
      { en: 'Contoured thumb rest profile', vi: 'Gờ tựa ngón cái thoải mái' },
      { en: 'Multi-mode host switching', vi: 'Chuyển đổi linh hoạt giữa nhiều máy' },
    ],
    advantages: [
      { en: 'Supports relaxed palm grip posture', vi: 'Hỗ trợ tư thế cầm ôm tay thả lỏng' },
      { en: 'Switches cleanly between desktop and laptop', vi: 'Chuyển nhanh giữa máy bàn và laptop' },
    ],
    limitations: [
      { en: 'Not suited to left-handed use', vi: 'Không phù hợp với người thuận tay trái' },
      { en: 'Slightly bulkier in slim laptop sleeves', vi: 'Hơi dày khi nhét vào túi laptop mỏng' },
    ],
    targetUser: {
      en: 'Right-handed desk users working long hours with documents, spreadsheets, or editing tools.',
      vi: 'Người dùng tay phải làm việc nhiều giờ với văn bản, bảng tính hoặc phần mềm dựng.',
    },
    editorialFocus: {
      en: 'Relaxed right-hand palm support.',
      vi: 'Nâng đỡ lòng bàn tay phải thoải mái.',
    },
  },
  {
    id: 'demo-mouse-symm',
    name: {
      en: 'Symmetrical Lightweight (Demo B)',
      vi: 'Mẫu Chuột Đối xứng Nhẹ (Minh họa B)',
    },
    brand: { en: 'Demo Archetype', vi: 'Mẫu minh họa' },
    category: 'mice',
    dataStatus: 'demonstration',
    image: '/src/assets/images/review_wireless_mouse_1798090870956.jpg',
    imageAlt: {
      en: 'Minimalist wireless mouse illustrating the Symmetrical Lightweight demonstration archetype.',
      vi: 'Chuột không dây minh họa mẫu đối xứng trọng lượng nhẹ.',
    },
    summary: {
      en: 'Neutral ambidextrous outline geared toward agile pointer movement, lower hand mass, and claw/fingertip grips.',
      vi: 'Dáng đối xứng trung tính hướng tới thao tác linh hoạt, trọng lượng nhẹ và kiểu cầm claw/fingertip.',
    },
    specs: {
      shape: { en: 'Symmetrical low-hump', vi: 'Đối xứng gù thấp' },
      weightClass: { en: '50–65 g class', vi: 'Nhóm 50–65 g' },
      dimensions: null,
      sensorClass: { en: 'Optical low-latency sensor class', vi: 'Nhóm cảm biến quang học độ trễ thấp' },
      switches: { en: 'Optical or crisp mechanical switches', vi: 'Switch quang học hoặc cơ sắc nét' },
      polling: { en: '1000 Hz+ (wired / RF receiver)', vi: '1000 Hz+ (dây / đầu thu RF)' },
      connectivity: { en: 'USB-C, 2.4 GHz RF', vi: 'USB-C, 2.4 GHz RF' },
      battery: { en: 'Rechargeable internal cell', vi: 'Pin sạc tích hợp' },
    },
    features: [
      { en: 'Low mass reduces wrist inertia', vi: 'Trọng lượng nhẹ giảm quán tính cổ tay' },
      { en: 'Neutral shell supports varied grips', vi: 'Dáng trung tính hợp nhiều kiểu cầm' },
    ],
    advantages: [
      { en: 'Agile pointing feel for fast cursor travel', vi: 'Cảm giác di chuyển nhanh và linh hoạt' },
      { en: 'Easier packability in compact pouches', vi: 'Dễ cất trong túi phụ kiện nhỏ' },
    ],
    limitations: [
      { en: 'Less passive palm support than ergo shapes', vi: 'Ít nâng đỡ lòng bàn tay hơn dáng công thái học' },
      { en: 'Often omits Bluetooth for multi-host desks', vi: 'Thường lược bỏ Bluetooth cho nhu cầu đa máy' },
    ],
    targetUser: {
      en: 'Users who prefer light fingertip control and symmetrical shapes.',
      vi: 'Người thích cảm giác nhẹ tay và dáng đối xứng trung tính.',
    },
    editorialFocus: {
      en: 'Low weight and agile symmetrical handling.',
      vi: 'Trọng lượng nhẹ và thao tác đối xứng linh hoạt.',
    },
  },

  // ---------- ACCESSORIES ----------
  {
    id: 'demo-acc-pd-cable',
    name: {
      en: 'USB-C 100W Charge Cable (Demo A)',
      vi: 'Mẫu Cáp USB-C 100W (Minh họa A)',
    },
    brand: { en: 'Demo Archetype', vi: 'Mẫu minh họa' },
    category: 'accessories',
    dataStatus: 'demonstration',
    diagramType: 'cable-spec',
    imageAlt: {
      en: 'USB-C capability diagram illustrating the 100W charging cable demonstration archetype.',
      vi: 'Sơ đồ chuẩn USB-C minh họa mẫu cáp sạc 100W.',
    },
    summary: {
      en: 'Flexible power-focused cable meant for laptops and phones when high-speed data or external video are unnecessary.',
      vi: 'Dây mềm chuyên cấp nguồn cho laptop và điện thoại khi không cần truyền dữ liệu tốc độ cao hay xuất hình.',
    },
    specs: {
      powerDelivery: { en: 'Up to 100W (20V/5A e-marker)', vi: 'Lên tới 100W (chip e-marker 20V/5A)' },
      dataThroughput: { en: 'USB 2.0 (480 Mbps)', vi: 'USB 2.0 (480 Mbps)' },
      displayAltMode: { en: 'Not supported', vi: 'Không hỗ trợ' },
      connectorType: { en: 'USB-C to USB-C', vi: 'USB-C sang USB-C' },
      lengthOrForm: { en: '2 m braided cable', vi: 'Dây bện dài 2 m' },
      certification: null,
    },
    features: [
      { en: 'Long reach for wall outlets and desks', vi: 'Chiều dài thoải mái cho ổ cắm xa bàn' },
      { en: 'Thinner, more flexible jacket than 40 Gbps cables', vi: 'Thân dây mềm hơn cáp tốc độ cao 40 Gbps' },
    ],
    advantages: [
      { en: 'Easy to coil and pack in travel bags', vi: 'Dễ cuộn gọn mang theo khi đi lại' },
      { en: 'Handles mainstream laptop PD wattage', vi: 'Đáp ứng mức sạc PD của đa số laptop phổ thông' },
    ],
    limitations: [
      { en: 'Slow for external SSD file transfers', vi: 'Tốc độ chậm nếu chép file từ SSD rời' },
      { en: 'Cannot drive external USB-C monitors', vi: 'Không xuất được tín hiệu hình ảnh ra màn hình' },
    ],
    targetUser: {
      en: 'Travelers needing one flexible charging cable for phone and laptop.',
      vi: 'Người đi lại cần một sợi dây dài, mềm gọn chỉ để sạc điện thoại và laptop.',
    },
    editorialFocus: {
      en: 'Flexible power delivery without video/data bulk.',
      vi: 'Cấp nguồn linh hoạt, dây mềm không cồng kềnh.',
    },
  },
  {
    id: 'demo-acc-fullspec-cable',
    name: {
      en: 'USB4 / Full-Featured Cable (Demo B)',
      vi: 'Mẫu Cáp USB4 Đa năng (Minh họa B)',
    },
    brand: { en: 'Demo Archetype', vi: 'Mẫu minh họa' },
    category: 'accessories',
    dataStatus: 'demonstration',
    diagramType: 'usb-topology',
    imageAlt: {
      en: 'USB topology diagram illustrating the full-featured USB4 cable demonstration archetype.',
      vi: 'Sơ đồ kết nối USB minh họa mẫu cáp USB4 đa năng.',
    },
    summary: {
      en: 'Single-cable desktop link combining power delivery, external monitor video, and fast storage data.',
      vi: 'Kết nối một dây trên bàn làm việc tích hợp cấp nguồn, xuất hình màn hình rời và truyền dữ liệu nhanh.',
    },
    specs: {
      powerDelivery: { en: 'Up to 240W EPR class', vi: 'Nhóm lên tới 240W EPR' },
      dataThroughput: { en: 'Up to 40 Gbps (passive class)', vi: 'Lên tới 40 Gbps (nhóm thụ động)' },
      displayAltMode: { en: 'DisplayPort Alt Mode supported', vi: 'Có hỗ trợ DisplayPort Alt Mode' },
      connectorType: { en: 'USB-C to USB-C', vi: 'USB-C sang USB-C' },
      lengthOrForm: { en: '0.8–1.0 m shielded cable', vi: 'Dây bọc chống nhiễu 0.8–1.0 m' },
      certification: null,
    },
    features: [
      { en: 'Unified power, video, and data path', vi: 'Gộp chung nguồn điện, hình ảnh và dữ liệu' },
      { en: 'Shorter passive signal integrity span', vi: 'Chiều dài ngắn đảm bảo chất lượng tín hiệu thụ động' },
    ],
    advantages: [
      { en: 'Replaces separate charger and display cables at a dock', vi: 'Thay thế nhiều dây sạc và xuất hình tại bàn làm việc' },
      { en: 'High throughput for external NVMe enclosures', vi: 'Băng thông cao cho hộp ổ cứng NVMe rời' },
    ],
    limitations: [
      { en: 'Stiffer, thicker jacket resists tight coiling', vi: 'Dây dày và cứng hơn, khó cuộn chặt' },
      { en: 'Shorter reach restricts distant power bricks', vi: 'Độ dài ngắn hạn chế tầm với tới ổ cắm xa' },
    ],
    targetUser: {
      en: 'Dock and external monitor users seeking a single-cable desk setup.',
      vi: 'Người dùng dock và màn hình rời muốn gọn gàng với một dây duy nhất.',
    },
    editorialFocus: {
      en: 'Full power, video, and data on one link.',
      vi: 'Đầy đủ nguồn, xuất hình và dữ liệu trên một dây.',
    },
  },
];
