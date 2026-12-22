import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE, HIGHLIGHTS } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onRequestQuote: () => void;
}

export function Hero({ onRequestQuote }: HeroProps) {
  return (
    <section id="top" className="bg-white border-b border-[#E2E6EB]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left editorial column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#0E5A7A] mb-4">
              Residential &amp; Commercial · Plumbing &amp; Sanitary Engineering
            </p>

            <h1 className="font-display font-bold text-[#0F1E2E] tracking-[-0.025em] leading-[1.08] text-[clamp(2.25rem,4vw,3.75rem)] max-w-[16ch]">
              Plumbing and sanitary work built to last.
            </h1>

            <p className="mt-5 text-[16px] leading-[1.65] text-[#475569] max-w-[52ch]">
              Sai Enterprises delivers concealed piping, bathroom renovations,
              SWR drainage, and precision sanitaryware installation for homes,
              apartment blocks, offices, and commercial properties.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 text-[15px] font-medium text-white bg-[#0E5A7A] hover:bg-[#0A4259] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Request a Quote
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#services"
                className="inline-flex items-center min-h-[44px] text-[15px] font-medium text-[#0F1E2E] hover:text-[#0E5A7A] underline underline-offset-4 decoration-[#CBD5E1] hover:decoration-[#0E5A7A] transition-colors whitespace-nowrap shrink-0"
              >
                Explore Services
              </a>
            </div>
          </div>

          {/* Right visual focal anchor */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full overflow-hidden rounded-lg bg-[#E9EEF2] aspect-[16/10] lg:aspect-auto lg:min-h-[420px]">
              <ResilientImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                fallbackLabel="Modern sanitaryware & concealed shower installation"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column capability strip below hero split */}
      <div className="border-t border-[#E2E6EB] bg-[#F7F8FA]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E6EB]">
            {HIGHLIGHTS.map((item) => (
              <div key={item.value} className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                <p className="font-display text-xl font-bold tracking-tight text-[#0F1E2E] tabular-nums">
                  {item.value}
                </p>
                <p className="mt-1 text-sm text-[#475569] leading-snug">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
