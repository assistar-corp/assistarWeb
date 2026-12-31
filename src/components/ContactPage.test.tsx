import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ContactPage from './ContactPage';
import { contactContent } from '../data/contact';

const originalFetch = global.fetch;

beforeEach(() => { global.fetch = jest.fn(); });
afterEach(() => { global.fetch = originalFetch; jest.useRealTimers(); });

function fillPhoneInquiry() {
  fireEvent.change(screen.getByLabelText(/성명/), { target: { value: '테스트 담당자' } });
  fireEvent.change(screen.getByLabelText('전화번호'), { target: { value: '010-1234-5678' } });
}

test('empty submission explains the missing fields, focuses the name, and does not send', () => {
  render(<MemoryRouter><ContactPage /></MemoryRouter>);
  fireEvent.click(screen.getByRole('button', { name: '제출' }));
  expect(screen.getByLabelText(/성명/)).toHaveFocus();
  expect(screen.getByLabelText(/성명/)).toHaveAttribute('aria-invalid', 'true');
  expect(screen.getByRole('alert')).toHaveTextContent('입력 내용을 확인해 주세요.');
  expect(global.fetch).not.toHaveBeenCalled();
});

test('a name without either contact focuses the phone field', () => {
  render(<MemoryRouter><ContactPage /></MemoryRouter>);
  fireEvent.change(screen.getByLabelText(/성명/), { target: { value: '테스트 담당자' } });
  fireEvent.click(screen.getByRole('button', { name: '제출' }));
  expect(screen.getByLabelText('전화번호')).toHaveFocus();
  expect(global.fetch).not.toHaveBeenCalled();
});

test('phone-only submission works and clears fields after confirmed API acceptance', async () => {
  (global.fetch as jest.Mock).mockResolvedValue({ ok: true, json: async () => ({ success: true }) });
  render(<MemoryRouter><ContactPage /></MemoryRouter>);
  fillPhoneInquiry();
  fireEvent.click(screen.getByRole('button', { name: '제출' }));
  expect(await screen.findByRole('status')).toHaveTextContent(contactContent.successMessage);
  expect(screen.getByLabelText(/성명/)).toHaveValue('');
  expect(screen.getByRole('status')).toHaveFocus();
});

test('email-only submission works without a phone number', async () => {
  (global.fetch as jest.Mock).mockResolvedValue({ ok: true, json: async () => ({ success: 'true' }) });
  render(<MemoryRouter><ContactPage /></MemoryRouter>);
  fireEvent.change(screen.getByLabelText(/성명/), { target: { value: '테스트 담당자' } });
  fireEvent.change(screen.getByLabelText('이메일'), { target: { value: 'test@example.com' } });
  fireEvent.click(screen.getByRole('button', { name: '제출' }));
  await screen.findByRole('status');
  const payload = JSON.parse((global.fetch as jest.Mock).mock.calls[0][1].body);
  expect(payload.email).toBe('test@example.com');
  expect(payload).not.toHaveProperty('phone');
});

test('a network error preserves input and allows another attempt', async () => {
  (global.fetch as jest.Mock).mockRejectedValueOnce(new TypeError('offline'))
    .mockResolvedValueOnce({ ok: true, json: async () => ({ success: true }) });
  render(<MemoryRouter><ContactPage /></MemoryRouter>);
  fillPhoneInquiry();
  fireEvent.click(screen.getByRole('button', { name: '제출' }));
  expect(await screen.findByRole('alert')).toHaveTextContent(contactContent.errorMessage);
  expect(screen.getByLabelText(/성명/)).toHaveValue('테스트 담당자');
  fireEvent.click(screen.getByRole('button', { name: '제출' }));
  expect(await screen.findByRole('status')).toBeInTheDocument();
});

test('unactivated delivery shows availability guidance instead of success', async () => {
  (global.fetch as jest.Mock).mockResolvedValue({ ok: true, json: async () => ({ success: false, message: 'Please activate this form' }) });
  render(<MemoryRouter><ContactPage /></MemoryRouter>);
  fillPhoneInquiry();
  fireEvent.click(screen.getByRole('button', { name: '제출' }));
  expect(await screen.findByRole('alert')).toHaveTextContent(contactContent.activationMessage);
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
});

test('only one request runs while pending and leaving the page aborts it', () => {
  jest.useFakeTimers();
  (global.fetch as jest.Mock).mockImplementation(() => new Promise(() => {}));
  const { unmount } = render(<MemoryRouter><ContactPage /></MemoryRouter>);
  fillPhoneInquiry();
  const form = screen.getByRole('form');
  fireEvent.submit(form);
  fireEvent.submit(form);
  expect(global.fetch).toHaveBeenCalledTimes(1);
  expect(screen.getByRole('button', { name: '전송 중…' })).toBeDisabled();
  const signal = (global.fetch as jest.Mock).mock.calls[0][1].signal as AbortSignal;
  unmount();
  expect(signal.aborted).toBe(true);
  expect(jest.getTimerCount()).toBe(0);
});

test('a stalled request times out without losing the input', async () => {
  jest.useFakeTimers();
  (global.fetch as jest.Mock).mockImplementation((_url, options) => new Promise((_resolve, reject) => {
    options.signal.addEventListener('abort', () => reject(new Error('aborted')));
  }));
  render(<MemoryRouter><ContactPage /></MemoryRouter>);
  fillPhoneInquiry();
  fireEvent.click(screen.getByRole('button', { name: '제출' }));
  await act(async () => { jest.advanceTimersByTime(20000); });
  await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent(contactContent.timeoutMessage));
  expect(screen.getByLabelText('전화번호')).toHaveValue('010-1234-5678');
});
