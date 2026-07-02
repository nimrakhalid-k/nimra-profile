import Link from 'next/link';

export function About() {
  return (
    <section id="about" className="relative flex flex-col items-start gap-12 overflow-hidden bg-ink section-padding lg:flex-row lg:gap-24">
      <div className="max-w-[520px] flex-1">
        <div className="section-label mb-7">About</div>
        <blockquote className="font-serif text-[clamp(1.75rem,2.8vw,2.75rem)] leading-[1.27] font-normal tracking-[-0.02em] text-cream italic">
          &ldquo;Psychologist-turned-strategist. Curious about why people search, click, and trust.&rdquo;
        </blockquote>
      </div>

      <div className="flex-1 lg:pt-[52px]">
        <p className="mb-6 text-[19px] leading-[1.82] font-light text-muted">
          I spent years studying how people make decisions before I started turning those insights into content strategy. Now
          I run Dank Studio, an organic visibility practice — helping growing brands get found, understood, and trusted
          online.
        </p>
        <p className="mb-10 text-[19px] leading-[1.82] font-light text-muted">
          My work sits at the intersection of SEO, answer engine optimisation, and UX, because the best content doesn&apos;t
          just rank. It gets cited, remembered, and trusted.
        </p>
        <Link href="#contact" className="no-underline border-b-[1.5px] border-terracotta pb-0.5 text-[15px] font-medium text-terracotta">
          Work with me →
        </Link>
      </div>
    </section>
  );
}
