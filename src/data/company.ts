import { paths } from '../config/navigation';

export const company = {
  name: '주식회사 어시스타',
  shortName: '어시스타',
  ceo: '이주영',
  registrationNumber: '5468603128',
  postalCode: '22212',
  footerAddress: '인천광역시 미추홀구 인하로100, 인하드림센터1관 605호',
  phone: '010-4556-4948',
  copyrightYear: 2025,
  footerLogos: {
    symbol: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%EC%A7%80%EA%B5%AC%EB%B3%B8.PNG-KVah1mAN25dtMeuARtLucIXCCvTW5o.png',
    text: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%EA%B8%80%EC%94%A8.PNG-8WX0AOiNuOOG1XNIxMtGWCUFvUQjiE.png',
  },
};

export const legalLinks = [
  { label: '이용약관', href: paths.terms },
  { label: '개인정보처리방침', href: paths.privacy },
] as const;
