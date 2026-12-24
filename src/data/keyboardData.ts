import type {
  ConnectivitySpec,
  KeyboardLayoutSpec,
  KeycapMaterialSpec,
  SwitchTypeSpec,
} from './types';

export const KEYBOARD_LAYOUTS: KeyboardLayoutSpec[] = [
  {
    id: '60',
    label: '60%',
    typicalKeyRange: '61–64',
    relativeWidthPercent: 65,
    hasFunctionRow: false,
    hasArrowKeys: false,
    hasNavCluster: false,
    hasNumpad: false,
    bestFor: {
      en: 'Minimal desk footprints, portable setups, and users comfortable remembering Fn-layer shortcuts for arrows and F-keys.',
      vi: 'Bàn làm việc tối giản, nhu cầu mang theo thường xuyên và người dùng quen với tổ hợp phím Fn cho mũi tên và phím F.',
    },
    tradeOff: {
      en: 'Maximum mouse space comes at the cost of dedicated arrow keys, function keys, and quick single-key navigation.',
      vi: 'Không gian di chuột rộng nhất nhưng phải đánh đổi cụm mũi tên, hàng F và các phím điều hướng độc lập.',
    },
    rows: [
      { keys: [{ label: 'Esc', width: 1, group: 'mod' }, ...Array.from({ length: 12 }, (_, i) => ({ label: `${i + 1}`, width: 1, group: 'alpha' as const })), { label: 'Bksp', width: 2, group: 'mod' }] },
      { keys: [{ label: 'Tab', width: 1.5, group: 'mod' }, ...'QWERTYUIOP[]'.split('').map((l) => ({ label: l, width: 1, group: 'alpha' as const })), { label: '\\', width: 1.5, group: 'mod' }] },
      { keys: [{ label: 'Caps', width: 1.75, group: 'mod' }, ...'ASDFGHJKL;\''.split('').map((l) => ({ label: l, width: 1, group: 'alpha' as const })), { label: 'Enter', width: 2.25, group: 'mod' }] },
      { keys: [{ label: 'Shift', width: 2.25, group: 'mod' }, ...'ZXCVBNM,./'.split('').map((l) => ({ label: l, width: 1, group: 'alpha' as const })), { label: 'Shift', width: 2.75, group: 'mod' }] },
      { keys: [{ label: 'Ctrl', width: 1.25, group: 'mod' }, { label: 'Os', width: 1.25, group: 'mod' }, { label: 'Alt', width: 1.25, group: 'mod' }, { label: 'Space', width: 6.25, group: 'alpha' }, { label: 'Alt', width: 1.25, group: 'mod' }, { label: 'Fn', width: 1.25, group: 'mod' }, { label: 'Menu', width: 1.25, group: 'mod' }, { label: 'Ctrl', width: 1.25, group: 'mod' }] },
    ],
  },
  {
    id: '65',
    label: '65%',
    typicalKeyRange: '66–68',
    relativeWidthPercent: 71,
    hasFunctionRow: false,
    hasArrowKeys: true,
    hasNavCluster: true,
    hasNumpad: false,
    bestFor: {
      en: 'Writing, coding, and compact gaming setups where dedicated arrow keys matter but the F-row is used rarely.',
      vi: 'Soạn thảo, lập trình và góc chơi game gọn gàng cần cụm phím mũi tên riêng nhưng ít dùng hàng phím F.',
    },
    tradeOff: {
      en: 'Adds only one extra column on the right while retaining compact width, yet F1–F12 remain behind a secondary layer.',
      vi: 'Chỉ tăng thêm một cột phím bên phải để giữ độ gọn, song hàng F1–F12 vẫn phải bấm qua phím chức năng phụ.',
    },
    rows: [
      { keys: [{ label: 'Esc', width: 1, group: 'mod' }, ...Array.from({ length: 12 }, (_, i) => ({ label: `${i + 1}`, width: 1, group: 'alpha' as const })), { label: 'Bksp', width: 2, group: 'mod' }, { label: 'Del', width: 1, group: 'nav' }] },
      { keys: [{ label: 'Tab', width: 1.5, group: 'mod' }, ...'QWERTYUIOP[]'.split('').map((l) => ({ label: l, width: 1, group: 'alpha' as const })), { label: '\\', width: 1.5, group: 'mod' }, { label: 'PgU', width: 1, group: 'nav' }] },
      { keys: [{ label: 'Caps', width: 1.75, group: 'mod' }, ...'ASDFGHJKL;\''.split('').map((l) => ({ label: l, width: 1, group: 'alpha' as const })), { label: 'Enter', width: 2.25, group: 'mod' }, { label: 'PgD', width: 1, group: 'nav' }] },
      { keys: [{ label: 'Shift', width: 2.25, group: 'mod' }, ...'ZXCVBNM,./'.split('').map((l) => ({ label: l, width: 1, group: 'alpha' as const })), { label: 'Sh', width: 1.75, group: 'mod' }, { label: '↑', width: 1, group: 'arrow' }, { label: 'End', width: 1, group: 'nav' }] },
      { keys: [{ label: 'Ctrl', width: 1.25, group: 'mod' }, { label: 'Os', width: 1.25, group: 'mod' }, { label: 'Alt', width: 1.25, group: 'mod' }, { label: 'Space', width: 6.25, group: 'alpha' }, { label: 'Alt', width: 1, group: 'mod' }, { label: 'Fn', width: 1, group: 'mod' }, { label: 'Ctrl', width: 1, group: 'mod' }, { label: '←', width: 1, group: 'arrow' }, { label: '↓', width: 1, group: 'arrow' }, { label: '→', width: 1, group: 'arrow' }] },
    ],
  },
  {
    id: '75',
    label: '75%',
    typicalKeyRange: '81–84',
    relativeWidthPercent: 74,
    hasFunctionRow: true,
    hasArrowKeys: true,
    hasNavCluster: true,
    hasNumpad: false,
    bestFor: {
      en: 'General-purpose productivity and mixed workloads requiring both F-keys and arrows without TKL width.',
      vi: 'Công việc đa dụng cần đồng thời hàng phím F và cụm mũi tên nhưng không muốn độ rộng lớn như TKL.',
    },
    tradeOff: {
      en: 'Compact spacing around arrows and right-side modifiers can take brief adjustment compared with spaced TKL layouts.',
      vi: 'Khoảng cách sát nhau ở cụm mũi tên và cột phím bên phải đòi hỏi thời gian làm quen hơn so với TKL.',
    },
    rows: [
      { keys: [{ label: 'Esc', width: 1, group: 'fn' }, ...Array.from({ length: 12 }, (_, i) => ({ label: `F${i + 1}`, width: 1, group: 'fn' as const })), { label: 'Del', width: 1, group: 'nav' }, { label: 'End', width: 1, group: 'nav' }] },
      { keys: [{ label: '`', width: 1, group: 'mod' }, ...Array.from({ length: 12 }, (_, i) => ({ label: `${i + 1}`, width: 1, group: 'alpha' as const })), { label: 'Bksp', width: 2, group: 'mod' }, { label: 'Hom', width: 1, group: 'nav' }] },
      { keys: [{ label: 'Tab', width: 1.5, group: 'mod' }, ...'QWERTYUIOP[]'.split('').map((l) => ({ label: l, width: 1, group: 'alpha' as const })), { label: '\\', width: 1.5, group: 'mod' }, { label: 'PgU', width: 1, group: 'nav' }] },
      { keys: [{ label: 'Caps', width: 1.75, group: 'mod' }, ...'ASDFGHJKL;\''.split('').map((l) => ({ label: l, width: 1, group: 'alpha' as const })), { label: 'Enter', width: 2.25, group: 'mod' }, { label: 'PgD', width: 1, group: 'nav' }] },
      { keys: [{ label: 'Shift', width: 2.25, group: 'mod' }, ...'ZXCVBNM,./'.split('').map((l) => ({ label: l, width: 1, group: 'alpha' as const })), { label: 'Sh', width: 1.75, group: 'mod' }, { label: '↑', width: 1, group: 'arrow' }, { label: 'Ins', width: 1, group: 'nav' }] },
      { keys: [{ label: 'Ctrl', width: 1.25, group: 'mod' }, { label: 'Os', width: 1.25, group: 'mod' }, { label: 'Alt', width: 1.25, group: 'mod' }, { label: 'Space', width: 6.25, group: 'alpha' }, { label: 'Alt', width: 1, group: 'mod' }, { label: 'Fn', width: 1, group: 'mod' }, { label: 'Ctrl', width: 1, group: 'mod' }, { label: '←', width: 1, group: 'arrow' }, { label: '↓', width: 1, group: 'arrow' }, { label: '→', width: 1, group: 'arrow' }] },
    ],
  },
  {
    id: 'tkl',
    label: 'TKL (80%)',
    typicalKeyRange: '87–88',
    relativeWidthPercent: 82,
    hasFunctionRow: true,
    hasArrowKeys: true,
    hasNavCluster: true,
    hasNumpad: false,
    bestFor: {
      en: 'Touch typists and desk users who prefer traditional separated F-groups, full navigation keys, and better right-hand shoulder alignment.',
      vi: 'Người gõ quen bố cục truyền thống với khoảng tách rõ giữa các cụm phím F, cụm điều hướng đầy đủ và vị trí chuột cân đối hơn.',
    },
    tradeOff: {
      en: 'Removes only the numpad, so it remains noticeably wider than 65% or 75% boards while leaving numeric data entry slower.',
      vi: 'Chỉ bỏ cụm phím số nên vẫn rộng hơn đáng kể so với 65% hoặc 75%, đồng thời kém thuận tiện cho người nhập liệu số liên tục.',
    },
    rows: [
      { keys: [{ label: 'Esc', width: 1, group: 'fn' }, { label: '', width: 0.5, group: 'fn' }, ...[1, 2, 3, 4].map((n) => ({ label: `F${n}`, width: 1, group: 'fn' as const })), { label: '', width: 0.25, group: 'fn' }, ...[5, 6, 7, 8].map((n) => ({ label: `F${n}`, width: 1, group: 'fn' as const })), { label: '', width: 0.25, group: 'fn' }, ...[9, 10, 11, 12].map((n) => ({ label: `F${n}`, width: 1, group: 'fn' as const })), { label: '', width: 0.4, group: 'nav' }, { label: 'Prt', width: 1, group: 'nav' }, { label: 'Scr', width: 1, group: 'nav' }, { label: 'Pau', width: 1, group: 'nav' }] },
      { keys: [{ label: '`', width: 1, group: 'mod' }, ...Array.from({ length: 12 }, (_, i) => ({ label: `${i + 1}`, width: 1, group: 'alpha' as const })), { label: 'Bksp', width: 2, group: 'mod' }, { label: '', width: 0.4, group: 'nav' }, { label: 'Ins', width: 1, group: 'nav' }, { label: 'Hom', width: 1, group: 'nav' }, { label: 'PgU', width: 1, group: 'nav' }] },
      { keys: [{ label: 'Tab', width: 1.5, group: 'mod' }, ...'QWERTYUIOP[]'.split('').map((l) => ({ label: l, width: 1, group: 'alpha' as const })), { label: '\\', width: 1.5, group: 'mod' }, { label: '', width: 0.4, group: 'nav' }, { label: 'Del', width: 1, group: 'nav' }, { label: 'End', width: 1, group: 'nav' }, { label: 'PgD', width: 1, group: 'nav' }] },
      { keys: [{ label: 'Caps', width: 1.75, group: 'mod' }, ...'ASDFGHJKL;\''.split('').map((l) => ({ label: l, width: 1, group: 'alpha' as const })), { label: 'Enter', width: 2.25, group: 'mod' }, { label: '', width: 3.4, group: 'nav' }] },
      { keys: [{ label: 'Shift', width: 2.25, group: 'mod' }, ...'ZXCVBNM,./'.split('').map((l) => ({ label: l, width: 1, group: 'alpha' as const })), { label: 'Shift', width: 2.75, group: 'mod' }, { label: '', width: 1.4, group: 'nav' }, { label: '↑', width: 1, group: 'arrow' }, { label: '', width: 1, group: 'nav' }] },
      { keys: [{ label: 'Ctrl', width: 1.25, group: 'mod' }, { label: 'Os', width: 1.25, group: 'mod' }, { label: 'Alt', width: 1.25, group: 'mod' }, { label: 'Space', width: 6.25, group: 'alpha' }, { label: 'Alt', width: 1.25, group: 'mod' }, { label: 'Fn', width: 1.25, group: 'mod' }, { label: 'Mn', width: 1.25, group: 'mod' }, { label: 'Ctrl', width: 1.25, group: 'mod' }, { label: '', width: 0.4, group: 'nav' }, { label: '←', width: 1, group: 'arrow' }, { label: '↓', width: 1, group: 'arrow' }, { label: '→', width: 1, group: 'arrow' }] },
    ],
  },
  {
    id: 'full',
    label: 'Full-size (100%)',
    typicalKeyRange: '104–108',
    relativeWidthPercent: 100,
    hasFunctionRow: true,
    hasArrowKeys: true,
    hasNavCluster: true,
    hasNumpad: true,
    bestFor: {
      en: 'Accounting, spreadsheet-heavy workflows, CAD commands, and anyone requiring zero compromises on dedicated keys.',
      vi: 'Kế toán, công việc bảng tính cường độ cao, thao tác CAD và người dùng cần đầy đủ mọi phím chức năng vật lý.',
    },
    tradeOff: {
      en: 'Widest desk footprint pushes the pointing device further to the right, which can strain shoulder posture on narrow desks.',
      vi: 'Chiếm diện tích ngang lớn nhất, đẩy vị trí chuột xa hơn sang phải và dễ gây mỏi vai trên bàn làm việc hẹp.',
    },
    rows: [
      { keys: [{ label: 'Esc', width: 1, group: 'fn' }, { label: '', width: 0.5, group: 'fn' }, ...[1, 2, 3, 4].map((n) => ({ label: `F${n}`, width: 1, group: 'fn' as const })), { label: '', width: 0.25, group: 'fn' }, ...[5, 6, 7, 8].map((n) => ({ label: `F${n}`, width: 1, group: 'fn' as const })), { label: '', width: 0.25, group: 'fn' }, ...[9, 10, 11, 12].map((n) => ({ label: `F${n}`, width: 1, group: 'fn' as const })), { label: '', width: 0.35, group: 'nav' }, { label: 'Prt', width: 1, group: 'nav' }, { label: 'Scr', width: 1, group: 'nav' }, { label: 'Pau', width: 1, group: 'nav' }, { label: '', width: 4.35, group: 'num' }] },
      { keys: [{ label: '`', width: 1, group: 'mod' }, ...Array.from({ length: 12 }, (_, i) => ({ label: `${i + 1}`, width: 1, group: 'alpha' as const })), { label: 'Bksp', width: 2, group: 'mod' }, { label: '', width: 0.35, group: 'nav' }, { label: 'Ins', width: 1, group: 'nav' }, { label: 'Hom', width: 1, group: 'nav' }, { label: 'PgU', width: 1, group: 'nav' }, { label: '', width: 0.35, group: 'num' }, { label: 'Num', width: 1, group: 'num' }, { label: '/', width: 1, group: 'num' }, { label: '*', width: 1, group: 'num' }, { label: '-', width: 1, group: 'num' }] },
      { keys: [{ label: 'Tab', width: 1.5, group: 'mod' }, ...'QWERTYUIOP[]'.split('').map((l) => ({ label: l, width: 1, group: 'alpha' as const })), { label: '\\', width: 1.5, group: 'mod' }, { label: '', width: 0.35, group: 'nav' }, { label: 'Del', width: 1, group: 'nav' }, { label: 'End', width: 1, group: 'nav' }, { label: 'PgD', width: 1, group: 'nav' }, { label: '', width: 0.35, group: 'num' }, { label: '7', width: 1, group: 'num' }, { label: '8', width: 1, group: 'num' }, { label: '9', width: 1, group: 'num' }, { label: '+', width: 1, group: 'num' }] },
      { keys: [{ label: 'Caps', width: 1.75, group: 'mod' }, ...'ASDFGHJKL;\''.split('').map((l) => ({ label: l, width: 1, group: 'alpha' as const })), { label: 'Enter', width: 2.25, group: 'mod' }, { label: '', width: 3.7, group: 'nav' }, { label: '4', width: 1, group: 'num' }, { label: '5', width: 1, group: 'num' }, { label: '6', width: 1, group: 'num' }, { label: '+', width: 1, group: 'num' }] },
      { keys: [{ label: 'Shift', width: 2.25, group: 'mod' }, ...'ZXCVBNM,./'.split('').map((l) => ({ label: l, width: 1, group: 'alpha' as const })), { label: 'Shift', width: 2.75, group: 'mod' }, { label: '', width: 1.35, group: 'nav' }, { label: '↑', width: 1, group: 'arrow' }, { label: '', width: 1.35, group: 'nav' }, { label: '1', width: 1, group: 'num' }, { label: '2', width: 1, group: 'num' }, { label: '3', width: 1, group: 'num' }, { label: 'Ent', width: 1, group: 'num' }] },
      { keys: [{ label: 'Ctrl', width: 1.25, group: 'mod' }, { label: 'Os', width: 1.25, group: 'mod' }, { label: 'Alt', width: 1.25, group: 'mod' }, { label: 'Space', width: 6.25, group: 'alpha' }, { label: 'Alt', width: 1.25, group: 'mod' }, { label: 'Fn', width: 1.25, group: 'mod' }, { label: 'Mn', width: 1.25, group: 'mod' }, { label: 'Ctrl', width: 1.25, group: 'mod' }, { label: '', width: 0.35, group: 'nav' }, { label: '←', width: 1, group: 'arrow' }, { label: '↓', width: 1, group: 'arrow' }, { label: '→', width: 1, group: 'arrow' }, { label: '', width: 0.35, group: 'num' }, { label: '0', width: 2, group: 'num' }, { label: '.', width: 1, group: 'num' }, { label: 'Ent', width: 1, group: 'num' }] },
    ],
  },
];

export const SWITCH_TYPES: SwitchTypeSpec[] = [
  {
    id: 'linear',
    name: { en: 'Linear', vi: 'Tuyến tính (Linear)' },
    mechanism: {
      en: 'Uniform stem rails slide straight down without a physical bump or click jacket.',
      vi: 'Trục phím trượt thẳng mượt xuống đáy, không có gờ cản hay bộ phận tạo tiếng tách.',
    },
    feelProfile: {
      en: 'Smooth, continuous travel from top to bottom-out.',
      vi: 'Hành trình trơn mượt, đồng đều từ lúc chạm tới khi chạm đáy.',
    },
    soundProfile: {
      en: 'No deliberate click; sound comes primarily from housing contact and bottom-out.',
      vi: 'Không tạo tiếng click chủ đích; âm thanh chủ yếu đến từ vỏ switch và va chạm đáy.',
    },
    typicalUse: {
      en: 'Shared offices, rapid repeated keypresses, and users who prefer low mechanical distraction.',
      vi: 'Văn phòng chung, thao tác nhấn lặp lại nhanh và người thích cảm giác ít cản trở.',
    },
    actuationPlaceholder: {
      en: '[Specify exact gf & travel from switch datasheet]',
      vi: '[Điền chính xác lực gf và hành trình theo tài liệu NSX]',
    },
    forceCurvePath: 'M 20 110 L 115 70 L 195 36 L 210 14',
  },
  {
    id: 'tactile',
    name: { en: 'Tactile', vi: 'Khấc phản hồi (Tactile)' },
    mechanism: {
      en: 'A shaped bump on the stem legs pushes against the metal contact leaf mid-travel.',
      vi: 'Phần gờ nhỏ trên chân trục trượt qua lá đồng tiếp điểm tạo cảm giác khựng nhẹ giữa hành trình.',
    },
    feelProfile: {
      en: 'Noticeable physical confirmation bump around actuation without an audible snap.',
      vi: 'Có khấc phản hồi rõ ràng gần điểm nhận phím nhưng không phát ra tiếng tách sắc.',
    },
    soundProfile: {
      en: 'Moderate to muted depending on damping, case acoustics, and keycap thickness.',
      vi: 'Âm lượng vừa đến êm, phụ thuộc vào lớp tiêu âm, vật liệu vỏ phím và độ dày keycap.',
    },
    typicalUse: {
      en: 'Long-form typing and deliberate key presses where physical confirmation helps avoid bottoming out.',
      vi: 'Gõ văn bản dài và thao tác chính xác nơi cảm giác khấc giúp tránh nhấn quá mạnh.',
    },
    actuationPlaceholder: {
      en: '[Specify peak tactile force & actuation point from datasheet]',
      vi: '[Điền lực đỉnh khấc và điểm nhận lệnh theo tài liệu NSX]',
    },
    forceCurvePath: 'M 20 110 L 65 88 C 85 52, 102 48, 120 74 L 195 38 L 210 14',
  },
  {
    id: 'clicky',
    name: { en: 'Clicky', vi: 'Tiếng tách (Clicky)' },
    mechanism: {
      en: 'Uses either a sliding click jacket or a thin spring-steel click bar that snaps when pressed.',
      vi: 'Dùng áo tạo tiếng trượt hoặc thanh thép mảnh bật nhảy khi nhấn để sinh cả cảm giác lẫn âm thanh.',
    },
    feelProfile: {
      en: 'Crisp tactile release paired directly with an unmistakable high-pitched snap.',
      vi: 'Điểm tách dứt khoát đi liền với âm thanh click rõ nét.',
    },
    soundProfile: {
      en: 'Loudest category by design; often audible across rooms and picked up by open microphones.',
      vi: 'Ồn nhất theo thiết kế; dễ nghe thấy qua phòng khác và dễ lọt vào micro thu âm.',
    },
    typicalUse: {
      en: 'Private home desks for typists who actively enjoy pronounced auditory feedback.',
      vi: 'Góc làm việc riêng tư cho người thích phản hồi âm thanh rõ rệt khi gõ.',
    },
    actuationPlaceholder: {
      en: '[Specify click mechanism type & operating force from datasheet]',
      vi: '[Điền cơ chế tạo tiếng click và lực nhấn theo tài liệu NSX]',
    },
    forceCurvePath: 'M 20 110 L 68 84 L 94 42 L 106 78 L 195 38 L 210 14',
  },
];

export const KEYCAP_MATERIALS: KeycapMaterialSpec[] = [
  {
    material: 'ABS',
    fullName: {
      en: 'Acrylonitrile Butadiene Styrene',
      vi: 'Acrylonitrile Butadiene Styrene',
    },
    surfaceFeel: {
      en: 'Smooth out of the box; develops noticeable surface gloss (“shine”) with prolonged skin-oil contact.',
      vi: 'Bề mặt mịn khi mới dùng; dễ xuất hiện vết bóng mờ theo thời gian khi tiếp xúc dầu tay.',
    },
    wearResistance: {
      en: 'Lower resistance to polishing shine, though double-shot legends themselves do not rub off.',
      vi: 'Dễ bị bóng hơn PBT, tuy nhiên ký tự đúc hai lớp (double-shot) vẫn không bị phai mờ.',
    },
    acousticTendency: {
      en: 'Often yields a slightly brighter, sharper clack depending on wall thickness.',
      vi: 'Thường cho âm thanh sáng và sắc nét hơn tùy thuộc độ dày thành keycap.',
    },
    legendMethods: {
      en: 'Double-shot molding, laser etching, or pad printing.',
      vi: 'Đúc hai lớp (double-shot), khắc laser hoặc in lụa.',
    },
    evidence: 'research',
  },
  {
    material: 'PBT',
    fullName: {
      en: 'Polybutylene Terephthalate',
      vi: 'Polybutylene Terephthalate',
    },
    surfaceFeel: {
      en: 'Slightly dry, micro-textured matte surface that resists noticeable shine for longer.',
      vi: 'Bề mặt nhám mịn khô ráo, giữ độ lì lâu hơn dưới cường độ gõ hàng ngày.',
    },
    wearResistance: {
      en: 'Higher chemical and abrasion resistance; very durable with dye-sublimated legends.',
      vi: 'Chống mài mòn và bám bóng tốt hơn; bền bỉ khi kết hợp công nghệ in nhuộm nhiệt.',
    },
    acousticTendency: {
      en: 'Generally produces a slightly lower-pitched, muted tone when walls are thick.',
      vi: 'Thường cho âm trầm và đằm hơn khi thành nhựa dày.',
    },
    legendMethods: {
      en: 'Dye-sublimation (dark legends on light caps) or double-shot molding.',
      vi: 'Nhuộm nhiệt (dye-sub, ký tự tối trên nền sáng) hoặc đúc hai lớp.',
    },
    evidence: 'research',
  },
];

export const CONNECTIVITY_OPTIONS: ConnectivitySpec[] = [
  {
    mode: { en: 'Wired USB-C', vi: 'Có dây USB-C' },
    mechanism: {
      en: 'Direct detachable USB cable carrying both power and digital input reports.',
      vi: 'Kết nối cáp USB rời truyền đồng thời điện năng và tín hiệu phím trực tiếp.',
    },
    strengths: {
      en: 'Zero battery degradation, consistent connection stability, no wireless interference, and straightforward firmware updates.',
      vi: 'Không lo chai pin, độ ổn định cao, không chịu nhiễu sóng và thuận tiện khi cập nhật firmware.',
    },
    constraints: {
      en: 'Visible desk cable and less convenience when switching frequently between multiple computers.',
      vi: 'Có dây cáp trên bàn và kém linh hoạt nếu thường xuyên chuyển đổi giữa nhiều máy tính.',
    },
    evidence: 'research',
  },
  {
    mode: { en: '2.4 GHz RF Dongle', vi: 'Không dây 2.4 GHz qua đầu thu' },
    mechanism: {
      en: 'Proprietary low-latency radio link paired to a dedicated USB receiver.',
      vi: 'Kết nối vô tuyến riêng độ trễ thấp ghép nối trực tiếp với đầu thu USB chuyên dụng.',
    },
    strengths: {
      en: 'Clean cable-free desk with lower typical latency and stronger polling consistency than Bluetooth.',
      vi: 'Gọn gàng không dây với độ trễ và độ ổn định tần số quét thường tốt hơn Bluetooth.',
    },
    constraints: {
      en: 'Occupies one USB port, relies on a replaceable/rechargeable battery, and can drop out if the dongle sits far from line of sight.',
      vi: 'Chiếm một cổng USB, phụ thuộc pin sạc và có thể bị nhiễu nếu đầu thu đặt quá xa hoặc bị che chắn.',
    },
    evidence: 'research',
  },
  {
    mode: { en: 'Bluetooth', vi: 'Bluetooth' },
    mechanism: {
      en: 'Standardized low-power wireless protocol built into laptops, tablets, and phones.',
      vi: 'Giao thức không dây tiết kiệm điện tích hợp sẵn trên laptop, máy tính bảng và điện thoại.',
    },
    strengths: {
      en: 'No dongle required, multi-host device switching on most boards, and strong battery efficiency.',
      vi: 'Không cần đầu thu rời, thường hỗ trợ chuyển nhanh nhiều thiết bị và tối ưu thời lượng pin.',
    },
    constraints: {
      en: 'Higher wake-from-sleep delay, lower reporting rate, and less predictable timing for competitive real-time gaming.',
      vi: 'Có độ trễ khi đánh thức từ chế độ ngủ, tần số gửi tín hiệu thấp hơn và ít phù hợp cho game đối kháng đòi hỏi phản xạ tức thời.',
    },
    evidence: 'research',
  },
];
