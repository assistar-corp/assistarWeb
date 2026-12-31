import { hasSeenIntro, markIntroSeen } from './introSession';
import { introSettings } from '../config/intro';

afterEach(() => { jest.restoreAllMocks(); sessionStorage.clear(); });

test('stores only the seen flag in tab-scoped storage', () => {
  expect(hasSeenIntro()).toBe(false);
  markIntroSeen();
  expect(hasSeenIntro()).toBe(true);
  expect(sessionStorage.getItem(introSettings.sessionKey)).toBe('seen');
});

test('blocked storage writes fall back to memory even when reads remain available', () => {
  jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('blocked'); });
  markIntroSeen();
  expect(hasSeenIntro()).toBe(true);
});
