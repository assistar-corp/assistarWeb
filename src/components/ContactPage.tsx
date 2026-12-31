import { ArrowUpRight, Instagram, Mail } from 'lucide-react';
import PageBanner from './PageBanner';
import { contactContent } from '../data/contact';
import './css/ContactPage.css';

export default function ContactPage() {
  const { heading, description, recipient, instagram } = contactContent;

  return (
    <main className="contact-page">
      <PageBanner className="contact-banner" contentClassName="contact-banner-content">
        <h1>{heading}</h1>
        <p>{description}</p>
      </PageBanner>
      <div className="contact-body">
        <a className="contact-link" href={`mailto:${recipient}`}>
          <Mail aria-hidden="true" />
          <span>
            <strong>이메일 문의</strong>
            <span className="contact-address">{recipient}</span>
          </span>
          <ArrowUpRight aria-hidden="true" />
        </a>
        <a className="contact-link" href={`https://www.instagram.com/${instagram}/`}>
          <Instagram aria-hidden="true" />
          <span>
            <strong>인스타그램 프로필에서 DM 보내기</strong>
            <span className="contact-address">@{instagram}</span>
          </span>
          <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </main>
  );
}
