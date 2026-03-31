import heroImage from '../assets/hero.png';
import { DEFAULT_ACADEMY_ID } from '../lib/constants';

export const defaultSettings = {
  id: '',
  academyId: DEFAULT_ACADEMY_ID,
  academyName: 'Latree:er',
  introduction: '행복한 상상과 자기만의 이야기가 담긴 라트리에 아이들의 작품을 소개합니다.',
  address: '',
  contact: '',
  instagramUrl: 'https://www.instagram.com/latree_er',
  logoFileId: '',
  logoImageUrl: heroImage,
  studentNameDisplayMode: 'nameAge',
  createdAt: '',
  updatedAt: '',
};

export const defaultBundle = {
  academyId: DEFAULT_ACADEMY_ID,
  academy: {
    academyId: DEFAULT_ACADEMY_ID,
    name: 'Latree:er',
    address: '',
    contact: '',
    instagramUrl: 'https://www.instagram.com/latree_er',
  },
  settings: defaultSettings,
  students: [],
  artworks: [],
  exhibitions: [],
};
