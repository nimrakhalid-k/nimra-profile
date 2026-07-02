import Link from 'next/link';
import { services } from '../../lib/site';
import { ServiceTags } from '../ui/forms';

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-cream section-padding">
      <svg className="pointer-events-none absolute right-0 bottom-0 left-0 w-full opacity-[0.08]" height="56" viewBox="0 0 1440 56" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M0,28 C120,0 240,56 360,28 C480,0 600,56 720,28 C840,0 960,56 1080,28 C1200,0 1320,56 1440,28"
          stroke="#E05038"
          strokeWidth="2.5"
          fill="none"
        />
      </svg>

      <div className="relative mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <div className="section-label mb-3">Services</div>
          <h2 className="heading-display text-[clamp(2.625rem,4vw,4.125rem)] text-ink">What I can help with</h2>
        </div>
        <Link
          href="#contact"
          className="no-underline mb-2.5 shrink-0 border-b-[1.5px] border-ink pb-0.5 text-[15px] font-medium whitespace-nowrap text-ink md:mb-2.5"
        >
          Need this for your brand? Let&apos;s talk →
        </Link>
      </div>

      <div className="relative grid gap-px overflow-hidden rounded-[10px] bg-border-warm md:grid-cols-3">
        {services.map((service) => (
          <div
            key={service.number}
            className={`flex flex-col gap-5 p-10 md:p-12 ${service.variant === 'dark' ? 'bg-ink' : 'bg-cream'}`}
          >
            <div className="font-serif text-[56px] leading-none tracking-[-0.03em] text-terracotta">{service.number}</div>
            <div>
              <h3
                className={`heading-display mb-3.5 text-[26px] leading-[1.2] tracking-[-0.01em] ${
                  service.variant === 'dark' ? 'text-cream' : 'text-ink'
                }`}
              >
                {service.title}
              </h3>
              <p className="text-[17px] leading-[1.72] font-light text-muted">{service.description}</p>
            </div>
            <ServiceTags tags={service.tags} variant={service.variant} />
          </div>
        ))}
      </div>
    </section>
  );
}
