import { FC } from 'react';
import { company, legalLinks } from '../data/company';
import PrefetchLink from './PrefetchLink';
import './css/Footer.css';

const Footer: FC = () => (
  <footer className="footer">
    <div className="footer-container">
      <div className="footer-bottom">
        <div className="footer-bottom-left">
          <div className="footer-logo-container">
            <img src={company.footerLogos.symbol} alt="어시스타 심볼" className="footer-logo-symbol" loading="lazy" />
            <img src={company.footerLogos.text} alt="ASSISTAR STRENGTH EQUIPMENT" className="footer-logo-text" loading="lazy" />
          </div>
          <div>
            <p>
              상호 : {company.name}&nbsp;&nbsp;&nbsp;&nbsp;대표이사 : {company.ceo} <span className="mobile-break">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;사업자등록번호 : {company.registrationNumber}</span>
            </p>
            <p>
              주소 : {company.postalCode} {company.footerAddress} <span className="mobile-break">대표전화 : {company.phone}</span>
            </p>
            <p className="copyright">
              © {company.copyrightYear} <span style={{ fontWeight: '900' }}>{company.shortName}</span>, Inc. All Rights Reserved
            </p>
          </div>
        </div>
        <div className="footer-bottom-right">
          {legalLinks.map(link => <PrefetchLink key={link.label} to={link.href}>{link.label}</PrefetchLink>)}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
