import { FC } from 'react';
import PageBanner from './PageBanner';
import TextBlocks from './TextBlocks';
import { ceoContent, ceoText } from '../data/ceo';
import introduceLogo from '../assests/images/introduce_logo.svg';
import './css/CEOPage.css';

const CEOPage: FC = () => (
  <div className="ceo-page">
    <main className="ceo-main">
      <PageBanner className="ceo-intro-section" contentClassName="ceo-intro-content">
        <h1>{ceoContent.heading}</h1>
        <p>{ceoContent.description}</p>
      </PageBanner>
      <section className="ceo-second-section">
        <div className="ceo-intro-footer">
          <img src={introduceLogo} alt="Assistar Logo" className="ceo-introduce-logo" loading="lazy" />
          <div className="ceo-intro-footer-text">
            <TextBlocks blocks={ceoText} />
            <br />
            <br />
            <h3><strong>{ceoContent.signature}</strong></h3>
          </div>
        </div>
      </section>
    </main>
  </div>
);

export default CEOPage;
