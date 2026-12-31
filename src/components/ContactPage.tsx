import { FormEvent, useEffect, useRef, useState } from 'react';
import PageBanner from './PageBanner';
import PrefetchLink from './PrefetchLink';
import { paths } from '../config/navigation';
import { contactContent } from '../data/contact';
import { ContactErrors, ContactSubmissionError, ContactValues, submitContact, validateContact } from '../services/contact';
import './css/ContactPage.css';

const emptyValues: ContactValues = { name: '', phone: '', email: '' };
const fields = [
  { key: 'name', label: '성명', type: 'text', autoComplete: 'name', placeholder: '성명을 입력해 주세요', maxLength: 80 },
  { key: 'phone', label: '전화번호', type: 'tel', autoComplete: 'tel', placeholder: '010-0000-0000', maxLength: 40 },
  { key: 'email', label: '이메일', type: 'email', autoComplete: 'email', placeholder: 'example@company.com', maxLength: 254 },
] as const;

export default function ContactPage() {
  const [values, setValues] = useState<ContactValues>(emptyValues);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const inFlight = useRef<AbortController | null>(null);
  const timeoutRef = useRef<number | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);

  useEffect(() => () => {
    inFlight.current?.abort();
    inFlight.current = null;
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
  }, []);
  useEffect(() => {
    if (status === 'success' || status === 'error') feedbackRef.current?.focus();
  }, [status]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    setMessage('');
    if (Object.keys(nextErrors).length) {
      setStatus('idle');
      const first = fields.find(field => nextErrors[field.key]);
      if (first) formRef.current?.querySelector<HTMLInputElement>(`#contact-${first.key}`)?.focus();
      return;
    }

    const controller = new AbortController();
    inFlight.current = controller;
    let timedOut = false;
    const timeout = window.setTimeout(() => { timedOut = true; controller.abort(); }, 20000);
    timeoutRef.current = timeout;
    setStatus('submitting');
    try {
      await submitContact(values, controller.signal);
      if (inFlight.current !== controller) return;
      setValues(emptyValues);
      setStatus('success');
      setMessage(contactContent.successMessage);
    } catch (error) {
      if (inFlight.current !== controller) return;
      setStatus('error');
      setMessage(timedOut ? contactContent.timeoutMessage :
        error instanceof ContactSubmissionError && error.reason === 'activation' ? contactContent.activationMessage : contactContent.errorMessage);
    } finally {
      window.clearTimeout(timeout);
      if (timeoutRef.current === timeout) timeoutRef.current = null;
      if (inFlight.current === controller) inFlight.current = null;
    }
  }

  return (
    <main className="contact-page">
      <PageBanner className="contact-banner" contentClassName="contact-banner-content">
        <h1>{contactContent.heading}</h1>
        <p>{contactContent.description}</p>
      </PageBanner>
      <section className="contact-body" aria-labelledby="contact-form-title">
        <div className="contact-card">
          <h2 id="contact-form-title">{contactContent.formHeading}</h2>
          <p className="contact-description">{contactContent.formDescription}</p>
          <p id="contact-hint" className="contact-hint">{contactContent.contactHint}</p>
          <form ref={formRef} onSubmit={handleSubmit} noValidate aria-labelledby="contact-form-title" aria-busy={status === 'submitting'}>
            <fieldset className="contact-fields" disabled={status === 'submitting'}>
              <legend className="contact-sr-only">문의자 정보</legend>
              {fields.map(field => (
                <div className="contact-field" key={field.key}>
                  <label htmlFor={`contact-${field.key}`}>
                    {field.label}{field.key === 'name' && <span className="contact-required"> (필수)</span>}
                  </label>
                  <input
                    id={`contact-${field.key}`}
                    name={field.key}
                    type={field.type}
                    autoComplete={field.autoComplete}
                    placeholder={field.placeholder}
                    maxLength={field.maxLength}
                    required={field.key === 'name'}
                    value={values[field.key]}
                    aria-invalid={Boolean(errors[field.key])}
                    aria-describedby={[field.key !== 'name' ? 'contact-hint' : '', errors[field.key] ? `contact-${field.key}-error` : ''].filter(Boolean).join(' ') || undefined}
                    onChange={event => {
                      const value = event.target.value;
                      setValues(current => ({ ...current, [field.key]: value }));
                      setErrors({});
                      if (status !== 'idle') { setStatus('idle'); setMessage(''); }
                    }}
                  />
                  {errors[field.key] && <p className="contact-field-error" id={`contact-${field.key}-error`}>{errors[field.key]}</p>}
                </div>
              ))}
              <p className="contact-privacy">
                성명과 입력한 연락처는 신청 확인·회신에 이용하며, 회사가 관리하는 자료는 상담·신청 처리 완료 후 바로 삭제합니다.
                외부 전송 서비스의 보관기간 등 자세한 내용은 <PrefetchLink to={paths.privacy}>개인정보처리방침</PrefetchLink>에서 확인해 주세요.
              </p>
              <button className="contact-submit" type="submit">
                {status === 'submitting' ? contactContent.submittingLabel : contactContent.submitLabel}
              </button>
            </fieldset>
            {Object.keys(errors).length > 0 && <p role="alert" className="contact-field-error">입력 내용을 확인해 주세요.</p>}
            {message && <div ref={feedbackRef} tabIndex={-1} role={status === 'error' ? 'alert' : 'status'} className={`contact-feedback contact-feedback-${status}`}>{message}</div>}
          </form>
          <p className="contact-email">이메일 문의 <a href={`mailto:${contactContent.recipient}`}>{contactContent.recipient}</a></p>
        </div>
      </section>
    </main>
  );
}
