import { useEffect, useLayoutEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { paths } from '../config/navigation';
import { introSettings } from '../config/intro';
import { hasSeenIntro, markIntroSeen } from '../app/introSession';
import { prepareHomeImages } from '../app/prepareHomeImages';
import useBodyScrollLock from '../hooks/useBodyScrollLock';
import useReducedMotion from '../hooks/useReducedMotion';
import IntroPage from './IntroPage';
import MainPage from './MainPage';
import SiteLayout from './SiteLayout';

type IntroPhase = 'visible' | 'leaving' | 'hidden';

export default function HomePage() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<IntroPhase>(() => pathname === paths.intro && !hasSeenIntro() && !reducedMotion ? 'visible' : 'hidden');
  const active = phase !== 'hidden';
  useBodyScrollLock(active);

  useLayoutEffect(() => {
    if (pathname !== paths.intro) {
      setPhase('hidden');
    } else if (hasSeenIntro() || reducedMotion) {
      setPhase('hidden');
    } else {
      setPhase('visible');
    }
  }, [pathname, reducedMotion]);

  useEffect(() => {
    if (pathname === paths.main) {
      markIntroSeen();
      return;
    }
    if (pathname === paths.intro && (hasSeenIntro() || reducedMotion)) {
      markIntroSeen();
      navigate(paths.main, { replace: true });
    }
  }, [pathname, reducedMotion, navigate]);

  useEffect(() => {
    if (phase !== 'visible') return;
    let cancelled = false;
    let minimumElapsed = false;
    let imagesReady = false;
    const preparation = prepareHomeImages();
    const advance = () => {
      if (!cancelled && minimumElapsed && imagesReady) setPhase('leaving');
    };
    const minimumTimer = window.setTimeout(() => { minimumElapsed = true; advance(); }, introSettings.minimumDisplayMs);
    const maximumTimer = window.setTimeout(() => setPhase('leaving'), introSettings.maximumDisplayMs);
    void preparation.ready.then(() => { imagesReady = true; advance(); });
    return () => {
      cancelled = true;
      preparation.dispose();
      window.clearTimeout(minimumTimer);
      window.clearTimeout(maximumTimer);
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== 'leaving') return;
    const timer = window.setTimeout(() => {
      markIntroSeen();
      setPhase('hidden');
      navigate(paths.main, { replace: true });
    }, reducedMotion ? 0 : introSettings.fadeDurationMs);
    return () => window.clearTimeout(timer);
  }, [phase, navigate, reducedMotion]);

  return (
    <>
      <SiteLayout blocked={active}><MainPage /></SiteLayout>
      {active && <IntroPage leaving={phase === 'leaving'} onSkip={() => setPhase('leaving')} />}
    </>
  );
}
