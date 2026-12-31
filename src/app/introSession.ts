import { introSettings } from '../config/intro';

let seenWithoutStorage = false;

export function hasSeenIntro(): boolean {
  try {
    return seenWithoutStorage || window.sessionStorage.getItem(introSettings.sessionKey) === 'seen';
  } catch {
    return seenWithoutStorage;
  }
}

export function markIntroSeen(): void {
  try {
    window.sessionStorage.setItem(introSettings.sessionKey, 'seen');
  } catch {
    seenWithoutStorage = true;
  }
}
