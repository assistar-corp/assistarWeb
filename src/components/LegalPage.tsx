import { useEffect } from 'react';
import { LegalDocument, privacyDocument, termsDocument } from '../data/legal';
import { paths } from '../config/navigation';
import PageBanner from './PageBanner';
import PrefetchLink from './PrefetchLink';
import './css/LegalPage.css';

function LegalPage({ document }: { document: LegalDocument }) {
  useEffect(() => {
    const previousTitle = window.document.title;
    window.document.title = `${document.title} | 어시스타`;
    if (!window.location.hash) window.scrollTo(0, 0);
    return () => { window.document.title = previousTitle; };
  }, [document]);

  return (
    <main className="legal-page">
      <PageBanner className="legal-banner" contentClassName="legal-banner-content">
        <p className="legal-eyebrow">ASSISTAR</p>
        <h1>{document.title}</h1>
        <p>홈페이지 이용과 개인정보 보호에 관한 안내</p>
      </PageBanner>
      <article className="legal-body" aria-label={document.title}>
        <p className="legal-introduction">{document.introduction}</p>
        <aside className="legal-review" aria-label="문서 검토 상태">
          <strong>검토본 · 시행일 미정</strong>
          <p>{document.reviewNote}</p>
        </aside>
        <nav className="legal-contents" aria-label={`${document.title} 목차`}>
          <h2>목차</h2>
          <ol>{document.sections.map(section => <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>)}</ol>
        </nav>
        {document.sections.map(section => (
          <section className="legal-section" id={section.id} key={section.id} aria-labelledby={`legal-${section.id}`}>
            <h2 id={`legal-${section.id}`}>{section.title}</h2>
            {section.content}
          </section>
        ))}
        <div className="legal-related">
          <PrefetchLink to={document === privacyDocument ? paths.terms : paths.privacy}>
            {document === privacyDocument ? '이용약관 보기' : '개인정보처리방침 보기'}
          </PrefetchLink>
          <PrefetchLink to={paths.contact}>사전 계약 신청</PrefetchLink>
        </div>
      </article>
    </main>
  );
}

export function PrivacyPage() { return <LegalPage document={privacyDocument} />; }
export function TermsPage() { return <LegalPage document={termsDocument} />; }
