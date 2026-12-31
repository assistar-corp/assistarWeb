import { FC } from 'react';
import PageBanner from './PageBanner';
import LocationCard from './LocationCard';
import { locationContent, locations } from '../data/locations';
import './css/PathPage.css';

const PathPage: FC = () => (
  <div className="path-page">
    <main className="path-main">
      <PageBanner className="path-intro-section" contentClassName="path-intro-content">
        <h1>{locationContent.heading}</h1>
        <p>{locationContent.description}</p>
      </PageBanner>
      <section className="path-body-section">
        {locations.map(location => <LocationCard key={location.id} location={location} />)}
      </section>
    </main>
  </div>
);

export default PathPage;
