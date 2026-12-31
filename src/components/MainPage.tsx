import React, { FC, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import './css/MainPage.css';
import mainPageLogo from '../assests/images/mainpage_logo.svg';
import PartnerLogos from './PartnerLogos';
import { mainContent } from '../data/main';
import { contactContent } from '../data/contact';
import { mobileLayout, paths } from '../config/navigation';
import useMediaQuery from '../hooks/useMediaQuery';
import PrefetchLink from './PrefetchLink';

const productVideo = `${process.env.PUBLIC_URL}/assistar-smart-smith.mp4`;

const MainPage: FC = () => {
  const mobile = useMediaQuery(mobileLayout);
  const videoRef = useRef<HTMLVideoElement>(null);
  const backgroundRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => setPlaying(false));
    } else {
      video.pause();
    }
  };

  // 재생과 반복 시점은 원본 영상을 기준으로 맞춥니다.
  const syncBackground = () => {
    const video = videoRef.current;
    const background = backgroundRef.current;
    if (video && background && Math.abs(video.currentTime - background.currentTime) > 0.25) {
      background.currentTime = video.currentTime;
    }
  };

  const playBackground = () => {
    syncBackground();
    backgroundRef.current?.play().catch(() => {});
  };

  return (
    <div className="main-page-container">
      <section
        className={mobile ? 'main-hero-section mobile-hero' : 'main-hero-section'}
        aria-label="Smart Smith Machine 제품 소개"
      >
        {!mobile && (
          <video
            ref={backgroundRef}
            className="hero-video-background"
            src={productVideo}
            aria-hidden="true"
            muted
            playsInline
            loop
            onLoadedMetadata={() => {
              if (playing) playBackground();
            }}
          />
        )}
        <video
          ref={videoRef}
          className="hero-video"
          src={productVideo}
          aria-label="Smart Smith Machine 제품 영상"
          autoPlay
          muted={muted}
          playsInline
          loop
          onPlaying={() => {
            setPlaying(true);
            playBackground();
          }}
          onWaiting={() => backgroundRef.current?.pause()}
          onTimeUpdate={syncBackground}
          onPause={() => {
            setPlaying(false);
            backgroundRef.current?.pause();
          }}
        />
        <div className="hero-content-wrapper">
          <img src={mainPageLogo} alt="Assistar" className="main-page-logo" />
          <p className="main-text">{mainContent.tagline}</p>
          <div className="hero-video-controls">
            <button type="button" onClick={togglePlayback} aria-label={playing ? '일시정지' : '재생'}>
              {playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
            </button>
            <button type="button" onClick={() => setMuted(!muted)} aria-label={muted ? '소리 켜기' : '소리 끄기'}>
              {muted ? <VolumeX size={19} /> : <Volume2 size={19} />}
              <span>{muted ? '소리 켜기' : '소리 끄기'}</span>
            </button>
          </div>
          <div className="main-contact-action">
            <PrefetchLink
              to={paths.contact}
              onClick={() => window.scrollTo(0, 0)}
              className="main-contact-link"
              aria-label={contactContent.heading}
              aria-describedby="main-contract-period main-contract-note"
            >
              <span>{contactContent.heading}</span>
              <span id="main-contract-period" className="main-contact-period">
                {contactContent.applicationPeriod}
              </span>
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
