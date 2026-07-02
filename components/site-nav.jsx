'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { navigation, site } from '../lib/site';

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-[100] flex h-[68px] items-center justify-between px-6 transition-[background,border-color,backdrop-filter] duration-[350ms] md:px-16 ${
        scrolled ? 'nav-scrolled' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <Link href="#top" className="no-underline font-serif text-[19px] tracking-[-0.01em] text-ink">
        {site.name}
      </Link>

      <div className="hidden items-center gap-9 md:flex">
        {navigation.map((item) =>
          item.cta ? (
            <Link
              key={item.href}
              href={item.href}
              className="no-underline rounded-3xl bg-ink px-[26px] py-2.5 text-sm font-medium whitespace-nowrap text-cream"
            >
              {item.label}
            </Link>
          ) : (
            <Link key={item.href} href={item.href} className="no-underline text-[15px] text-muted">
              {item.label}
            </Link>
          ),
        )}
      </div>

      <Link
        href="#contact"
        className="no-underline rounded-3xl bg-ink px-5 py-2 text-sm font-medium text-cream md:hidden"
      >
        Let&apos;s talk
      </Link>
    </nav>
  );
}
