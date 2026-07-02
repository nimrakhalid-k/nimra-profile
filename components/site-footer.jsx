import Link from 'next/link';
import { navigation, site } from '../lib/site';

export function SiteFooter() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-8 bg-ink px-6 py-11 md:px-16">
      <div className="font-serif text-lg tracking-[-0.01em] text-cream">{site.name}</div>

      <nav className="flex flex-wrap items-center gap-8">
        {navigation
          .filter((item) => !item.cta)
          .map((item) => (
            <Link key={item.href} href={item.href} className="no-underline text-sm text-footer-muted">
              {item.label}
            </Link>
          ))}
        <Link href="#contact" className="no-underline text-sm text-footer-muted">
          Contact
        </Link>
      </nav>

      <div className="flex flex-col gap-1 text-right">
        <div className="text-[13px] tracking-[0.04em] text-footer-dim">© {new Date().getFullYear()} {site.name}</div>
        <div className="text-xs text-footer-dim">
          Client work lives at{' '}
          <a href={site.studioUrl} className="no-underline border-b border-footer-dim text-footer-muted">
            {site.studioName} →
          </a>
        </div>
      </div>
    </footer>
  );
}
