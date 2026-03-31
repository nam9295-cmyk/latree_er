export const DEFAULT_ACADEMY_ID = 'latreeer';

export const STUDENT_NAME_DISPLAY_OPTIONS = [
  { value: 'fullName', label: '실명 공개' },
  { value: 'nameAge', label: '이름 + 나이 공개' },
  { value: 'masked', label: '이름 비공개, 이니셜 공개' },
  { value: 'displayName', label: '닉네임 공개' },
];

export const ADMIN_NAV_ITEMS = [
  { to: '/admin', label: '대시보드', icon: 'space_dashboard', end: true },
  { to: '/admin/students', label: '학생 관리', icon: 'group' },
  { to: '/admin/upload', label: '작품 업로드', icon: 'upload' },
  { to: '/admin/artworks', label: '작품 목록', icon: 'photo_library' },
  { to: '/admin/exhibitions', label: '전시 관리', icon: 'gallery_thumbnail' },
  { to: '/admin/settings', label: '설정', icon: 'settings' },
];
