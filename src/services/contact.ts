import { contactContent } from '../data/contact';

export interface ContactValues {
  name: string;
  phone: string;
  email: string;
}

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export function validateContact(values: ContactValues): ContactErrors {
  const name = values.name.trim();
  const phone = values.phone.trim();
  const email = values.email.trim();
  const errors: ContactErrors = {};

  if (!name) errors.name = '성명을 입력해 주세요.';
  else if (name.length > 80) errors.name = '성명은 80자 이내로 입력해 주세요.';

  if (!phone && !email) {
    errors.phone = contactContent.contactHint;
    errors.email = contactContent.contactHint;
  }
  if (phone) {
    const digits = phone.replace(/\D/g, '');
    if (!/^\+?[\d\s().-]+$/.test(phone) || digits.length < 7 || digits.length > 15) {
      errors.phone = '올바른 전화번호를 입력해 주세요.';
    }
  }
  if (email && (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
    errors.email = '올바른 이메일 주소를 입력해 주세요.';
  }
  return errors;
}

export class ContactSubmissionError extends Error {
  constructor(public readonly reason: 'activation' | 'delivery') {
    super(reason);
    this.name = 'ContactSubmissionError';
  }
}

export async function submitContact(values: ContactValues, signal: AbortSignal): Promise<void> {
  if (Object.keys(validateContact(values)).length) throw new ContactSubmissionError('delivery');

  const payload: Record<string, string> = {
    name: values.name.trim(),
    _subject: contactContent.emailSubject,
    _template: 'table',
  };
  if (values.phone.trim()) payload.phone = values.phone.trim();
  if (values.email.trim()) payload.email = values.email.trim();

  const response = await fetch(`https://formsubmit.co/ajax/${contactContent.recipient}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
    signal,
    credentials: 'omit',
  });
  if (!response.ok) throw new ContactSubmissionError('delivery');

  const result: unknown = await response.json();
  if (!result || typeof result !== 'object') throw new ContactSubmissionError('delivery');
  const { success, message } = result as { success?: unknown; message?: unknown };
  // Activation requests are not a confirmed inquiry, even when HTTP is 200.
  if (typeof message === 'string' && /activat|confirm your email/i.test(message)) {
    throw new ContactSubmissionError('activation');
  }
  if (success !== true && success !== 'true') throw new ContactSubmissionError('delivery');
}
