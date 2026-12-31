import { ReactNode, useLayoutEffect, useRef } from 'react';
import Header from './Header';
import Footer from './Footer';

export default function SiteLayout({ children, blocked = false }: { children: ReactNode; blocked?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const element = ref.current;
    if (blocked) element?.setAttribute('inert', '');
    else element?.removeAttribute('inert');
    return () => { element?.removeAttribute('inert'); };
  }, [blocked]);

  return <div ref={ref} aria-hidden={blocked || undefined}><Header />{children}<Footer /></div>;
}
