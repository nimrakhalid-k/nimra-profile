import Image from 'next/image';
import { site } from '../../lib/site';
import { SubscribeForm } from '../ui/forms';

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen flex-col items-center gap-10 overflow-hidden bg-hero px-6 pt-[120px] pb-20 md:flex-row md:gap-10 md:px-16 md:pb-20">
      <div className="pointer-events-none absolute right-[-200px] bottom-[-200px] h-[620px] w-[620px] rounded-full border border-terracotta opacity-[0.09]" />
      <div className="pointer-events-none absolute right-[-110px] bottom-[-110px] h-[380px] w-[380px] rounded-full border border-terracotta opacity-[0.07]" />

      <svg
        className="pointer-events-none absolute bottom-[72px] left-6 opacity-10 md:left-16"
        width="340"
        height="72"
        viewBox="0 0 340 72"
        aria-hidden="true"
      >
        <path d="M0,36 C42,8 84,64 126,36 C168,8 210,64 252,36 C294,8 326,56 340,36" stroke="#E05038" strokeWidth="2" fill="none" />
        <path
          d="M0,56 C42,28 84,84 126,56 C168,28 210,84 252,56 C294,28 326,76 340,56"
          stroke="#E05038"
          strokeWidth="1.2"
          fill="none"
          opacity="0.5"
        />
      </svg>

      <div className="relative z-10 min-w-0 flex-1">
        <div className="section-label mb-7">{site.role}</div>
        <h1 className="heading-display mb-7 text-[clamp(2.75rem,5.6vw,5.5rem)] leading-[1.02] tracking-[-0.035em]">
          Content that gets
          <br />
          <em className="text-accent-plum">found</em> — by people
          <br />
          &amp; machines.
        </h1>
        <p className="mb-9 max-w-[480px] text-[19px] leading-[1.78] font-light text-muted">
          I&apos;m Nimra. I help brands stay visible as search splits into engines that rank and engines that answer. This
          site is where I think out loud about it.
        </p>

        <SubscribeForm buttonLabel="Subscribe to Content Notes" className="mb-3" />
        <p className="text-[13px] font-light text-muted-light">Essays on writing for search, people, and machines.</p>
      </div>

      <div className="relative z-10 flex shrink-0 items-center justify-center px-4 py-14 md:px-8 md:py-14 md:pl-4">
        <div className="pointer-events-none absolute top-2 right-1 z-2 rotate-[-5deg] font-hand text-[27px] whitespace-nowrap text-ink">
          Hi, I&apos;m Nimra!
        </div>

        <svg className="pointer-events-none absolute top-[38px] right-[54px] z-2" width="50" height="58" viewBox="0 0 50 58" aria-hidden="true">
          <path d="M40,5 C28,5 8,22 16,50" stroke="#8B5E7A" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M12,46 L16,50 L20,45" stroke="#8B5E7A" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

        <div className="flex h-[260px] w-[260px] items-center justify-center overflow-hidden rounded-full bg-photo shadow-[0_8px_48px_rgba(0,0,0,0.12)] md:h-[300px] md:w-[300px]">
          <Image
            src="/images/profile.jpg"
            alt="Nimra Khalid"
            width={300}
            height={300}
            priority
            className="h-full w-full object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
}
