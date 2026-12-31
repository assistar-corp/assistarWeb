import { CSSProperties, useEffect, useRef } from 'react';
import { introSettings } from '../config/intro';
import introLogo from '../assests/images/intro_logo.svg';
import './css/IntroPage.css';

interface IntroPageProps {
  leaving?: boolean;
  loading?: boolean;
  onSkip?: () => void;
}

export default function IntroPage({ leaving = false, loading = false, onSkip }: IntroPageProps) {
  const skipRef = useRef<HTMLButtonElement>(null);
  const hasSkip = Boolean(onSkip);
  useEffect(() => { if (hasSkip) skipRef.current?.focus({ preventScroll: true }); }, [hasSkip]);

  return (
    <div
      className={`intro-screen${leaving ? ' intro-screen-leaving' : ''}`}
      style={{ '--intro-fade-duration': `${introSettings.fadeDurationMs}ms` } as CSSProperties}
      role={loading ? 'status' : 'dialog'}
      aria-modal={loading ? undefined : true}
      aria-label={loading ? '메인 화면을 불러오는 중입니다' : '어시스타 시작 화면'}
      onKeyDown={event => {
        if (onSkip && event.key === 'Escape') { event.preventDefault(); onSkip(); }
        if (onSkip && event.key === 'Tab') { event.preventDefault(); skipRef.current?.focus(); }
      }}
    >
      <img src={introLogo} alt="ASSISTAR" width="594" height="420" className="intro-screen-logo" />
      {loading && <p className="intro-screen-loading">잠시만 기다려 주세요.</p>}
      {onSkip && <button ref={skipRef} type="button" className="intro-screen-skip" onClick={onSkip}>바로 입장</button>}
    </div>
  );
}
