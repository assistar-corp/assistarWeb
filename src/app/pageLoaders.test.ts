import { createElement } from 'react';
import { pageLoaders, preloadPage } from './pageLoaders';

test('a failed speculative request is handled and a later interaction can retry', async () => {
  const load = jest.spyOn(pageLoaders, '/main')
    .mockRejectedValueOnce(new Error('offline'))
    .mockResolvedValueOnce({ default: () => createElement('div') });
  preloadPage('/main');
  await Promise.resolve();
  preloadPage('/main');
  await Promise.resolve();
  expect(load).toHaveBeenCalledTimes(2);
  load.mockRestore();
});

test('ignores paths that are not application pages', () => {
  expect(() => preloadPage('/unknown')).not.toThrow();
  expect(() => preloadPage('toString')).not.toThrow();
  expect(() => preloadPage(undefined)).not.toThrow();
});
