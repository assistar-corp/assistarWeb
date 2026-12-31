import { paths } from '../config/navigation';

// Keep assets inside their page chunks instead of importing all pages eagerly.
export const pageLoaders = {
  [paths.intro]: () => import('../components/HomePage'),
  [paths.main]: () => import('../components/HomePage'),
  [paths.overview]: () => import('../components/IntroducePage'),
  [paths.ceo]: () => import('../components/CEOPage'),
  [paths.locations]: () => import('../components/PathPage'),
  [paths.contact]: () => import('../components/ContactPage'),
  [paths.privacy]: () => import('../components/LegalPage').then(page => ({ default: page.PrivacyPage })),
  [paths.terms]: () => import('../components/LegalPage').then(page => ({ default: page.TermsPage })),
};

export function preloadPage(path: string | undefined): void {
  if (!path || !Object.prototype.hasOwnProperty.call(pageLoaders, path)) return;
  const load = pageLoaders[path as keyof typeof pageLoaders];
  // A failed speculative request must not prevent normal navigation or retry.
  void load().catch(() => undefined);
}
