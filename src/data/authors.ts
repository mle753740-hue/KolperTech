import type { AuthorProfile } from './types';

export const DEFAULT_AUTHOR_ID = 'kolper-editorial-desk';

export const AUTHORS: Record<string, AuthorProfile> = {
  'kolper-editorial-desk': {
    id: 'kolper-editorial-desk',
    name: 'Kolper Editorial Desk',
    role: {
      en: 'Institutional Editorial Byline',
      vi: 'Danh nghĩa biên tập chung',
    },
    bio: {
      en: 'Kolper Editorial Desk is an institutional publishing identity used for structured reference templates, foundational guides, and editorial notes prior to individual contributor attribution. It does not represent a named individual or a team with unverified credentials.',
      vi: 'Kolper Editorial Desk là danh nghĩa biên tập chung dùng cho các khung bài tham chiếu, tài liệu nền tảng và ghi chú xuất bản trước khi gắn tên tác giả cá nhân. Danh nghĩa này không đại diện cho một cá nhân cụ thể hay nhóm chuyên gia có bằng cấp chưa được xác minh.',
    },
    isInstitutional: true,
    disclosure: {
      en: 'Individual author profiles will be added only when real contributors and verifiable biographies are provided.',
      vi: 'Hồ sơ tác giả cá nhân sẽ chỉ được bổ sung khi có người viết thực tế và tiểu sử có thể kiểm chứng.',
    },
  },
};

export function resolveAuthorProfile(authorId?: string, fallbackName?: string): AuthorProfile {
  if (authorId && AUTHORS[authorId]) {
    return AUTHORS[authorId];
  }
  const base = AUTHORS[DEFAULT_AUTHOR_ID];
  if (fallbackName && fallbackName !== base.name) {
    return {
      ...base,
      id: 'unregistered-author',
      name: fallbackName,
    };
  }
  return base;
}
