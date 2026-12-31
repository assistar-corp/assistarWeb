import type { ImageItem } from './contentTypes';
import certi1 from '../assests/images/assistar_certi/1.png';
import certi2 from '../assests/images/assistar_certi/2.png';
import certi3 from '../assests/images/assistar_certi/3.png';
import certi4 from '../assests/images/assistar_certi/4.png';
import certi5 from '../assests/images/assistar_certi/5.png';
import certi6 from '../assests/images/assistar_certi/6.png';
import certi7 from '../assests/images/assistar_certi/7.png';

export const certificationContent = {
  title: '인증 및 수상',
  ariaLabel: '어시스타 인증 및 수상 이미지 슬라이더',
  imageWidth: '220px',
  imageHeight: '320px',
  imageGap: '36px',
  duration: '25s',
};

export const certificationImages: readonly ImageItem[] = [
  { src: certi1, alt: '어시스타 인증서 1', title: '공장등록증', className: 'assistar-certi-1' },
  { src: certi2, alt: '어시스타 인증서 2', title: '벤처기업확인서', className: 'assistar-certi-2' },
  { src: certi3, alt: '어시스타 인증서 3', title: '연구개발전담부서', className: 'assistar-certi-3' },
  { src: certi4, alt: '어시스타 인증서 4', title: 'USA 상표권', className: 'assistar-certi-4' },
  { src: certi5, alt: '어시스타 인증서 5', title: '상표등록증1', className: 'assistar-certi-5' },
  { src: certi6, alt: '어시스타 인증서 6', title: '상표등록증2', className: 'assistar-certi-6' },
  { src: certi7, alt: '어시스타 인증서 7', title: '상표등록증3', className: 'assistar-certi-7' },
];
