import { CSSProperties, FC } from 'react';
import { partnerContent } from '../data/partners';
import './css/PartnerLogos.css';

type PartnerStyle = CSSProperties & {
  '--num-logos'?: number;
  '--partner-scale'?: number;
  '--partner-mobile-scale'?: number;
};

const PartnerLogos: FC = () => {
  const renderLogos = (duplicate: boolean) => (
    <div className="logos-slide" aria-hidden={duplicate || undefined}>
      {partnerContent.logos.map(logo => (
        <div
          key={logo.id}
          className={`partner-logo-item ${logo.id}`}
          style={{ '--partner-scale': logo.scale, '--partner-mobile-scale': logo.mobileScale } as PartnerStyle}
        >
          <img src={logo.src} alt={duplicate ? '' : logo.alt} className="partner-logo" loading="lazy" />
        </div>
      ))}
    </div>
  );

  return (
    <div className="partner-logos-container" style={{ '--num-logos': partnerContent.logos.length } as PartnerStyle}>
      <h2 className="partner-logos-title">{partnerContent.title}</h2>
      <div className="logos-marquee">
        {renderLogos(false)}
        {renderLogos(true)}
      </div>
    </div>
  );
};

export default PartnerLogos;
