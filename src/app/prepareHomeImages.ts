import desktopBackground from '../assests/images/main_background.webp';
import mobileBackground from '../assests/images/main_background_m.webp';
import mainLogo from '../assests/images/mainpage_logo.svg';
import headerLogo from '../assests/images/Main_Header_logo.svg';

export function prepareHomeImages() {
  const background = window.matchMedia?.('(max-width: 768px)').matches ? mobileBackground : desktopBackground;
  const images: HTMLImageElement[] = [];
  const ready = Promise.all([background, mainLogo, headerLogo].map(src => new Promise<void>(resolve => {
    const image = new Image();
    images.push(image);
    image.onload = () => {
      if (typeof image.decode === 'function') void image.decode().catch(() => undefined).then(() => resolve());
      else resolve();
    };
    image.onerror = () => resolve();
    image.decoding = 'async';
    image.src = src;
  }))).then(() => undefined);

  return {
    ready,
    dispose: () => images.forEach(image => { image.onload = null; image.onerror = null; }),
  };
}
