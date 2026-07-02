import { marqueeItems } from '../../lib/site';

const marqueeText = marqueeItems.map((item) => `${item} · `).join('');

export function Marquee() {
  return (
    <div className="overflow-hidden bg-terracotta py-3.5">
      <div className="animate-marquee flex will-change-transform">
        {[0, 1].map((index) => (
          <span
            key={index}
            className="shrink-0 font-sans text-xs font-normal tracking-[0.13em] text-cream uppercase"
          >
            {marqueeText}
          </span>
        ))}
      </div>
    </div>
  );
}
