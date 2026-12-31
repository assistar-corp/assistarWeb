export interface CompanyLocation {
  id: string;
  name: string;
  address: string;
  addressSuffix?: string;
  mobileNote?: string;
  mapQuery: string;
  mapTitle: string;
}

export const locationContent = {
  heading: 'COMPANY',
  description: '위치를 안내해드립니다.',
};

export const locations: readonly CompanyLocation[] = [
  {
    id: 'headquarter',
    name: '주식회사 어시스타 본사 및 R&D 센터',
    address: '인천광역시 미추홀구 인하로 100, 인하드림센터 1관 605호',
    addressSuffix: ' / 606호',
    mapQuery: '인천광역시 미추홀구 인하로 100, 인하드림센터 1관 605호',
    mapTitle: 'Headquarter Location',
  },
  {
    id: 'cheongna',
    name: '청라국제도시 지점',
    address: '인천광역시 서구 봉수대로 806, 인천 아시아드 주경기장',
    mobileNote: '(스포츠 창업 지원실)',
    mapQuery: '인천광역시 서구 봉수대로 806, 인천 아시아드 주경기장 (스포츠 창업 지원실)',
    mapTitle: 'Cheongna Branch Location',
  },
];
