import { prepareHomeImages } from './prepareHomeImages';
import mainLogo from '../assests/images/mainpage_logo.svg';
import headerLogo from '../assests/images/Main_Header_logo.svg';

const OriginalImage = window.Image;
let images: HTMLImageElement[];

beforeEach(() => {
  images = [];
  window.Image = jest.fn().mockImplementation(() => {
    const image = document.createElement('img');
    images.push(image);
    return image;
  }) as unknown as typeof Image;
});
afterEach(() => { window.Image = OriginalImage; });

test('prepares both logos and resolves even when one image fails', async () => {
  const preparation = prepareHomeImages();
  expect(images).toHaveLength(2);
  expect(images[0].src).toContain(mainLogo);
  expect(images[1].src).toContain(headerLogo);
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
