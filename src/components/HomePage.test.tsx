import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, useLocation, useNavigate } from 'react-router-dom';
import HomePage from './HomePage';
import { prepareHomeImages } from '../app/prepareHomeImages';
import { introSettings } from '../config/intro';

jest.mock('../app/prepareHomeImages', () => ({ prepareHomeImages: jest.fn() }));

const dispose = jest.fn();
const originalMatchMedia = window.matchMedia;

beforeEach(() => {
  jest.useFakeTimers();
  sessionStorage.clear();
  (prepareHomeImages as jest.Mock).mockReturnValue({ ready: new Promise(() => {}), dispose });
  window.matchMedia = jest.fn().mockReturnValue({ matches: false, addEventListener: jest.fn(), removeEventListener: jest.fn() });
});
afterEach(() => {
  jest.useRealTimers();
  jest.clearAllMocks();
  window.matchMedia = originalMatchMedia;
  document.body.style.overflow = '';
});

function NavigationState() {
  const location = useLocation();
  const navigate = useNavigate();
  return <><output aria-label="현재 경로">{location.pathname}</output><button onClick={() => navigate(-1)}>뒤로 이동</button></>;
}

function renderHome(entries = ['/']) {
  return render(
    <MemoryRouter initialEntries={entries} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <HomePage /><NavigationState />
    </MemoryRouter>
  );
}

test('keeps the rendered main page behind an inert intro until images and minimum display time are ready', async () => {
  (prepareHomeImages as jest.Mock).mockReturnValue({ ready: Promise.resolve(), dispose });
  renderHome();
  await act(async () => {});
  expect(screen.getByText('피트니스 라이프의 새로운 가치를 만듭니다.')).toBeInTheDocument();
  const mainElement = screen.getByText('피트니스 라이프의 새로운 가치를 만듭니다.').closest('.main-page-container');
  expect(screen.getByRole('navigation', { hidden: true }).closest('[inert]')).toBeInTheDocument();
  expect(document.body.style.overflow).toBe('hidden');
  act(() => jest.advanceTimersByTime(introSettings.minimumDisplayMs - 1));
  expect(screen.getByRole('dialog')).not.toHaveClass('intro-screen-leaving');
  act(() => jest.advanceTimersByTime(1));
  expect(screen.getByRole('dialog')).toHaveClass('intro-screen-leaving');
  act(() => jest.advanceTimersByTime(introSettings.fadeDurationMs));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(screen.getByRole('navigation', { name: '주 메뉴' }).closest('[inert]')).toBeNull();
  expect(screen.getByLabelText('현재 경로')).toHaveTextContent('/main');
  expect(screen.getByText('피트니스 라이프의 새로운 가치를 만듭니다.').closest('.main-page-container')).toBe(mainElement);
  expect(sessionStorage.getItem(introSettings.sessionKey)).toBe('seen');
  expect(document.body.style.overflow).toBe('');
});

test('waits for images after the minimum duration instead of revealing a blank background', async () => {
  let resolveImages!: () => void;
  (prepareHomeImages as jest.Mock).mockReturnValue({ ready: new Promise<void>(resolve => { resolveImages = resolve; }), dispose });
  renderHome();
  act(() => jest.advanceTimersByTime(introSettings.minimumDisplayMs));
  expect(screen.getByRole('dialog')).not.toHaveClass('intro-screen-leaving');
  await act(async () => resolveImages());
  expect(screen.getByRole('dialog')).toHaveClass('intro-screen-leaving');
});

test('slow image requests cannot hold the intro past the configured maximum', () => {
  renderHome();
  act(() => jest.advanceTimersByTime(introSettings.maximumDisplayMs));
  expect(screen.getByRole('dialog')).toHaveClass('intro-screen-leaving');
  act(() => jest.advanceTimersByTime(introSettings.fadeDurationMs));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});

test('skip bypasses image waiting and replaces the root entry in browser history', () => {
  renderHome(['/before', '/']);
  fireEvent.click(screen.getByRole('button', { name: '바로 입장' }));
  act(() => jest.advanceTimersByTime(introSettings.fadeDurationMs));
  expect(screen.getByLabelText('현재 경로')).toHaveTextContent('/main');
  fireEvent.click(screen.getByRole('button', { name: '뒤로 이동' }));
  expect(screen.getByLabelText('현재 경로')).toHaveTextContent('/before');
});

test('another root visit in the same tab goes straight to the main page', () => {
  sessionStorage.setItem(introSettings.sessionKey, 'seen');
  renderHome();
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(screen.getByLabelText('현재 경로')).toHaveTextContent('/main');
  expect(prepareHomeImages).not.toHaveBeenCalled();
});

test('a direct /main visit does not introduce a new delay', () => {
  renderHome(['/main']);
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(prepareHomeImages).not.toHaveBeenCalled();
  expect(sessionStorage.getItem(introSettings.sessionKey)).toBe('seen');
});

test('mobile playback uses one video and keeps the controls accessible', () => {
  window.matchMedia = jest.fn().mockReturnValue({
    matches: true, addEventListener: jest.fn(), removeEventListener: jest.fn(),
  });
  const { container } = renderHome(['/main']);
  const video = screen.getByLabelText<HTMLVideoElement>('Smart Smith Machine 제품 영상');
  expect(container.querySelectorAll('video')).toHaveLength(1);
  expect(video.muted).toBe(true);
  fireEvent.playing(video);
  expect(screen.getByRole('button', { name: '일시정지' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: '소리 켜기' }));
  expect(video.muted).toBe(false);
  expect(screen.getByRole('link', { name: '사전 계약 신청' })).toHaveAttribute('href', '/contact');
});

test('reduced motion bypasses the intro animation and deliberate delay', () => {
  window.matchMedia = jest.fn().mockReturnValue({ matches: true, addEventListener: jest.fn(), removeEventListener: jest.fn() });
  renderHome();
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(screen.getByLabelText('현재 경로')).toHaveTextContent('/main');
  expect(prepareHomeImages).not.toHaveBeenCalled();
});

test('leaving during the intro releases image handlers, timers, and the previous scroll style', () => {
  document.body.style.overflow = 'scroll';
  const { unmount } = renderHome();
  unmount();
  expect(dispose).toHaveBeenCalled();
  expect(jest.getTimerCount()).toBe(0);
  expect(document.body.style.overflow).toBe('scroll');
});
