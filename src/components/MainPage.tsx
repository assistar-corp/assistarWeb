import React, { FC, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import './css/MainPage.css';
import mainPageLogo from '../assests/images/mainpage_logo.svg';
import PartnerLogos from './PartnerLogos';

const productVideo = `${process.env.PUBLIC_URL}/assistar-smart-smith.mp4`;

const MainPage: FC = () => {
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

  return (
    <div className="main-page-container">
      <section className="main-hero-section" aria-label="Smart Smith Machine 제품 소개">
        <video
          ref={backgroundRef}
          className="hero-video-background"
          src={productVideo}
          aria-hidden="true"
          muted
          playsInline
          loop
        />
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
            syncBackground();
            backgroundRef.current?.play().catch(() => {});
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
          <p className="main-text">피트니스 라이프의 새로운 가치를 만듭니다.</p>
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
            <a
              href="https://assistar.co.kr/contact"
              className="main-contact-link"
              aria-label="사전 계약 신청"
              aria-describedby="main-contract-period main-contract-note"
            >
              <span>사전 계약 신청</span>
              <span id="main-contract-period" className="main-contact-period">
                기간 : 2026년 12월 1일부터 2027년 3월 1일
              </span>
            </a>
            <p id="main-contract-note" className="main-contact-note">※ 계약금 별도 없음</p>
          </div>
        </div>
      </section>
      <PartnerLogos />
    </div>
  );
};

export default MainPage;
