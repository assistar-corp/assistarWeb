import { ContactSubmissionError, ContactValues, submitContact, validateContact } from './contact';

const valid: ContactValues = { name: '테스트 담당자', phone: '010-1234-5678', email: '' };
const originalFetch = global.fetch;

afterEach(() => { global.fetch = originalFetch; });

test.each([
  { ...valid, email: '' },
  { ...valid, phone: '', email: 'test@example.com' },
  { ...valid, email: 'test@example.com' },
  { ...valid, phone: '+82 10 1234 5678' },
])('accepts a name and at least one valid contact: %o', values => {
  expect(validateContact(values)).toEqual({});
});

test('requires a nonblank name and a contact method', () => {
  expect(validateContact({ name: '   ', phone: '', email: ' ' })).toEqual({
    name: '성명을 입력해 주세요.',
    phone: '전화번호와 이메일 중 하나 이상을 입력해 주세요.',
    email: '전화번호와 이메일 중 하나 이상을 입력해 주세요.',
  });
});

test('rejects malformed optional contacts even when the other contact is valid', () => {
  expect(validateContact({ ...valid, email: 'wrong@' })).toHaveProperty('email');
  expect(validateContact({ ...valid, phone: 'call me', email: 'valid@example.com' })).toHaveProperty('phone');
  expect(validateContact({ ...valid, phone: '12' })).toHaveProperty('phone');
});

test('sends only the supplied contacts to the exact authorized recipient', async () => {
  global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ success: 'true' }) });
  const controller = new AbortController();
  await submitContact({ ...valid, name: '  테스트 담당자  ', email: ' ' }, controller.signal);
  expect(global.fetch).toHaveBeenCalledWith('https://formsubmit.co/ajax/assistarsales@gmail.com', expect.objectContaining({
    method: 'POST', credentials: 'omit', signal: controller.signal,
  }));
  const options = (global.fetch as jest.Mock).mock.calls[0][1];
  const payload = JSON.parse(options.body);
  expect(payload).toMatchObject({ name: '테스트 담당자', phone: '010-1234-5678' });
  expect(payload).not.toHaveProperty('email');
  expect(payload).not.toHaveProperty('_captcha');
});

test('does not issue a request for invalid input', async () => {
  global.fetch = jest.fn();
  await expect(submitContact({ ...valid, name: '' }, new AbortController().signal)).rejects.toBeInstanceOf(ContactSubmissionError);
  expect(global.fetch).not.toHaveBeenCalled();
});

test.each([
  { ok: false, json: async () => ({ success: true }) },
  { ok: true, json: async () => ({ success: false }) },
  { ok: true, json: async () => ({ success: 'false' }) },
  { ok: true, json: async () => ({}) },
  { ok: true, json: async () => null },
  { ok: true, json: async () => { throw new SyntaxError('not JSON'); } },
])('never treats an unsuccessful or malformed response as delivered', async response => {
  global.fetch = jest.fn().mockResolvedValue(response);
  await expect(submitContact(valid, new AbortController().signal)).rejects.toThrow();
});

test('recognizes an activation request even with an HTTP and API success response', async () => {
  global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ success: 'true', message: 'This form needs Activation.' }) });
  await expect(submitContact(valid, new AbortController().signal)).rejects.toMatchObject({ reason: 'activation' });
});
