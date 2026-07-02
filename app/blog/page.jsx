import Link from 'next/link';
import { essays, site } from '../../lib/site';
import { SiteFooter } from '../../components/site-footer';
import { SiteNav } from '../../components/site-nav';

export const metadata = {
  title: `Content Notes | ${site.name}`,
  description: 'Essays on writing for search, people, and machines.',
};

export default function BlogPage() {
  return (
    <>
      <SiteNav />
      <main className="min-h-screen pt-[68px]">
        <section className="section-padding">
          <div className="section-label mb-3">Content Notes</div>
          <h1 className="heading-display mb-6 text-[clamp(2.625rem,4vw,4.125rem)] text-ink">All essays</h1>
          <p className="mb-12 max-w-2xl text-[19px] leading-[1.78] font-light text-muted">
            Essays on writing for search, people, and machines. More posts will live here as the site grows.
          </p>

          <div className="flex flex-col gap-px overflow-hidden rounded-[10px] bg-border-warm">
            {essays.map((essay) => (
              <Link
                key={essay.slug}
                href={`/blog/${essay.slug}`}
                className="no-underline flex flex-col items-start justify-between gap-4 bg-cream px-6 py-8 md:flex-row md:gap-12 md:px-10"
              >
                <div className="min-w-0 flex-1">
                  <h2 className="heading-display mb-2.5 text-2xl leading-[1.25] tracking-[-0.01em] text-ink">{essay.title}</h2>
                  <p className="text-base leading-[1.62] font-light text-muted-light">{essay.excerpt}</p>
                </div>
                <div className="shrink-0 pt-1 text-right">
                  <div className="mb-1 text-[13px] text-muted-light">{essay.date}</div>
                  <div className="text-[13px] text-subtle">{essay.readTime}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
