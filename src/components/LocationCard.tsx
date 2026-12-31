import type { CompanyLocation } from '../data/locations';

export default function LocationCard({ location }: { location: CompanyLocation }) {
  return (
    <div className="location-section">
      <div className="location-description">
        <h2>{location.name}</h2>
        <p>
          {location.address}{location.addressSuffix}
          {location.mobileNote && <> <span className="mobile-break">{location.mobileNote}</span></>}
        </p>
      </div>
      <div className="map-container">
        <iframe
          src={`https://maps.google.com/maps?q=${encodeURI(location.mapQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
          width="100%"
          height="450"
          frameBorder="0"
          style={{ border: 0 }}
          allowFullScreen
          aria-hidden="false"
          tabIndex={0}
          title={location.mapTitle}
        />
      </div>
    </div>
  );
}
