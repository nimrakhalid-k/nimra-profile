import Link from 'next/link';
import { essays } from '../../lib/site';
import { SubscribeForm } from '../ui/forms';

export function Writing() {
  return (
    <section id="writing" className="relative overflow-hidden bg-cream section-padding">
      <svg
        className="pointer-events-none absolute right-14 bottom-16 opacity-[0.06]"
        width="160"
        height="160"
        viewBox="0 0 120 120"
        aria-hidden="true"
      >
        <g transform="translate(60,60)">
          {[0, 60, 120, 180, 240, 300].map((rotation) => (
            <ellipse key={rotation} cx="0" cy="-24" rx="8" ry="18" fill="#E05038" transform={`rotate(${rotation})`} />
          ))}
          <circle cx="0" cy="0" r="12" fill="#E05038" />
        </g>
      </svg>

      <div className="relative mb-14 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <div className="section-label mb-3">Content Notes</div>
          <h2 className="heading-display text-[clamp(2.625rem,4vw,4.125rem)] text-ink">Content Notes</h2>
        </div>
        <div className="max-w-[340px] shrink-0 text-left lg:text-right">
          <p className="mb-3 text-base leading-[1.65] font-light text-muted">
            Essays on writing for search, people, and machines — written when I have something worth saying, not when a
            calendar says so.
          </p>
          <Link href="/blog" className="no-underline border-b-[1.5px] border-ink pb-0.5 text-[15px] font-medium text-ink">
            View all essays →
          </Link>
        </div>
      </div>

      <div className="relative flex flex-col gap-px overflow-hidden rounded-[10px] bg-border-warm">
        {essays.map((essay) => (
          <Link
            key={essay.slug}
            href={`/blog/${essay.slug}`}
            className="no-underline flex flex-col items-start justify-between gap-4 bg-cream px-6 py-8 md:flex-row md:gap-12 md:px-10"
          >
            <div className="min-w-0 flex-1">
              <h3 className="heading-display mb-2.5 text-2xl leading-[1.25] tracking-[-0.01em] text-ink">{essay.title}</h3>
              <p className="text-base leading-[1.62] font-light text-muted-light">{essay.excerpt}</p>
            </div>
            <div className="shrink-0 pt-1 text-right">
              <div className="mb-1 text-[13px] text-muted-light">{essay.date}</div>
              <div className="text-[13px] text-subtle">{essay.readTime}</div>
            </div>
          </Link>
        ))}
      </div>

      <div className="relative mt-0.5 rounded-[10px] bg-ink px-8 py-12 md:px-12">
        <p className="heading-display mb-5 text-[26px] leading-[1.2] tracking-[-0.01em] text-cream">
          New notes land in inboxes first.
        </p>
        <SubscribeForm buttonLabel="Subscribe" nested maxWidth="460px" className="mb-3" />
        <p className="text-[13px] font-light text-footer-muted">Free. Irregular on purpose. Unsubscribe anytime.</p>
      </div>
    </section>
  );
}
