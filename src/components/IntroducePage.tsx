import { FC } from 'react';
import InfiniteImageSlider from './InfiniteImageSlider';
import PageBanner from './PageBanner';
import TextBlocks from './TextBlocks';
import { overviewContent, overviewText } from '../data/overview';
import { certificationContent, certificationImages } from '../data/certifications';
import introduceLogo from '../assests/images/introduce1.webp';
import './css/IntroducePage.css';

const IntroducePage: FC = () => (
  <div className="introduce-page">
    <main className="introduce-main">
      <PageBanner className="intro-section" contentClassName="intro-content">
        <div className="desktop-content">
          <h1>{overviewContent.heading}</h1>
          {overviewContent.description.map(text => <p key={text}>{text}</p>)}
          <h3>{overviewContent.companyName}</h3>
        </div>
        <div className="mobile-content">
          <h1>{overviewContent.mobileHeading}</h1>
          <p>{overviewContent.mobileDescription}</p>
        </div>
      </PageBanner>
      <section className="intro-second-section">
        <div className="intro-new-layout">
          <img src={introduceLogo} alt="Assistar New Logo" className="introduce-logo" loading="lazy" />
          <div className="text-sections-container">
            <div className="vision-text-section">
              <p className="vision-title"><strong>{overviewContent.visionLabel}</strong></p>
              <p className="vision-subtitle">{overviewContent.vision}</p>
            </div>
            <div className="short-vertical-line" />
            <div className="user-content-section">
              <TextBlocks blocks={overviewText} />
            </div>
          </div>
        </div>
      </section>
      <section className="intro-certi-section">
        <InfiniteImageSlider {...certificationContent} images={certificationImages} className="assistar-certi-slider" />
      </section>
    </main>
  </div>
);

export default IntroducePage;
