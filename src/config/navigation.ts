export const mobileLayout = [
  '(max-width: 768px)',
  '(max-width: 1024px) and (max-height: 520px)',
  '(max-width: 1024px) and (pointer: coarse)',
].join(', ');

export const paths = {
  intro: '/',
  main: '/main',
  overview: '/introduce/overview',
  ceo: '/introduce/ceo',
  locations: '/path',
  contact: '/contact',
  privacy: '/privacy',
  terms: '/terms',
} as const;

export interface NavigationItem {
  label: string;
  path: string;
  activePrefix?: string;
  children?: readonly NavigationItem[];
}

export const navigation: readonly NavigationItem[] = [
  { label: '홈', path: paths.main },
  {
    label: '회사',
    path: paths.overview,
    activePrefix: '/introduce',
    children: [
      { label: '회사 개요', path: paths.overview },
      { label: 'CEO 인사말', path: paths.ceo },
    ],
  },
  { label: '오시는 길', path: paths.locations },
];
