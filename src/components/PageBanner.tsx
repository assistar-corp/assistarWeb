import type { ReactNode } from 'react';

interface PageBannerProps {
  className: string;
  contentClassName: string;
  children: ReactNode;
}

export default function PageBanner({ className, contentClassName, children }: PageBannerProps) {
  return (
    <section className={className}>
      <div className={contentClassName}>{children}</div>
    </section>
  );
}
