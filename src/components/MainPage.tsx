import React, { FC } from 'react';
import './css/MainPage.css';
import mainPageLogo from '../assests/images/mainpage_logo.svg';

import PartnerLogos from './PartnerLogos';
import { mainContent } from '../data/main';
import { contactContent } from '../data/contact';
import { paths } from '../config/navigation';
import PrefetchLink from './PrefetchLink';

const MainPage: FC = () => {
  return (
    <div className="main-page-container">
      
      <section className="main-hero-section">
        <div className="hero-content-wrapper">
          <img src={mainPageLogo} alt="Main Page Logo" className="main-page-logo" />
          <p className='main-text'>{mainContent.tagline}</p>
          <div className="main-contact-action">
            <PrefetchLink
              to={paths.contact}
              className="main-contact-link"
              aria-label={contactContent.heading}
              aria-describedby="main-contract-period main-contract-note"
            >
              <span>{contactContent.heading}</span>
              <span id="main-contract-period" className="main-contact-period">{contactContent.applicationPeriod}</span>
            </PrefetchLink>
            <p id="main-contract-note" className="main-contact-note">{contactContent.depositNote}</p>
          </div>
        </div>
      </section>

      <PartnerLogos />
    </div>
  );
};

export default MainPage;
