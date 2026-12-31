import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import Header from './Header';

function CurrentLocation() {
  return <output aria-label="현재 경로">{useLocation().pathname}</output>;
}

function renderHeader() {
  return render(
    <MemoryRouter initialEntries={['/main']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Header />
      <CurrentLocation />
    </MemoryRouter>
  );
}

afterEach(() => {
  document.body.style.overflow = '';
  jest.useRealTimers();
});

test('closes the mobile menu on company navigation and restores previous scroll behavior', () => {
  document.body.style.overflow = 'scroll';
  renderHeader();
  fireEvent.click(screen.getByRole('button', { name: '메뉴 열기' }));
  expect(document.body.style.overflow).toBe('hidden');
  fireEvent.click(screen.getByRole('link', { name: '회사' }));
  expect(screen.getByLabelText('현재 경로')).toHaveTextContent('/introduce/overview');
  expect(screen.getByRole('button', { name: '메뉴 열기' })).toHaveAttribute('aria-expanded', 'false');
  expect(document.body.style.overflow).toBe('scroll');
});

test('Escape closes the menu and returns focus to its toggle', () => {
  renderHeader();
  fireEvent.click(screen.getByRole('button', { name: '메뉴 열기' }));
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(screen.getByRole('button', { name: '메뉴 열기' })).toHaveFocus();
  expect(document.body.style.overflow).toBe('');
});

test('company subpages are accessible on mobile without hover', () => {
  renderHeader();
  fireEvent.click(screen.getByRole('button', { name: '메뉴 열기' }));
  expect(screen.getByRole('link', { name: '회사 개요' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('link', { name: 'CEO 인사말' }));
  expect(screen.getByLabelText('현재 경로')).toHaveTextContent('/introduce/ceo');
  expect(screen.getByRole('button', { name: '메뉴 열기' })).toHaveAttribute('aria-expanded', 'false');
  expect(document.body.style.overflow).toBe('');
});

test('resizing to desktop releases the mobile scroll lock', () => {
  renderHeader();
  fireEvent.click(screen.getByRole('button', { name: '메뉴 열기' }));
  fireEvent.resize(window);
  expect(screen.getByRole('button', { name: '메뉴 열기' })).toHaveAttribute('aria-expanded', 'false');
  expect(document.body.style.overflow).toBe('');
});

test('unmounting an open menu restores the original body style', () => {
  document.body.style.overflow = 'clip';
  const { unmount } = renderHeader();
  fireEvent.click(screen.getByRole('button', { name: '메뉴 열기' }));
  unmount();
  expect(document.body.style.overflow).toBe('clip');
});

test('keyboard focus opens company links and leaving closes them', () => {
  renderHeader();
  fireEvent.focus(screen.getByRole('link', { name: '회사' }));
  expect(screen.getByRole('link', { name: 'CEO 인사말' })).toBeInTheDocument();
  fireEvent.blur(screen.getByRole('link', { name: '회사' }), { relatedTarget: screen.getByRole('link', { name: '오시는 길' }) });
  expect(screen.queryByRole('link', { name: 'CEO 인사말' })).not.toBeInTheDocument();
});

test('re-entering the company menu cancels its pending close timer', () => {
  jest.useFakeTimers();
  renderHeader();
  const item = screen.getByRole('link', { name: '회사' }).closest('li')!;
  fireEvent.mouseEnter(item);
  fireEvent.mouseLeave(item);
  fireEvent.mouseEnter(item);
  jest.advanceTimersByTime(250);
  expect(screen.getByRole('link', { name: 'CEO 인사말' })).toBeInTheDocument();
});
