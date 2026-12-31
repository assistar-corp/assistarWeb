import { Link, LinkProps } from 'react-router-dom';
import { preloadPage } from '../app/pageLoaders';

export default function PrefetchLink({ to, onMouseEnter, onFocus, onTouchStart, ...props }: LinkProps) {
  const preload = () => preloadPage(typeof to === 'string' ? to : to.pathname);

  return (
    <Link
      {...props}
      to={to}
      onMouseEnter={event => { preload(); onMouseEnter?.(event); }}
      onFocus={event => { preload(); onFocus?.(event); }}
      onTouchStart={event => { preload(); onTouchStart?.(event); }}
    />
  );
}
