import type { Article } from './types';

export const ARTICLES: Article[] = [
  {
    id: 'mechanical-keyboard-reference',
    slug: 'mechanical-keyboards-fundamentals-and-review-template',
    kind: 'review',
    category: 'keyboards',
    featured: true,
    isTemplate: true,
    image: '/src/assets/images/hero_mechanical_keyboard_1798090870396.jpg',
    imageAlt: {
      en: 'Anodized silver aluminum 75 percent mechanical keyboard with off-white and charcoal PBT keycaps on a pale travertine surface.',
      vi: 'Bàn phím cơ nhôm phay bạc bố cục 75% với bộ phím PBT trắng ngà và xám than đặt trên nền đá travertine sáng màu.',
    },
    imageCaption: {
      en: 'Fig. 1 — Reference photograph depicting a typical compact aluminum 75% layout. Illustrative imagery only; not a specific retail review unit.',
      vi: 'Hình 1 — Ảnh minh họa bố cục bàn phím nhôm 75% phổ biến. Hình ảnh mang tính tham chiếu, không đại diện cho một mẫu bán lẻ cụ thể.',
    },
    title: {
      en: 'Mechanical Keyboards: Fundamentals & Structured Review Template',
      vi: 'Bàn phím cơ: Kiến thức nền tảng và khung đánh giá chuẩn',
    },
    subtitle: {
      en: 'How layouts, switches, keycaps, mounting styles, and connectivity shape daily typing—paired with a transparent nine-section evaluation template.',
      vi: 'Cách bố cục, switch, keycap, cấu trúc lắp đặt và kết nối định hình cảm giác gõ mỗi ngày—kèm theo khung đánh giá chín phần minh bạch.',
    },
    summary: {
      en: 'An accessible guide to how mechanical keyboards work, paired with clearly labeled placeholders ready for hands-on product reviews without fabricated specs or claims.',
      vi: 'Hướng dẫn dễ hiểu về nguyên lý bàn phím cơ, kết hợp các mục giữ chỗ rõ ràng sẵn sàng cho bài đánh giá thực tế mà không tự bịa số liệu.',
    },
    publishedDate: {
      en: 'December 2026',
      vi: 'Tháng 12, 2026',
    },
    readingTimeMinutes: 12,
    author: 'Kolper Editorial Desk',
    authorId: 'kolper-editorial-desk',
    evaluationBasis: 'template',
    statusNote: {
      en: 'Reference Template — Review-unit measurements marked as placeholders pending direct evaluation.',
      vi: 'Khung tham chiếu — Các số liệu thực tế trên thiết bị mẫu được để dạng giữ chỗ cho tới khi đo trực tiếp.',
    },
    tags: ['mechanical keyboard', 'switches', 'keycaps', 'layouts', '60%', '65%', '75%', 'tkl', 'usb-c', 'pbt', 'abs', 'bàn phím cơ'],
    sections: [
      {
        id: 'introduction',
        index: '01',
        title: { en: 'Introduction', vi: 'Mở đầu' },
        paragraphs: [
          {
            text: {
              en: 'A mechanical keyboard replaces the single flexible rubber dome sheet found in most budget keyboards with an individual physical switch beneath every key. That difference changes more than sound or durability: it allows independent choice of travel distance, feedback shape, key layout, and long-term repairability.',
              vi: 'Bàn phím cơ thay thế tấm cao su liền khối trên phần lớn bàn phím phổ thông bằng một công tắc vật lý riêng biệt dưới mỗi phím bấm. Sự khác biệt này không chỉ nằm ở âm thanh hay độ bền, mà còn mở ra khả năng lựa chọn hành trình, cảm giác phản hồi, bố cục và khả năng sửa chữa lâu dài.',
            },
            evidence: 'research',
          },
          {
            text: {
              en: 'This inaugural Kolper edition serves two purposes. First, it explains mechanical keyboard fundamentals in plain language for readers researching their first thoughtful purchase. Second, it establishes a transparent nine-section review framework where unverified product numbers remain visibly open until a physical unit is examined directly.',
              vi: 'Chuyên đề đầu tiên của Kolper hướng tới hai mục đích: thứ nhất là giải thích nguyên lý bàn phím cơ bằng ngôn ngữ gần gũi cho người mới tìm hiểu; thứ hai là thiết lập khung đánh giá chín phần minh bạch, giữ nguyên trạng thái chờ đối với các thông số chưa có thiết bị kiểm chứng trực tiếp.',
            },
            evidence: 'analysis',
          },
        ],
      },
      {
        id: 'overview',
        index: '02',
        title: { en: 'Product Overview & Layout Fundamentals', vi: 'Tổng quan sản phẩm & bố cục phím' },
        paragraphs: [
          {
            text: {
              en: 'In a completed product review, this section identifies the exact retail model, regional layout variant (ANSI or ISO), box contents, and official manufacturer positioning. Because this edition is a reusable template, unit-specific identifiers remain open placeholders.',
              vi: 'Trong bài đánh giá sản phẩm cụ thể, phần này ghi rõ tên model thương mại, chuẩn bố cục khu vực (ANSI hoặc ISO), phụ kiện đi kèm hộp và định vị từ nhà sản xuất. Vì đây là bản khung tham chiếu, các thông tin riêng của mẫu máy được giữ ở trạng thái chờ.',
            },
            evidence: 'tested',
          },
          {
            text: {
              en: 'Before comparing brands or switch specs, layout choice has the largest immediate impact on desk ergonomics. Smaller keyboards reclaim right-hand mouse space and bring the shoulders closer to a neutral angle; larger boards keep every navigation and numeric key immediately accessible without remembering secondary layers.',
              vi: 'Trước khi so sánh thương hiệu hay thông số switch, lựa chọn bố cục phím mới là yếu tố tác động rõ rệt nhất đến tư thế làm việc. Bàn phím nhỏ hơn giúp trả lại không gian di chuột và giữ vai ở góc thoải mái hơn; bàn phím lớn giữ toàn bộ phím điều hướng và phím số ngay trước mắt mà không cần nhớ lớp phím phụ.',
            },
            evidence: 'analysis',
          },
        ],
        interactiveModule: 'keyboard-layouts',
      },
      {
        id: 'design-build',
        index: '03',
        title: { en: 'Design, Build Quality & Keycap Materials', vi: 'Thiết kế, độ hoàn thiện & vật liệu keycap' },
        paragraphs: [
          {
            text: {
              en: 'A keyboard’s enclosure, internal mounting style, and stabilizer tuning govern how firm, hollow, or consistent it feels across the whole surface. Common enclosures range from lightweight injection-molded plastics (ABS or polycarbonate) to CNC-machined aluminum, which increases desk stability and lowers unwanted chassis movement.',
              vi: 'Phần vỏ, kiểu ngàm gắn mạch (mounting style) và cách cân chỉnh thanh cân bằng (stabilizer) quyết định bàn phím tạo cảm giác đầm chắc, rỗng hay đồng đều trên toàn bộ bề mặt. Vỏ phổ biến trải dài từ nhựa đúc nhẹ (ABS, polycarbonate) đến nhôm gia công CNC giúp bàn phím bám bàn vững hơn.',
            },
            evidence: 'research',
          },
          {
            text: {
              en: 'Internally, mounting architecture defines whether the plate holding the switches sits rigidly screwed to the case (tray mount or top mount) or cushioned by flexible silicone strips (gasket mount). Neither design is universally better—rigid mounts feel crisp and predictable, while cushioned mounts subtly soften sharp bottom-out impacts.',
              vi: 'Bên trong, kiến trúc ngàm quyết định tấm plate giữ switch được bắt vít cứng vào vỏ (tray mount, top mount) hay được đệm qua các dải silicone đàn hồi (gasket mount). Không có thiết kế nào vượt trội tuyệt đối: ngàm cứng cho phản hồi dứt khoát, còn ngàm đệm giúp làm dịu chấn động khi gõ chạm đáy.',
            },
            evidence: 'analysis',
          },
        ],
        subheadings: [
          {
            title: { en: 'Keycap materials and legend durability', vi: 'Vật liệu keycap và độ bền ký tự' },
            paragraphs: [
              {
                text: {
                  en: 'Keycaps are the only surface your fingertips touch for hours each day. Material formulation and legend printing method shape both long-term wear and the subtle pitch of each keypress.',
                  vi: 'Keycap là bộ phận duy nhất tiếp xúc trực tiếp với đầu ngón tay nhiều giờ mỗi ngày. Loại nhựa và kỹ thuật in ký tự ảnh hưởng trực tiếp tới tốc độ mài bóng theo thời gian lẫn âm sắc của từng phím.',
                },
                evidence: 'research',
              },
            ],
          },
        ],
        interactiveModule: 'keycap-materials',
      },
      {
        id: 'specifications',
        index: '04',
        title: { en: 'Specifications, Switch Types & Connectivity', vi: 'Thông số kỹ thuật, loại switch & kết nối' },
        paragraphs: [
          {
            text: {
              en: 'Official specifications should always be logged separately from subjective impressions. Below is the structured specification register ready for a specific keyboard review unit, followed by accessible reference guides for switch mechanisms and connectivity modes.',
              vi: 'Thông số chính thức luôn cần được tách riêng khỏi cảm nhận chủ quan. Dưới đây là bảng thông số chuẩn sẵn sàng cập nhật khi có thiết bị thực tế, nối tiếp bằng phần giải thích trực quan về cơ chế switch và chuẩn kết nối.',
            },
            evidence: 'analysis',
          },
        ],
        specs: [
          {
            label: { en: 'Model & revision', vi: 'Tên mẫu & phiên bản' },
            value: { en: '[Insert official model name & SKU]', vi: '[Điền tên model chính thức & mã SKU]' },
            evidence: 'verified',
          },
          {
            label: { en: 'Layout format', vi: 'Định dạng bố cục' },
            value: { en: '[e.g., 65% / 75% / TKL / Full-size — ANSI or ISO]', vi: '[Ví dụ: 65% / 75% / TKL / Full-size — ANSI hoặc ISO]' },
            evidence: 'verified',
          },
          {
            label: { en: 'Case & plate material', vi: 'Vật liệu vỏ & tấm plate' },
            value: { en: '[Verify exact alloy/polymer from manufacturer]', vi: '[Xác nhận đúng hợp kim/nhựa từ nhà sản xuất]' },
            evidence: 'verified',
          },
          {
            label: { en: 'Weight & footprint (mm)', vi: 'Trọng lượng & kích thước (mm)' },
            value: { en: '[To be measured directly on calibrated scale/caliper]', vi: '[Chờ đo trực tiếp bằng cân & thước kẹp]' },
            evidence: 'tested',
          },
          {
            label: { en: 'Switch socket type', vi: 'Chuẩn socket switch' },
            value: { en: '[Soldered or 3-pin/5-pin hot-swappable]', vi: '[Hàn cố định hoặc hot-swap 3/5 chân]' },
            evidence: 'verified',
          },
          {
            label: { en: 'Operating force & travel', vi: 'Lực nhấn & hành trình' },
            value: { en: '[Reference switch datasheet in gf and mm]', vi: '[Đối chiếu tài liệu switch theo gf và mm]' },
            evidence: 'verified',
          },
          {
            label: { en: 'Keycap material & profile', vi: 'Chất liệu & dáng keycap' },
            value: { en: '[ABS / PBT · double-shot / dye-sub · profile name]', vi: '[ABS / PBT · double-shot / dye-sub · tên profile]' },
            evidence: 'verified',
          },
          {
            label: { en: 'Firmware / remapping support', vi: 'Hỗ trợ firmware & gán phím' },
            value: { en: '[e.g., QMK / VIA or proprietary software]', vi: '[Ví dụ: QMK / VIA hoặc phần mềm hãng]' },
            evidence: 'verified',
          },
          {
            label: { en: 'Battery capacity & real runtime', vi: 'Dung lượng pin & thời lượng thực' },
            value: { en: '[mAh from spec; runtime pending timed multi-day use]', vi: '[mAh theo hãng; thời lượng chờ đo thực tế nhiều ngày]' },
            evidence: 'tested',
          },
          {
            label: { en: 'Reference retail price', vi: 'Giá bán lẻ tham khảo' },
            value: { en: '[Insert verified regional price & date checked]', vi: '[Điền giá chính hãng kèm ngày kiểm tra]' },
            evidence: 'verified',
          },
        ],
        interactiveModule: 'switch-types',
      },
      {
        id: 'performance',
        index: '05',
        title: { en: 'Performance Analysis: Typing, Gaming & Productivity', vi: 'Phân tích hiệu năng: Gõ phím, chơi game & làm việc' },
        paragraphs: [
          {
            text: {
              en: 'Evaluating how a keyboard performs requires separating objective hardware mechanics from personal preference. Switch smoothness, typing angle comfort, stabilizer rattle on wide keys (Spacebar, Enter, Shift), and wireless wake reliability are areas that can only be scored after sustained daily use on the actual unit.',
              vi: 'Đánh giá hiệu năng bàn phím đòi hỏi tách bạch yếu tố cơ khí khách quan khỏi sở thích cá nhân. Độ mượt của switch, góc nghiêng cổ tay, độ chắc của thanh cân bằng trên phím dài (Space, Enter, Shift) và tốc độ đánh thức không dây chỉ có thể kết luận sau quá trình sử dụng thực tế nhiều ngày.',
            },
            evidence: 'analysis',
          },
        ],
        subheadings: [
          {
            title: { en: 'Typing experience (placeholder for direct notes)', vi: 'Trải nghiệm gõ thực tế (mục giữ chỗ)' },
            paragraphs: [
              {
                text: {
                  en: '[Pending hands-on session: record typing posture comfort over extended 60–90 minute drafts, consistency across alpha keys, stabilizer sound on left/right edge hits, and whether legends remain legible in dim room lighting.]',
                  vi: '[Chờ trải nghiệm trực tiếp: ghi nhận độ thoải mái cổ tay qua các phiên gõ 60–90 phút, độ đồng đều giữa các phím chữ, âm thanh thanh cân bằng khi nhấn lệch biên và khả năng đọc ký tự trong phòng ánh sáng yếu.]',
                },
                evidence: 'tested',
              },
            ],
          },
          {
            title: { en: 'Gaming considerations', vi: 'Yếu tố khi chơi game' },
            paragraphs: [
              {
                text: {
                  en: 'For fast-paced games, predictable key reset, N-key rollover (simultaneous keypress registration), and stable wired or 2.4 GHz wireless polling matter more than marketing labels. Linear switches are frequently favored for rapid repeated tapping, though many players perform comfortably on tactile switches as well.',
                  vi: 'Với trò chơi nhịp độ nhanh, điểm nhả phím ổn định, khả năng nhận đồng thời nhiều phím (N-key rollover) và kết nối dây hoặc 2.4 GHz ổn định có ý nghĩa hơn các khẩu hiệu tiếp thị. Switch tuyến tính thường được ưa chuộng khi nhấn lặp nhanh, dù nhiều người vẫn thao tác thoải mái trên switch khấc phản hồi.',
                },
                evidence: 'research',
              },
            ],
          },
          {
            title: { en: 'Productivity & multi-device workflow', vi: 'Hiệu suất làm việc & đa thiết bị' },
            paragraphs: [
              {
                text: {
                  en: 'Writers, developers, and analysts tend to benefit most from dedicated arrows, straightforward Mac/Windows modifier switching, and programmable layers (such as open-source VIA/QMK support) that reduce finger travel for repetitive shortcuts.',
                  vi: 'Người viết, lập trình viên và chuyên viên phân tích thường hưởng lợi rõ từ cụm mũi tên riêng, nút chuyển chế độ Mac/Windows nhanh và khả năng tùy biến lớp phím (như QMK/VIA) giúp giảm quãng di chuyển tay khi dùng phím tắt lặp lại.',
                },
                evidence: 'analysis',
              },
            ],
          },
        ],
        interactiveModule: 'connectivity',
        pullQuote: {
          en: 'No single switch or layout is objectively best—the right keyboard matches your desk width, acoustic environment, and the keys your fingers reach for without looking.',
          vi: 'Không có một loại switch hay bố cục nào hoàn hảo cho tất cả—bàn phím phù hợp nhất là chiếc vừa vặn với bề rộng bàn, không gian âm thanh và thói quen đặt tay tự nhiên của bạn.',
        },
      },
      {
        id: 'pros-cons',
        index: '06',
        title: { en: 'Advantages and Limitations', vi: 'Ưu điểm và hạn chế' },
        paragraphs: [
          {
            text: {
              en: 'Below is a baseline editorial summary of mechanical keyboards as a product category. In individual reviews, these bullets are replaced with verified strengths and limitations observed on the tested model.',
              vi: 'Dưới đây là tổng hợp khách quan về bàn phím cơ ở góc độ dòng sản phẩm. Trong từng bài đánh giá riêng lẻ, nội dung này sẽ được thay bằng ưu và nhược điểm thực tế ghi nhận trên mẫu máy cụ thể.',
            },
            evidence: 'analysis',
          },
        ],
        comparison: {
          advantages: [
            {
              text: {
                en: 'Consistent physical feedback and wide variety of feel, layout, and acoustic profiles.',
                vi: 'Phản hồi vật lý đồng đều với nhiều lựa chọn về cảm giác gõ, kích thước và âm sắc.',
              },
              evidence: 'research',
            },
            {
              text: {
                en: 'Longer practical service life when switches are replaceable (hot-swap) and keycaps use durable legends.',
                vi: 'Tuổi thọ sử dụng thực tế cao hơn khi có socket thay switch dễ dàng và keycap bền ký tự.',
              },
              evidence: 'research',
            },
            {
              text: {
                en: 'Standardized cross-brand compatibility for MX-style keycaps and switches eases repairs and customization.',
                vi: 'Khả năng tương thích rộng theo chuẩn chân chữ thập MX giúp dễ thay thế và sửa chữa.',
              },
              evidence: 'research',
            },
          ],
          limitations: [
            {
              text: {
                en: 'Noticeably taller front height than low-profile laptop keyboards; some typists require posture adjustment or a wrist rest.',
                vi: 'Chiều cao thân phím lớn hơn đáng kể so với bàn phím laptop mỏng; một số người cần điều chỉnh tư thế hoặc kê tay.',
              },
              evidence: 'analysis',
            },
            {
              text: {
                en: 'Audible keystrokes—even muted switches remain louder than flat membrane keys in quiet shared rooms.',
                vi: 'Độ ồn cao hơn—ngay cả switch êm vẫn dễ nghe thấy hơn bàn phím màng mỏng trong không gian kín yên tĩnh.',
              },
              evidence: 'analysis',
            },
            {
              text: {
                en: 'Heavier weight and thicker profile reduce effortless backpack portability compared with ultra-slim boards.',
                vi: 'Trọng lượng và độ dày lớn hơn làm giảm sự gọn nhẹ khi mang theo di chuyển thường xuyên.',
              },
              evidence: 'analysis',
            },
          ],
        },
      },
      {
        id: 'target-users',
        index: '07',
        title: { en: 'Target Users', vi: 'Đối tượng người dùng phù hợp' },
        paragraphs: [
          {
            text: {
              en: 'Consider a mechanical keyboard if you spend several hours a day typing, value replaceable components over disposable hardware, or want a desk footprint tailored to your shoulder alignment and software shortcuts.',
              vi: 'Bàn phím cơ đáng cân nhắc nếu bạn dành nhiều giờ mỗi ngày để gõ phím, ưu tiên thiết bị có thể bảo trì sửa chữa thay vì thay mới hoàn toàn, hoặc muốn kích thước phù hợp hơn với tư thế vai và thói quen phím tắt.',
            },
            evidence: 'analysis',
          },
          {
            text: {
              en: 'It may be a weaker fit if near-silent typing is strictly mandatory, if you work almost exclusively on the move with minimal bag space, or if you already find your current low-profile keyboard comfortable and distraction-free.',
              vi: 'Ngược lại, đây có thể chưa phải lựa chọn tối ưu nếu môi trường bắt buộc sự yên tĩnh gần như tuyệt đối, nếu bạn di chuyển liên tục với balo tối giản, hoặc bạn đang hoàn toàn hài lòng với bàn phím mỏng hiện tại.',
            },
            evidence: 'analysis',
          },
        ],
      },
      {
        id: 'verdict',
        index: '08',
        title: { en: 'Final Verdict', vi: 'Kết luận biên tập' },
        paragraphs: [
          {
            text: {
              en: 'A final buying recommendation requires hands-on inspection of the exact product revision, pricing at the time of publication, and direct comparison against relevant peers. Until a review unit completes that process, Kolper withholds scores and purchase verdicts.',
              vi: 'Một khuyến nghị mua sắm cuối cùng luôn đòi hỏi quá trình kiểm tra trực tiếp đúng phiên bản sản phẩm, giá bán tại thời điểm đăng bài và so sánh công bằng với đối thủ cùng phân khúc. Cho tới khi hoàn tất quy trình đó, Kolper không đưa ra điểm số hay phán quyết mua hay không mua.',
            },
            evidence: 'analysis',
          },
          {
            text: {
              en: '[Template slot — Once tested directly, summarize whether the product delivers reliable fundamentals for its price bracket and name the single strongest alternative if another layout or acoustic profile fits better.]',
              vi: '[Mục khung mẫu — Sau khi kiểm tra thực tế, tóm tắt sản phẩm có hoàn thành tốt các yếu tố cốt lõi trong tầm giá hay không và nêu một lựa chọn thay thế tiêu biểu nếu người đọc cần bố cục hoặc âm sắc khác.]',
            },
            evidence: 'tested',
          },
        ],
      },
      {
        id: 'references',
        index: '09',
        title: { en: 'Sources and References', vi: 'Nguồn tài liệu & tham khảo' },
        paragraphs: [
          {
            text: {
              en: 'Core mechanical definitions in this guide follow standard industry documentation. Specific brand datasheets should be appended here for every individual review published from this template.',
              vi: 'Các định nghĩa kỹ thuật cốt lõi trong chuyên đề này dựa trên tài liệu tiêu chuẩn của ngành. Tài liệu kỹ thuật của từng hãng cần được bổ sung cụ thể khi áp dụng khung này cho từng bài đánh giá riêng.',
            },
            evidence: 'verified',
          },
        ],
        references: [
          {
            id: 'ref-1',
            title: { en: 'USB Human Interface Devices (HID) Usage Tables Specification', vi: 'Tài liệu chuẩn USB Human Interface Devices (HID)' },
            source: 'USB Implementers Forum (usb.org)',
            publisher: 'USB Implementers Forum',
            sourceType: 'technical_standard',
            note: {
              en: 'Defines standard keyboard scan codes, key rollover reporting, and wired host communication.',
              vi: 'Quy định mã quét phím tiêu chuẩn, báo cáo nhấn nhiều phím đồng thời và giao tiếp có dây.',
            },
          },
          {
            id: 'ref-2',
            title: { en: 'QMK Firmware Documentation — Key Matrices & Layouts', vi: 'Tài liệu QMK Firmware — Ma trận phím & bố cục' },
            source: 'QMK Open-Source Project (docs.qmk.fm)',
            publisher: 'QMK Open-Source Project',
            sourceType: 'technical_standard',
            note: {
              en: 'Reference architecture for programmable layers, debouncing algorithms, and ANSI/ISO layouts.',
              vi: 'Tài liệu tham chiếu về lập trình lớp phím, thuật toán chống dội phím (debounce) và bố cục ANSI/ISO.',
            },
          },
          {
            id: 'ref-3',
            title: { en: 'Polymer Properties Reference: ABS vs. PBT Thermoplastics', vi: 'Tham khảo đặc tính nhựa nhiệt dẻo: ABS và PBT' },
            source: 'Materials Engineering Datasheets',
            publisher: 'Materials Engineering Datasheets',
            sourceType: 'independent_research',
            note: {
              en: 'Supports surface hardness, chemical resistance, and abrasion comparisons between common keycap plastics.',
              vi: 'Cơ sở đối chiếu độ cứng bề mặt, khả năng kháng hóa chất và chống mài bóng giữa hai loại nhựa keycap phổ biến.',
            },
          },
          {
            id: 'ref-4',
            title: { en: '[Add Product Datasheet & Firmware Revision URL]', vi: '[Bổ sung đường dẫn datasheet sản phẩm & phiên bản firmware]' },
            source: 'Manufacturer Primary Source (Placeholder)',
            publisher: 'Manufacturer Primary Source',
            sourceType: 'placeholder',
            isPlaceholder: true,
            note: {
              en: 'Populate with official specs, warranty terms, and date accessed before publishing a product review.',
              vi: 'Điền thông số chính thức, điều kiện bảo hành và ngày truy cập trước khi xuất bản bài đánh giá thực tế.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'keyboard-anatomy-guide',
    slug: 'inside-a-mechanical-keyboard-switches-keycaps-cables',
    kind: 'review',
    category: 'keyboards',
    isTemplate: true,
    image: '/src/assets/images/review_keyboard_detail_1798090870261.jpg',
    imageAlt: {
      en: 'Macro arrangement of exposed mechanical switches, blank matte PBT keycaps, and a coiled braided USB cable on pale limestone.',
      vi: 'Ảnh chụp cận cảnh các switch cơ học, keycap PBT nhám không ký tự và cáp USB bện lò xo đặt trên nền đá sáng.',
    },
    imageCaption: {
      en: 'Fig. 2 — Component study showing switch stems, bare bottom housings, matte keycaps, and detachable USB-C cable.',
      vi: 'Hình 2 — Nghiên cứu linh kiện gồm trục switch, vỏ dưới, keycap nhám và cáp rời USB-C.',
    },
    title: {
      en: 'Switches, Stems & Keycaps: A Component-Level Reference',
      vi: 'Switch, trục phím & keycap: Tài liệu tham chiếu cấp độ linh kiện',
    },
    subtitle: {
      en: 'Separating tactile feel from marketing jargon when inspecting keyboard internals and replacement parts.',
      vi: 'Tách biệt cảm giác vật lý khỏi ngôn ngữ quảng cáo khi quan sát linh kiện bên trong bàn phím cơ.',
    },
    summary: {
      en: 'A practical breakdown of how top housings, contact leaves, springs, and keycap wall thickness work together under your fingertips.',
      vi: 'Phân tích thực tế về cách vỏ switch, lá đồng tiếp điểm, lò xo và độ dày thành keycap phối hợp dưới đầu ngón tay.',
    },
    publishedDate: {
      en: 'December 2026',
      vi: 'Tháng 12, 2026',
    },
    readingTimeMinutes: 7,
    author: 'Kolper Editorial Desk',
    authorId: 'kolper-editorial-desk',
    evaluationBasis: 'template',
    statusNote: {
      en: 'Component study & evaluation checklist.',
      vi: 'Chuyên đề linh kiện & danh sách kiểm tra.',
    },
    tags: ['switches', 'keycaps', 'pbt', 'abs', 'spring', 'lubrication', 'keyboards'],
    sections: [
      {
        id: 'intro',
        index: '01',
        title: { en: 'Why small tolerances matter', vi: 'Vì sao sai số nhỏ tạo ra khác biệt lớn' },
        paragraphs: [
          {
            text: {
              en: 'Two keyboards using the same broad switch label—say, “linear” or “tactile”—can feel and sound noticeably different. Stem wobble, spring weight curve, housing tolerances, and keycap geometry all compound across thousands of keystrokes per hour.',
              vi: 'Hai bàn phím cùng gắn nhãn “linear” hay “tactile” vẫn có thể cho cảm giác và âm thanh rất khác nhau. Độ rơ của trục, đường cong lực lò xo, dung sai khuôn vỏ và hình dáng keycap cộng hưởng qua hàng nghìn lượt nhấn mỗi giờ.',
            },
            evidence: 'research',
          },
        ],
      },
      {
        id: 'keycap-study',
        index: '02',
        title: { en: 'Comparing ABS and PBT materials', vi: 'So sánh vật liệu ABS và PBT' },
        paragraphs: [
          {
            text: {
              en: 'Rather than assuming PBT is always superior, treat material choice as a set of surface, sound, and legend trade-offs. Many long-running professional keycap sets still use thick double-shot ABS for crisp colors and tight dimensional stability.',
              vi: 'Thay vì mặc định PBT luôn tốt hơn ABS, hãy nhìn nhận đây là sự đánh đổi giữa cảm giác bề mặt, âm thanh và công nghệ in ký tự. Nhiều bộ keycap cao cấp vẫn dùng ABS đúc hai lớp dày để đạt độ nét ký tự và độ chuẩn khuôn cao.',
            },
            evidence: 'analysis',
          },
        ],
        interactiveModule: 'keycap-materials',
      },
      {
        id: 'inspection-list',
        index: '03',
        title: { en: 'Practical pre-purchase inspection checklist', vi: 'Danh sách kiểm tra thực tế trước khi mua' },
        paragraphs: [
          {
            text: {
              en: 'When evaluating any keyboard in person or via documented specs, focus first on socket repairability, stabilizer mounting type, keycap thickness, and whether firmware settings persist on the board itself.',
              vi: 'Khi kiểm tra bàn phím trực tiếp hoặc qua tài liệu hãng, hãy ưu tiên bốn điểm: khả năng thay switch (hot-swap), loại stabilizer, độ dày keycap và việc thiết lập phím có lưu trực tiếp trong bộ nhớ bàn phím hay không.',
            },
            evidence: 'analysis',
          },
        ],
      },
    ],
  },
  {
    id: 'wireless-mouse-framework',
    slug: 'ergonomic-wireless-mice-review-framework',
    kind: 'review',
    category: 'mice',
    isTemplate: true,
    image: '/src/assets/images/review_wireless_mouse_1798090870956.jpg',
    imageAlt: {
      en: 'Matte charcoal ergonomic wireless mouse resting on an off-white architectural plaster block.',
      vi: 'Chuột không dây công thái học màu xám than đặt trên khối thạch cao trắng ngà.',
    },
    imageCaption: {
      en: 'Fig. 3 — Neutral silhouette study for evaluating shell curvature, scroll wheel placement, and coating wear.',
      vi: 'Hình 3 — Ảnh tham chiếu phục vụ đánh giá đường cong thân chuột, con lăn và lớp phủ bề mặt.',
    },
    title: {
      en: 'Ergonomic Wireless Mice: Evaluation Framework',
      vi: 'Chuột không dây công thái học: Khung đánh giá chuẩn',
    },
    subtitle: {
      en: 'Why hand fit, weight balance, and button tension deserve more attention than peak DPI numbers.',
      vi: 'Vì sao độ vừa tay, cân bằng trọng lượng và lực nhấn nút đáng quan tâm hơn con số DPI tối đa.',
    },
    summary: {
      en: 'Structured template covering grip compatibility, sensor tracking consistency, click acoustics, battery charging, and long-term coating durability.',
      vi: 'Khung bài đánh giá tập trung vào kiểu cầm tay, độ ổn định cảm biến, âm thanh nút bấm, sạc pin và độ bền lớp phủ.',
    },
    publishedDate: {
      en: 'December 2026',
      vi: 'Tháng 12, 2026',
    },
    readingTimeMinutes: 6,
    author: 'Kolper Editorial Desk',
    authorId: 'kolper-editorial-desk',
    evaluationBasis: 'template',
    statusNote: {
      en: 'Template — Awaiting first physical review unit.',
      vi: 'Khung mẫu — Chờ thiết bị đánh giá thực tế đầu tiên.',
    },
    tags: ['mouse', 'ergonomics', 'wireless', 'dpi', 'polling rate', 'chuột'],
    sections: [
      {
        id: 'introduction',
        index: '01',
        title: { en: 'Introduction', vi: 'Mở đầu' },
        paragraphs: [
          {
            text: {
              en: 'Marketing materials frequently highlight ultra-high DPI ceilings that few users ever enable. For everyday comfort and precision, shell geometry, palm support, center of gravity, and scroll-wheel ergonomics matter far more.',
              vi: 'Tài liệu quảng cáo thường nhấn mạnh mức DPI cực cao mà hiếm người dùng thực sự cần tới. Trong sử dụng hàng ngày, hình dáng vỏ chuột, điểm tựa lòng bàn tay, trọng tâm và cảm giác con lăn mới là yếu tố quyết định.',
            },
            evidence: 'analysis',
          },
        ],
      },
      {
        id: 'specs',
        index: '02',
        title: { en: 'Specification Register (Placeholder)', vi: 'Bảng thông số tham chiếu (Chờ cập nhật)' },
        paragraphs: [
          {
            text: {
              en: 'No measurements are populated until a specific mouse model is placed on a calibrated scale and tested on known desk surfaces.',
              vi: 'Các chỉ số sẽ chỉ được điền sau khi đo trực tiếp một mẫu chuột cụ thể trên cân chuẩn và bề mặt di chuột xác định.',
            },
            evidence: 'tested',
          },
        ],
        specs: [
          {
            label: { en: 'Dimensions (L × W × H)', vi: 'Kích thước (D × R × C)' },
            value: { en: '[Measure with caliper or verify official diagram]', vi: '[Đo bằng thước kẹp hoặc đối chiếu bản vẽ hãng]' },
            evidence: 'verified',
          },
          {
            label: { en: 'Measured weight (without dongle)', vi: 'Trọng lượng thực tế (không đầu thu)' },
            value: { en: '[Pending direct scale reading in grams]', vi: '[Chờ cân trực tiếp theo đơn vị gram]' },
            evidence: 'tested',
          },
          {
            label: { en: 'Connectivity & polling modes', vi: 'Kết nối & tần số quét' },
            value: { en: '[USB-C / 2.4 GHz / Bluetooth — verify supported Hz]', vi: '[USB-C / 2.4 GHz / Bluetooth — xác nhận mức Hz]' },
            evidence: 'verified',
          },
          {
            label: { en: 'Primary switch & encoder type', vi: 'Loại switch & bộ mã hóa con lăn' },
            value: { en: '[Mechanical or optical switch — cite official spec]', vi: '[Switch cơ hoặc quang — trích dẫn nguồn NSX]' },
            evidence: 'verified',
          },
        ],
      },
      {
        id: 'verdict',
        index: '03',
        title: { en: 'Target Users & Final Verdict Slot', vi: 'Người dùng phù hợp & mục kết luận' },
        paragraphs: [
          {
            text: {
              en: '[Template slot — Document hand size range, grip style suitability (palm, claw, fingertip), and surface-glide observations after multi-week use.]',
              vi: '[Mục khung mẫu — Ghi nhận cỡ tay phù hợp, kiểu cầm (palm, claw, fingertip) và độ trượt feet chuột sau nhiều tuần sử dụng.]',
            },
            evidence: 'tested',
          },
        ],
      },
    ],
  },
  {
    id: 'headphones-framework',
    slug: 'open-back-reference-headphones-review-template',
    kind: 'review',
    category: 'headphones',
    isTemplate: true,
    image: '/src/assets/images/review_studio_headphones_1798090871051.jpg',
    imageAlt: {
      en: 'Open-back over-ear studio headphones with brushed aluminum yokes and charcoal velour earpads on pale gray stone.',
      vi: 'Tai nghe chụp tai dạng mở (open-back) với gọng nhôm phay và đệm tai nhung xám than trên nền đá sáng.',
    },
    imageCaption: {
      en: 'Fig. 4 — Acoustic enclosure study comparing open-back breathability against ambient noise isolation.',
      vi: 'Hình 4 — Minh họa tai nghe dạng mở ưu tiên độ thoáng khí hơn khả năng cách âm môi trường.',
    },
    title: {
      en: 'Open-Back Headphones: Comfort, Fit & Listening Guide',
      vi: 'Tai nghe open-back: Khung đánh giá độ thoải mái & âm học',
    },
    subtitle: {
      en: 'Understanding open versus closed acoustic designs, earpad wear, and repairable cabling before reading frequency graphs.',
      vi: 'Hiểu sự khác biệt giữa thiết kế mở và đóng, độ bền đệm tai và dây rời trước khi xem đồ thị đáp tuyến.',
    },
    summary: {
      en: 'An honest template for evaluating headphones based on clamping force, heat buildup, replaceable pads, and verified electrical specs.',
      vi: 'Khung đánh giá tai nghe tập trung vào lực kẹp, độ thoáng nhiệt, khả năng thay đệm và thông số điện được xác minh.',
    },
    publishedDate: {
      en: 'December 2026',
      vi: 'Tháng 12, 2026',
    },
    readingTimeMinutes: 7,
    author: 'Kolper Editorial Desk',
    authorId: 'kolper-editorial-desk',
    evaluationBasis: 'template',
    statusNote: {
      en: 'Template — Subjective sound impressions intentionally left blank.',
      vi: 'Khung mẫu — Cảm nhận âm thanh chủ quan được để trống có chủ đích.',
    },
    tags: ['headphones', 'open-back', 'impedance', 'sensitivity', 'audio', 'tai nghe'],
    sections: [
      {
        id: 'intro',
        index: '01',
        title: { en: 'Open-back vs. closed-back trade-offs', vi: 'Đánh đổi giữa thiết kế open-back và closed-back' },
        paragraphs: [
          {
            text: {
              en: 'Open-back headphones let air and sound pass freely through perforated outer cups. They reduce heat during long desk sessions and avoid sealed-pressure fatigue, yet provide virtually no isolation from surrounding rooms or noise leakage.',
              vi: 'Tai nghe open-back cho phép không khí và âm thanh đi qua lớp lưới ngoài. Thiết kế này giảm bí nóng khi nghe lâu và hạn chế cảm giác áp suất kín, nhưng gần như không cách âm môi trường và để lọt âm thanh ra ngoài.',
            },
            evidence: 'research',
          },
        ],
      },
      {
        id: 'specs',
        index: '02',
        title: { en: 'Electrical & Hardware Specifications (Placeholder)', vi: 'Thông số điện & phần cứng (Chờ cập nhật)' },
        paragraphs: [
          {
            text: {
              en: 'Impedance (ohms) alone does not predict how loud a headphone plays; it must always be read alongside sensitivity (dB/mW or dB/Vrms).',
              vi: 'Trở kháng (Ohm) đứng một mình không phản ánh độ dễ kéo của tai nghe; luôn cần đọc cùng thông số độ nhạy (dB/mW hoặc dB/Vrms).',
            },
            evidence: 'research',
          },
        ],
        specs: [
          {
            label: { en: 'Nominal impedance & sensitivity', vi: 'Trở kháng danh định & độ nhạy' },
            value: { en: '[Copy exact Ω and dB/mW or dB/Vrms from datasheet]', vi: '[Ghi chính xác Ω và dB/mW hoặc dB/Vrms từ hãng]' },
            evidence: 'verified',
          },
          {
            label: { en: 'Cable termination & replaceability', vi: 'Chuẩn giắc & khả năng thay dây' },
            value: { en: '[3.5mm / 6.35mm / dual-entry removable?]', vi: '[3.5mm / 6.35mm / dây rời hai bên?]' },
            evidence: 'verified',
          },
          {
            label: { en: 'Clamping force & headband comfort', vi: 'Lực kẹp & độ êm quai đeo' },
            value: { en: '[Placeholder — record 2-hour continuous listening note]', vi: '[Chờ ghi nhận sau phiên đeo liên tục 2 giờ]' },
            evidence: 'tested',
          },
        ],
      },
    ],
  },
  {
    id: 'laptops-framework',
    slug: 'ultrabook-laptops-portability-and-thermal-framework',
    kind: 'review',
    category: 'laptops',
    isTemplate: true,
    image: '/src/assets/images/review_laptop_profile_1798090871032.jpg',
    imageAlt: {
      en: 'Closed anodized silver aluminum ultrabook laptop showing side USB-C and audio ports on a pale concrete desk.',
      vi: 'Laptop ultrabook vỏ nhôm bạc đóng nắp lộ cạnh viền và cổng USB-C trên bàn bê tông sáng.',
    },
    title: {
      en: 'Thin-and-Light Laptops: Portability, Ports & Longevity',
      vi: 'Laptop mỏng nhẹ: Tính di động, cổng kết nối & độ bền lâu dài',
    },
    subtitle: {
      en: 'A calm checklist for evaluating laptops beyond peak benchmark bursts.',
      vi: 'Danh sách kiểm tra điềm tĩnh giúp đánh giá laptop vượt ra ngoài điểm số benchmark ngắn hạn.',
    },
    summary: {
      en: 'Covers repairability, fan acoustics, keyboard deck flex, sustained thermal behavior, and realistic port selection without invented test scores.',
      vi: 'Đề cập khả năng nâng cấp, tiếng ồn quạt, độ cứng khung phím, tản nhiệt dài hạn và cổng kết nối thực tế.',
    },
    publishedDate: {
      en: 'December 2026',
      vi: 'Tháng 12, 2026',
    },
    readingTimeMinutes: 8,
    author: 'Kolper Editorial Desk',
    authorId: 'kolper-editorial-desk',
    evaluationBasis: 'template',
    statusNote: {
      en: 'Template — Ready for measured thermal and battery logs.',
      vi: 'Khung mẫu — Sẵn sàng cập nhật số liệu nhiệt độ & pin.',
    },
    tags: ['laptop', 'ultrabook', 'usb-c', 'battery', 'thermals', 'laptops'],
    sections: [
      {
        id: 'intro',
        index: '01',
        title: { en: 'Beyond short benchmark spikes', vi: 'Vượt ra ngoài điểm số tức thời' },
        paragraphs: [
          {
            text: {
              en: 'Thin aluminum chassis dissipate heat within tight physical limits. Real daily value depends on quiet fan tuning under moderate workloads, reliable wake-from-sleep behavior, readable displays outdoors, and serviceable storage or batteries.',
              vi: 'Khung nhôm mỏng luôn bị giới hạn bởi quy luật tản nhiệt vật lý. Giá trị sử dụng thực tế phụ thuộc vào độ êm quạt khi chạy tác vụ vừa phải, khả năng tỉnh nhanh từ chế độ ngủ, độ rõ màn hình ngoài trời và khả năng thay thế ổ cứng hay pin.',
            },
            evidence: 'analysis',
          },
        ],
      },
      {
        id: 'specs',
        index: '02',
        title: { en: 'Key Evaluation Slots', vi: 'Các hạng mục cần xác minh' },
        paragraphs: [
          {
            text: {
              en: 'Exact RAM solder status, SSD upgradeability, and charger wattage should be confirmed directly against the manufacturer service manual.',
              vi: 'Tình trạng RAM hàn chết hay rời, khe nâng cấp SSD và công suất sạc cần được đối chiếu trực tiếp từ tài liệu bảo trì của hãng.',
            },
            evidence: 'verified',
          },
        ],
        specs: [
          {
            label: { en: 'Memory & storage upgradability', vi: 'Khả năng nâng cấp RAM & SSD' },
            value: { en: '[Verify soldered vs. socketed slots]', vi: '[Kiểm tra hàn liền hay khe rời]' },
            evidence: 'verified',
          },
          {
            label: { en: 'Measured chassis weight', vi: 'Trọng lượng thân máy thực tế' },
            value: { en: '[Pending scale verification with & without charger]', vi: '[Chờ cân trực tiếp máy riêng và kèm sạc]' },
            evidence: 'tested',
          },
          {
            label: { en: 'Fan noise under steady load', vi: 'Độ ồn quạt khi tải ổn định' },
            value: { en: '[Placeholder — record room ambient dB & subjective pitch]', vi: '[Chờ ghi nhận dB phòng nền & tính chất âm thanh]' },
            evidence: 'tested',
          },
        ],
      },
    ],
  },
  {
    id: 'smartphones-framework',
    slug: 'smartphone-optics-and-longevity-framework',
    kind: 'review',
    category: 'smartphones',
    isTemplate: true,
    image: '/src/assets/images/insight_smartphone_lens_1798090872093.jpg',
    imageAlt: {
      en: 'Matte brushed titanium smartphone lying face-down showing three machined camera lens rings on pale stone.',
      vi: 'Điện thoại vỏ titan phay nhám đặt úp lộ cụm ba vòng ống kính trên nền đá sáng.',
    },
    title: {
      en: 'Smartphones: Camera Optics, Software Support & Repair',
      vi: 'Điện thoại: Quang học camera, hỗ trợ phần mềm & sửa chữa',
    },
    subtitle: {
      en: 'Separating optical hardware fundamentals from computational sharpening and update promises.',
      vi: 'Tách bạch yếu tố quang học vật lý khỏi thuật toán xử lý ảnh và cam kết cập nhật phần mềm.',
    },
    summary: {
      en: 'A practical review structure centered on sensor dimensions, OS security lifespans, display legibility, and battery replacement access.',
      vi: 'Cấu trúc đánh giá xoay quanh kích thước cảm biến, thời hạn cập nhật bảo mật, độ dễ đọc màn hình và khả năng thay pin.',
    },
    publishedDate: {
      en: 'December 2026',
      vi: 'Tháng 12, 2026',
    },
    readingTimeMinutes: 6,
    author: 'Kolper Editorial Desk',
    authorId: 'kolper-editorial-desk',
    evaluationBasis: 'template',
    statusNote: {
      en: 'Template — Camera samples not fabricated or simulated.',
      vi: 'Khung mẫu — Không giả lập hay tạo ảnh chụp thử giả.',
    },
    tags: ['smartphone', 'camera', 'optics', 'repairability', 'updates', 'điện thoại'],
    sections: [
      {
        id: 'intro',
        index: '01',
        title: { en: 'What megapixels leave out', vi: 'Những điều thông số megapixel không nói' },
        paragraphs: [
          {
            text: {
              en: 'Resolution counts alone tell little about low-light clarity or natural tone rendering. Physical sensor area, lens aperture, optical stabilization, and restrained image processing govern how natural photos look across changing lighting.',
              vi: 'Số lượng megapixel đơn thuần không nói lên chất lượng ảnh thiếu sáng hay độ tự nhiên của màu sắc. Kích thước cảm biến vật lý, khẩu độ ống kính, chống rung quang học và mức độ can thiệp phần mềm mới quyết định bức ảnh cuối cùng.',
            },
            evidence: 'research',
          },
        ],
      },
      {
        id: 'longevity',
        index: '02',
        title: { en: 'Longevity checklist', vi: 'Danh sách kiểm tra độ bền dài hạn' },
        paragraphs: [
          {
            text: {
              en: 'Before committing to a phone for three to five years, confirm published OS and security update windows, official battery replacement pricing, and whether basic glass repairs require full assembly swaps.',
              vi: 'Trước khi gắn bó với một chiếc điện thoại trong 3–5 năm, hãy xác minh số năm cập nhật bảo mật chính thức, chi phí thay pin hãng và mức độ thuận tiện khi sửa chữa mặt kính.',
            },
            evidence: 'analysis',
          },
        ],
      },
    ],
  },
  {
    id: 'accessories-usb-c-guide',
    slug: 'usb-c-cables-hubs-and-power-delivery-framework',
    kind: 'review',
    category: 'accessories',
    isTemplate: true,
    diagramType: 'cable-spec',
    imageAlt: {
      en: 'Technical vector diagram illustrating USB-C cable roles across power delivery, data lanes, and display alt-mode.',
      vi: 'Sơ đồ kỹ thuật minh họa ba vai trò của cáp USB-C: truyền điện, truyền dữ liệu và xuất hình ảnh.',
    },
    title: {
      en: 'Accessories: Reading USB-C Cables & Hubs Honestly',
      vi: 'Phụ kiện: Cách đọc đúng thông số cáp & hub USB-C',
    },
    subtitle: {
      en: 'Why identical oval connectors hide very different power, data speed, and video capabilities.',
      vi: 'Vì sao cùng một đầu cắm hình bầu dục nhưng lại ẩn chứa chuẩn công suất, tốc độ dữ liệu và xuất hình khác hẳn nhau.',
    },
    summary: {
      en: 'A practical review template for evaluating cables, docks, and chargers without trusting vague storefront titles.',
      vi: 'Khung kiểm tra cáp sạc, bộ chia cổng và củ sạc tránh hiểu nhầm từ tên gọi mập mờ.',
    },
    publishedDate: {
      en: 'December 2026',
      vi: 'Tháng 12, 2026',
    },
    readingTimeMinutes: 5,
    author: 'Kolper Editorial Desk',
    authorId: 'kolper-editorial-desk',
    evaluationBasis: 'template',
    statusNote: {
      en: 'Reference framework — Electrical tests require certified load hardware.',
      vi: 'Khung tham chiếu — Đo tải điện cần thiết bị kiểm chuẩn chuyên dụng.',
    },
    tags: ['accessories', 'usb-c', 'power delivery', 'hubs', 'cables', 'phụ kiện'],
    sections: [
      {
        id: 'intro',
        index: '01',
        title: { en: 'Connector shape is not a capability guarantee', vi: 'Hình dạng đầu cắm không đảm bảo tính năng' },
        paragraphs: [
          {
            text: {
              en: 'USB-C defines a physical plug shape, not a single speed or wattage. A cable that fits a laptop port may support only USB 2.0 data rates, omit display output entirely, or cap charging below the laptop’s rated adapter.',
              vi: 'USB-C chỉ quy định hình dạng vật lý của đầu cắm, không phải một mức tốc độ hay công suất duy nhất. Một sợi cáp vừa khít cổng laptop vẫn có thể chỉ đạt tốc độ USB 2.0, không xuất được hình ảnh hoặc giới hạn công suất sạc thấp hơn cục sạc.',
            },
            evidence: 'verified',
          },
        ],
      },
      {
        id: 'checks',
        index: '02',
        title: { en: 'What to verify on packaging', vi: 'Ba thông số cần kiểm tra trên bao bì' },
        paragraphs: [
          {
            text: {
              en: 'Look separately for USB Power Delivery wattage (e.g., 60 W, 100 W, or 240 W EPR), explicit data throughput (480 Mbps, 5 Gbps, 10 Gbps, 20 Gbps, or 40 Gbps), and DisplayPort Alt Mode support if connecting external monitors.',
              vi: 'Hãy kiểm tra riêng ba thông tin: công suất sạc USB PD (60W, 100W, 240W), băng thông dữ liệu cụ thể (480 Mbps, 5/10/20/40 Gbps) và hỗ trợ DisplayPort Alt Mode nếu bạn cần xuất màn hình rời.',
            },
            evidence: 'verified',
          },
        ],
      },
    ],
  },
  // TECH INSIGHTS
  {
    id: 'insight-polling-latency',
    slug: 'polling-rate-scan-rate-and-input-latency-explained',
    kind: 'insight',
    category: 'keyboards',
    diagramType: 'latency-wave',
    imageAlt: {
      en: 'Minimalist timing schematic comparing key actuation, matrix scan interval, debounce delay, and USB polling ticks.',
      vi: 'Sơ đồ thời gian tối giản so sánh lúc nhấn phím, chu kỳ quét ma trận, lọc dội phím và xung polling USB.',
    },
    title: {
      en: 'Polling Rate, Scan Rate & Input Latency Explained',
      vi: 'Giải thích tần số quét (Polling Rate), Scan Rate & độ trễ đầu vào',
    },
    subtitle: {
      en: 'Why USB polling speed is only one small link in the chain from fingertip to screen.',
      vi: 'Vì sao tốc độ polling USB chỉ là một mắt xích nhỏ trên hành trình từ đầu ngón tay tới màn hình.',
    },
    summary: {
      en: 'An accessible look at how debounce timers, switch travel, wireless radios, and display refresh rates combine to shape perceived responsiveness.',
      vi: 'Phân tích dễ hiểu về cách bộ lọc chống dội, hành trình phím, sóng không dây và tần số quét màn hình cùng tạo nên độ phản hồi.',
    },
    publishedDate: {
      en: 'December 2026',
      vi: 'Tháng 12, 2026',
    },
    readingTimeMinutes: 6,
    author: 'Kolper Editorial Desk',
    authorId: 'kolper-editorial-desk',
    evaluationBasis: 'template',
    tags: ['latency', 'polling rate', 'debounce', 'scan rate', 'usb', 'độ trễ'],
    sections: [
      {
        id: 'chain',
        index: '01',
        title: { en: 'The four stages of a single keypress', vi: 'Bốn giai đoạn của một lần nhấn phím' },
        paragraphs: [
          {
            text: {
              en: 'Moving from 1,000 Hz (1 ms interval) to 8,000 Hz (0.125 ms interval) sounds dramatic on a box, yet the USB polling tick happens at the very end of the chain. Before a report ever leaves the keyboard, the switch has to travel mechanically, the controller must scan the key matrix, and firmware must filter microscopic electrical bounce.',
              vi: 'Việc tăng từ 1.000 Hz (1 ms) lên 8.000 Hz (0,125 ms) nghe rất ấn tượng trên vỏ hộp, song xung polling USB chỉ diễn ra ở chặng cuối cùng. Trước khi tín hiệu rời bàn phím, phím cần di chuyển vật lý, mạch phải quét ma trận và firmware phải lọc rung tiếp điểm điện (debounce).',
            },
            evidence: 'research',
          },
          {
            text: {
              en: 'As a result, lowering debounce delay carefully or using a reliable 2.4 GHz link often changes real responsiveness more noticeably than chasing extreme USB polling numbers—especially on standard 60 Hz or 144 Hz monitors.',
              vi: 'Do đó, thuật toán chống dội tối ưu và đường truyền 2.4 GHz ổn định thường tạo khác biệt rõ hơn việc chạy theo thông số polling cực cao—đặc biệt trên màn hình 60 Hz hay 144 Hz thông thường.',
            },
            evidence: 'analysis',
          },
        ],
      },
      {
        id: 'takeaway',
        index: '02',
        title: { en: 'Practical takeaway for buyers', vi: 'Lời khuyên thực tế cho người mua' },
        paragraphs: [
          {
            text: {
              en: 'For typing, writing, coding, and general desktop use, a well-implemented wired or 2.4 GHz 1,000 Hz link is completely transparent to human perception. Focus your budget on layout comfort and reliable firmware rather than headline Hz claims.',
              vi: 'Với công việc văn phòng, viết lách, lập trình và sử dụng hàng ngày, kết nối dây hoặc 2.4 GHz chuẩn 1.000 Hz hoàn toàn vượt ngưỡng cảm nhận độ trễ của con người. Hãy ưu tiên ngân sách cho bố cục thoải mái và firmware ổn định.',
            },
            evidence: 'analysis',
          },
        ],
      },
    ],
  },
  {
    id: 'insight-mounting-acoustics',
    slug: 'keyboard-mounting-styles-and-desk-acoustics',
    kind: 'insight',
    category: 'keyboards',
    diagramType: 'acoustic-curve',
    imageAlt: {
      en: 'Cross-sectional schematic of top mount, tray mount, and gasket mount mechanical keyboard assemblies.',
      vi: 'Sơ đồ mặt cắt so sánh cấu trúc ngàm top mount, tray mount và gasket mount trên bàn phím cơ.',
    },
    title: {
      en: 'Mounting Styles & What Actually Shapes Keyboard Sound',
      vi: 'Kiểu ngàm lắp đặt & điều thực sự định hình âm thanh bàn phím',
    },
    subtitle: {
      en: 'How plate rigidity, empty air cavities, and desk mats change acoustics more than foam alone.',
      vi: 'Cách độ cứng của plate, khoang khí rỗng và tấm lót bàn tác động tới âm thanh nhiều hơn chỉ riêng lớp tiêu âm.',
    },
    summary: {
      en: 'Plain-language guide to tray, top, and gasket mounting systems—without mystical acoustic buzzwords.',
      vi: 'Giải thích rõ ràng ba kiểu ngàm tray, top và gasket—tránh xa những thuật ngữ âm thanh cảm tính mơ hồ.',
    },
    publishedDate: {
      en: 'December 2026',
      vi: 'Tháng 12, 2026',
    },
    readingTimeMinutes: 5,
    author: 'Kolper Editorial Desk',
    authorId: 'kolper-editorial-desk',
    evaluationBasis: 'template',
    tags: ['acoustics', 'gasket mount', 'top mount', 'tray mount', 'âm thanh'],
    sections: [
      {
        id: 'resonance',
        index: '01',
        title: { en: 'Everything acts like a small resonance chamber', vi: 'Mỗi bộ phím là một hộp cộng hưởng nhỏ' },
        paragraphs: [
          {
            text: {
              en: 'A keyboard has no speakers, yet every keystroke excites a small chain of solid materials: keycap, switch housing, plate, circuit board, enclosure, and the wooden or glass desk underneath. Rigid contact transfers sharp vibrations into the desk; flexible isolation gaskets dampen peak resonance.',
              vi: 'Bàn phím không có loa, nhưng mỗi lần nhấn phím đều làm rung chuỗi vật liệu rắn: keycap, vỏ switch, tấm plate, bảng mạch, vỏ máy và cả mặt bàn gỗ hay kính bên dưới. Điểm tiếp xúc cứng truyền thẳng rung động sắc nét; đệm đàn hồi giúp triệt bớt cộng hưởng đỉnh.',
            },
            evidence: 'research',
          },
        ],
      },
      {
        id: 'desk',
        index: '02',
        title: { en: 'The overlooked variable: your desk surface', vi: 'Biến số thường bị bỏ qua: mặt bàn làm việc' },
        paragraphs: [
          {
            text: {
              en: 'Before swapping internal parts or chasing internet sound tests recorded in treated rooms, try placing a cloth desk mat under your existing keyboard. Eliminating hard desk reflection often produces a larger acoustic shift than expensive internal mods.',
              vi: 'Trước khi tháo mở thay linh kiện hay tin hoàn toàn vào video test âm thu trong phòng cách âm, hãy thử đặt một tấm lót vải dưới bàn phím hiện tại. Giảm phản xạ âm cứng từ mặt bàn thường tạo khác biệt rõ rệt hơn nhiều.',
            },
            evidence: 'analysis',
          },
        ],
      },
    ],
  },
  {
    id: 'insight-display-panels',
    slug: 'reading-display-specifications-contrast-color-refresh',
    kind: 'insight',
    category: 'laptops',
    diagramType: 'display-matrix',
    imageAlt: {
      en: 'Minimalist pixel matrix and luminance contrast grid representing OLED self-emissive versus LCD backlit panels.',
      vi: 'Sơ đồ lưới điểm ảnh và độ tương phản minh họa sự khác biệt giữa màn hình OLED tự phát sáng và LCD đèn nền.',
    },
    title: {
      en: 'Reading Display Specs Honestly: Contrast, Color & Brightness',
      vi: 'Đọc đúng thông số màn hình: Độ tương phản, màu sắc & độ sáng',
    },
    subtitle: {
      en: 'What “100% sRGB”, matte coatings, and contrast ratios really tell you during daily reading and work.',
      vi: 'Con số “100% sRGB”, lớp phủ chống chói và tỷ lệ tương phản thực sự nói gì về trải nghiệm làm việc.',
    },
    summary: {
      en: 'A practical primer for general buyers comparing laptop and monitor panels without confusing peak HDR marketing figures with daily clarity.',
      vi: 'Tài liệu vỡ lòng cho người dùng phổ thông so sánh màn hình laptop mà không nhầm lẫn độ sáng HDR đỉnh với độ rõ thường nhật.',
    },
    publishedDate: {
      en: 'December 2026',
      vi: 'Tháng 12, 2026',
    },
    readingTimeMinutes: 6,
    author: 'Kolper Editorial Desk',
    authorId: 'kolper-editorial-desk',
    evaluationBasis: 'template',
    tags: ['display', 'oled', 'lcd', 'ips', 'brightness', 'srgb', 'màn hình'],
    sections: [
      {
        id: 'brightness',
        index: '01',
        title: { en: 'Full-screen brightness vs. peak HDR windows', vi: 'Độ sáng toàn màn hình khác độ sáng HDR đỉnh' },
        paragraphs: [
          {
            text: {
              en: 'Manufacturers often advertise peak HDR luminance measured on a tiny white square occupying 1% to 10% of the display. For reading documents beside a sunlit window, sustained full-screen SDR brightness and anti-reflective coating quality matter much more.',
              vi: 'Hãng sản xuất thường quảng bá độ sáng đỉnh HDR đo trên một ô vuông trắng rất nhỏ (1%–10% diện tích màn hình). Khi đọc văn bản cạnh cửa sổ nắng, độ sáng SDR duy trì toàn màn hình và chất lượng lớp chống phản xạ mới thực sự quan trọng.',
            },
            evidence: 'research',
          },
        ],
      },
      {
        id: 'gamut',
        index: '02',
        title: { en: 'Coverage is not accuracy', vi: 'Độ phủ màu không đồng nghĩa độ chính xác màu' },
        paragraphs: [
          {
            text: {
              en: 'A wide color gamut (such as DCI-P3) means a panel can display saturated greens and reds; without proper calibration, web content and skin tones can actually appear overly vivid rather than accurate.',
              vi: 'Dải màu rộng (như DCI-P3) cho biết màn hình có thể tái tạo màu rất rực; nếu không được cân chỉnh chuẩn, nội dung web và màu da người thậm chí có thể bị quá rực thay vì trung thực.',
            },
            evidence: 'research',
          },
        ],
      },
    ],
  },
  // BUYING GUIDES
  {
    id: 'guide-keyboard-layout',
    slug: 'buying-guide-choosing-your-first-mechanical-keyboard',
    kind: 'guide',
    category: 'keyboards',
    diagramType: 'keyboard-blueprint',
    imageAlt: {
      en: 'Architectural orthographic blueprint comparing 60%, 75%, TKL, and Full-size mechanical keyboard widths.',
      vi: 'Bản vẽ kỹ thuật so sánh bề rộng tương đối giữa các bố cục bàn phím 60%, 75%, TKL và Full-size.',
    },
    title: {
      en: 'How to Choose a Mechanical Keyboard Without Getting Lost',
      vi: 'Cách chọn bàn phím cơ phù hợp mà không bị choáng ngợp',
    },
    subtitle: {
      en: 'A four-step decision order: layout first, noise environment second, connectivity third, switches last.',
      vi: 'Thứ tự bốn bước chọn mua hợp lý: bố cục trước, môi trường âm thanh thứ hai, kết nối thứ ba và switch sau cùng.',
    },
    summary: {
      en: 'Most beginners start by debating switch spring weights. Starting with desk space, missing keys, and noise tolerance prevents costly mismatches.',
      vi: 'Phần lớn người mới bắt đầu bằng việc tranh luận lực lò xo switch. Xuất phát từ diện tích bàn, phím thường dùng và độ ồn sẽ giúp tránh chọn sai.',
    },
    publishedDate: {
      en: 'December 2026',
      vi: 'Tháng 12, 2026',
    },
    readingTimeMinutes: 5,
    author: 'Kolper Editorial Desk',
    authorId: 'kolper-editorial-desk',
    evaluationBasis: 'template',
    tags: ['buying guide', 'keyboard', 'layout', 'beginners', 'hướng dẫn chọn mua'],
    sections: [
      {
        id: 'order',
        index: '01',
        title: { en: 'Decide in the right order', vi: 'Ra quyết định theo đúng thứ tự' },
        paragraphs: [
          {
            text: {
              en: 'Start by checking which keys you genuinely press daily without looking: numeric keypad, F-row, and dedicated arrow keys. Next, consider anyone else sharing your room before choosing between silent-oriented linears, tactiles, or clicky switches.',
              vi: 'Bắt đầu bằng việc quan sát những phím bạn thực sự nhấn hàng ngày: cụm số Numpad, hàng phím F và cụm mũi tên riêng. Tiếp theo, cân nhắc người xung quanh phòng trước khi chọn switch linear êm, tactile có khấc hay clicky ồn ào.',
            },
            evidence: 'analysis',
          },
          {
            text: {
              en: 'If you prefer low risk while learning your tastes, look for a hot-swappable socket design: it lets you replace an individual faulty switch—or test an entirely different feel—without buying another keyboard.',
              vi: 'Nếu muốn an toàn trong quá trình tìm hiểu sở thích, hãy ưu tiên bàn phím có mạch hot-swap: bạn có thể thay riêng một switch hỏng hoặc đổi sang cảm giác gõ khác mà không cần mua bàn phím mới.',
            },
            evidence: 'analysis',
          },
        ],
        interactiveModule: 'keyboard-layouts',
      },
    ],
  },
  {
    id: 'guide-wireless-peripherals',
    slug: 'buying-guide-wireless-peripherals-beyond-spec-sheets',
    kind: 'guide',
    category: 'accessories',
    diagramType: 'usb-topology',
    imageAlt: {
      en: 'Minimalist signal topology diagram comparing wired USB-C, dedicated 2.4 GHz dongle, and Bluetooth host connections.',
      vi: 'Sơ đồ kết nối tối giản đối chiếu giữa USB-C có dây, đầu thu 2.4 GHz và Bluetooth đa thiết bị.',
    },
    title: {
      en: 'Wired, 2.4 GHz, or Bluetooth: Picking the Right Desk Link',
      vi: 'Có dây, 2.4 GHz hay Bluetooth: Chọn chuẩn kết nối nào cho góc bàn',
    },
    subtitle: {
      en: 'Matching connection protocols to multi-computer switching, battery longevity, and reliability needs.',
      vi: 'Chọn giao thức kết nối theo thói quen chuyển nhiều thiết bị, tuổi thọ pin và mức độ ổn định cần thiết.',
    },
    summary: {
      en: 'A practical framework clarifying when a single USB-C cable still beats wireless convenience—and when tri-mode flexibility earns its cost.',
      vi: 'Khung cân nhắc rõ ràng khi nào một sợi cáp USB-C vẫn vượt trội sự tiện lợi không dây—và khi nào kết nối 3 chế độ thực sự đáng tiền.',
    },
    publishedDate: {
      en: 'December 2026',
      vi: 'Tháng 12, 2026',
    },
    readingTimeMinutes: 4,
    author: 'Kolper Editorial Desk',
    authorId: 'kolper-editorial-desk',
    evaluationBasis: 'template',
    tags: ['wireless', 'bluetooth', '2.4ghz', 'wired', 'buying guide', 'kết nối'],
    sections: [
      {
        id: 'matrix',
        index: '01',
        title: { en: 'Comparison at a glance', vi: 'Đối chiếu nhanh ba chế độ kết nối' },
        paragraphs: [
          {
            text: {
              en: 'Tri-mode peripherals conveniently combine all three standards, yet they also introduce internal lithium batteries that age over years. Choose wireless only when cable freedom meaningfully simplifies your desk routine.',
              vi: 'Thiết bị 3 chế độ rất tiện lợi nhưng đồng nghĩa với việc mang thêm pin lithium sẽ lão hóa theo năm tháng. Chỉ nên ưu tiên không dây khi việc bỏ dây thực sự giúp gọn gàng và nâng cao trải nghiệm góc làm việc của bạn.',
            },
            evidence: 'analysis',
          },
        ],
        interactiveModule: 'connectivity',
      },
    ],
  },
];
