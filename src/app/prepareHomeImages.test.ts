import { prepareHomeImages } from './prepareHomeImages';
import mobileBackground from '../assests/images/main_background_m.webp';

const OriginalImage = window.Image;
const originalMatchMedia = window.matchMedia;
let images: HTMLImageElement[];

beforeEach(() => {
  images = [];
  window.Image = jest.fn().mockImplementation(() => {
    const image = document.createElement('img');
    images.push(image);
    return image;
  }) as unknown as typeof Image;
  window.matchMedia = jest.fn().mockReturnValue({ matches: true });
});
afterEach(() => { window.Image = OriginalImage; window.matchMedia = originalMatchMedia; });

test('prepares the mobile background and resolves even when one image fails', async () => {
  const preparation = prepareHomeImages();
  expect(images[0].src).toContain(mobileBackground);
  images[0].dispatchEvent(new Event('error'));
  images.slice(1).forEach(image => image.dispatchEvent(new Event('load')));
  await expect(preparation.ready).resolves.toBeUndefined();
});

test('a decode rejection is treated as a settled image request', async () => {
  const preparation = prepareHomeImages();
  images.forEach(image => {
    image.decode = jest.fn().mockRejectedValue(new Error('decode failed'));
    image.dispatchEvent(new Event('load'));
  });
  await expect(preparation.ready).resolves.toBeUndefined();
});

test('disposal removes load and error handlers', () => {
  const preparation = prepareHomeImages();
  preparation.dispose();
  images.forEach(image => {
    expect(image.onload).toBeNull();
    expect(image.onerror).toBeNull();
  });
});
