import Link from 'next/link';
import { notFound } from 'next/navigation';
import { essays, site } from '../../../lib/site';
import { SiteFooter } from '../../../components/site-footer';
import { SiteNav } from '../../../components/site-nav';

export function generateStaticParams() {
  return essays.map((essay) => ({ slug: essay.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const essay = essays.find((item) => item.slug === slug);

  if (!essay) {
    return {};
  }

  return {
    title: `${essay.title} | ${site.name}`,
    description: essay.excerpt,
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const essay = essays.find((item) => item.slug === slug);

  if (!essay) {
    notFound();
  }

  return (
    <>
      <SiteNav />
      <main className="min-h-screen pt-[68px]">
        <article className="section-padding">
          <Link href="/blog" className="no-underline mb-8 inline-block text-sm font-medium text-terracotta">
            ← Back to Content Notes
          </Link>
          <div className="section-label mb-4">Content Notes</div>
          <h1 className="heading-display mb-4 max-w-4xl text-[clamp(2rem,4vw,3.5rem)] text-ink">{essay.title}</h1>
          <p className="mb-10 text-sm text-muted-light">
            {essay.date} · {essay.readTime}
          </p>
          <div className="max-w-2xl space-y-6 text-[19px] leading-[1.82] font-light text-muted">
            <p>{essay.excerpt}</p>
            <p>
              This is a placeholder post page. When you&apos;re ready to add a real blog, you can swap this route for MDX or
              a CMS and keep the same URL structure.
            </p>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
