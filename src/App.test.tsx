import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

beforeEach(() => { jest.spyOn(window, 'scrollTo').mockImplementation(() => {}); });
afterEach(() => { jest.restoreAllMocks(); });

test.each([
  ['/main', '운동은 더 강하게. 위험은 더 낮게 기록은 더 정확하게.'],
  ['/introduce/overview', 'Beyond Limits'],
  ['/introduce/ceo', '주식회사 어시스타 대표이사 이 주 영'],
  ['/path', '주식회사 어시스타 본사 및 R&D 센터'],
  ['/contact', '인스타그램 프로필에서 DM 보내기'],
])('renders the page at %s with working legal destinations', async (path, content) => {
  window.history.replaceState({}, '', path);
  render(<App />);
  expect(await screen.findByText(content)).toBeInTheDocument();
  const footer = within(screen.getByRole('contentinfo'));
  expect(footer.getByRole('link', { name: '이용약관' })).toHaveAttribute('href', '/terms');
  expect(footer.getByRole('link', { name: '개인정보처리방침' })).toHaveAttribute('href', '/privacy');
  expect(screen.getByRole('navigation', { name: '주 메뉴' })).toBeInTheDocument();
});

test.each([
  ['/privacy', '개인정보처리방침'],
  ['/terms', '이용약관'],
])('opens %s directly with a title and review status', async (path, title) => {
  window.history.replaceState({}, '', path);
  render(<App />);
  expect(await screen.findByRole('heading', { name: title, level: 1 })).toBeInTheDocument();
  expect(screen.getByText('검토본 · 시행일 미정')).toBeInTheDocument();
  expect(document.title).toBe(`${title} | 어시스타`);
  expect(window.scrollTo).toHaveBeenCalledWith(0, 0);
});

test('footer links open both legal documents and retain the confirmed privacy facts', async () => {
  window.history.replaceState({}, '', '/main');
  render(<App />);
  fireEvent.click(within(await screen.findByRole('contentinfo')).getByRole('link', { name: '개인정보처리방침' }));
  const privacy = await screen.findByRole('article', { name: '개인정보처리방침' });
  const article = within(privacy);
  expect(window.location.pathname).toBe('/privacy');
  expect(article.getByText('이주영 대표이사')).toBeInTheDocument();
  expect(article.getByText(/상담·신청 처리 완료 후 바로 삭제합니다/)).toBeInTheDocument();
  expect(article.getByText(/이메일, 인스타그램 DM 또는 전화 상담/)).toBeInTheDocument();
  expect(privacy).not.toHaveTextContent(/FormSubmit|신청서 제출/);
  expect(article.getByRole('link', { name: 'assistarsales@gmail.com' })).toHaveAttribute('href', 'mailto:assistarsales@gmail.com');
  const contents = within(screen.getByRole('navigation', { name: '개인정보처리방침 목차' }));
  expect(contents.getByRole('link', { name: '8. 개인정보 보호책임자 및 문의' })).toHaveAttribute('href', '#officer');
  expect(document.getElementById('officer')).toContainElement(article.getByRole('heading', { name: '8. 개인정보 보호책임자 및 문의' }));
  fireEvent.click(within(screen.getByRole('contentinfo')).getByRole('link', { name: '이용약관' }));
  expect(await screen.findByRole('heading', { name: '이용약관', level: 1 })).toBeInTheDocument();
  expect(window.location.pathname).toBe('/terms');
  expect(screen.getByText(/이메일이나 인스타그램 DM을 보내는 것만으로 제품 구매 계약이 체결/)).toBeInTheDocument();
  expect(screen.getByRole('article', { name: '이용약관' })).not.toHaveTextContent(/신청서 제출|전송 화면/);
  expect(screen.getByText('홈페이지 사전 계약 신청 시 계약금을 별도로 받지 않습니다.')).toBeInTheDocument();
});

test('the contact page offers email and Instagram without collecting personal information', async () => {
  window.history.replaceState({}, '', '/contact');
  render(<App />);
  const page = within(await screen.findByRole('main'));
  expect(page.getByRole('link', { name: '이메일 문의 assistarsales@gmail.com' }))
    .toHaveAttribute('href', 'mailto:assistarsales@gmail.com');
  expect(page.getByRole('link', { name: '인스타그램 프로필에서 DM 보내기 @assistar.co.kr' }))
    .toHaveAttribute('href', 'https://www.instagram.com/assistar.co.kr/');
  expect(page.queryByRole('textbox')).not.toBeInTheDocument();
  expect(page.queryByRole('form')).not.toBeInTheDocument();
  expect(page.queryByRole('button')).not.toBeInTheDocument();
});

test('preserves all seven certification images and captions', async () => {
  window.history.replaceState({}, '', '/introduce/overview');
  render(<App />);
  expect(await screen.findByText('인증 및 수상')).toBeInTheDocument();
  expect(screen.getAllByRole('img', { name: /어시스타 인증서/ })).toHaveLength(7);
  expect(screen.getAllByText('공장등록증')).toHaveLength(2);
});

test('keeps the two existing map queries and dimensions', async () => {
  window.history.replaceState({}, '', '/path');
  render(<App />);
  const headquarters = await screen.findByTitle('Headquarter Location');
  const branch = screen.getByTitle('Cheongna Branch Location');
  expect(headquarters).toHaveAttribute('height', '450');
  expect(decodeURI(headquarters.getAttribute('src')!)).toContain('인천광역시 미추홀구 인하로 100, 인하드림센터 1관 605호');
  expect(decodeURI(branch.getAttribute('src')!)).toContain('인천광역시 서구 봉수대로 806, 인천 아시아드 주경기장 (스포츠 창업 지원실)');
});

test('shows each partner once to assistive technology', async () => {
  window.history.replaceState({}, '', '/main');
  render(<App />);
  await screen.findByText('파트너');
  expect(screen.getAllByRole('img', { name: /Partner \d/ })).toHaveLength(8);
});

test('the main inquiry button navigates to the contact page', async () => {
  window.history.replaceState({}, '', '/main');
  render(<App />);
  const link = await screen.findByRole('link', { name: '사전 계약 신청' });
  fireEvent.click(link);
  expect(await screen.findByRole('heading', { name: '사전 계약 신청' })).toBeInTheDocument();
  expect(window.location.pathname).toBe('/contact');
  expect(screen.getByRole('link', { name: /assistarsales@gmail.com/ })).toHaveAttribute('href', 'mailto:assistarsales@gmail.com');
});

test('메인 화면의 제품 영상은 무음으로 자동 재생되고 소리를 켤 수 있다', async () => {
  window.history.replaceState(null, '', '/main');
  render(<App />);

  const video = await screen.findByLabelText<HTMLVideoElement>('Smart Smith Machine 제품 영상');
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(video).toHaveAttribute('autoplay');
  expect(video).toHaveAttribute('playsinline');
  expect(video.muted).toBe(true);
  fireEvent.click(screen.getByRole('button', { name: '소리 켜기' }));
  expect(video.muted).toBe(false);
});
