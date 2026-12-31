import mainLogo from '../assests/images/mainpage_logo.svg';
import headerLogo from '../assests/images/Main_Header_logo.svg';

export function prepareHomeImages() {
  const images: HTMLImageElement[] = [];
  const ready = Promise.all([mainLogo, headerLogo].map(src => new Promise<void>(resolve => {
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
