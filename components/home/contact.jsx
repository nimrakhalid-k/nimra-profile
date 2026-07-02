import Link from 'next/link';
import { contactPillars, site } from '../../lib/site';

export function Contact() {
  return (
    <section id="contact" className="relative flex flex-col gap-14 overflow-hidden bg-terracotta px-6 pt-24 pb-[88px] md:px-16">
      <svg className="pointer-events-none absolute top-[52px] right-16 opacity-[0.14]" width="240" height="110" viewBox="0 0 240 110" aria-hidden="true">
        <path d="M10,55 C60,15 120,95 178,55 C205,35 222,65 240,50" stroke="#FDF8F2" strokeWidth="2.5" fill="none" />
        <path d="M10,79 C60,39 120,119 178,79 C205,59 222,89 240,74" stroke="#FDF8F2" strokeWidth="1.5" fill="none" opacity="0.5" />
      </svg>

      <div className="pointer-events-none absolute bottom-[-160px] left-[-160px] h-[480px] w-[480px] rounded-full border border-cream-18" />
      <div className="pointer-events-none absolute bottom-[-80px] left-[-80px] h-[280px] w-[280px] rounded-full border border-cream-12" />

      <div className="relative font-sans text-xs font-medium tracking-[0.14em] text-cream-55 uppercase">Let&apos;s work together</div>

      <div className="relative">
        <h2 className="heading-display mb-6 text-[clamp(3.25rem,6.5vw,6.5rem)] leading-[0.94] tracking-[-0.04em] text-cream">
          Let&apos;s build
          <br />
          something
          <br />
          <em>visible.</em>
        </h2>
        <p className="mb-9 max-w-[520px] text-[19px] leading-[1.72] font-light text-cream-72">
          If your brand needs to be found — by search engines, answer engines, or the humans behind both — I&apos;d like to
          hear about it, and we can put you on the map.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href={`mailto:${site.email}`}
            className="no-underline inline-block rounded-[28px] bg-cream px-8 py-[15px] text-[15px] font-medium text-terracotta"
          >
            Book a discovery call
          </Link>
          <a href={`mailto:${site.email}`} className="no-underline text-[15px] font-light text-cream-65">
            {site.email}
          </a>
        </div>
      </div>

      <div className="relative grid gap-8 border-t border-cream-20 pt-9 md:grid-cols-3 md:gap-0">
        {contactPillars.map((pillar, index) => (
          <div
            key={pillar.label}
            className={`${index === 0 ? 'md:pr-9 md:border-r md:border-cream-15' : ''} ${
              index === 1 ? 'md:border-r md:border-cream-15 md:px-9' : ''
            } ${index === 2 ? 'md:pl-9' : ''}`}
          >
            <div className="mb-2 font-sans text-[11px] font-medium tracking-[0.12em] text-cream-50 uppercase">{pillar.label}</div>
            <p className="text-[15px] leading-[1.62] font-light text-cream-78">{pillar.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
