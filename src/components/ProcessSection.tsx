import { MATERIAL_STANDARDS, PROCESS_STEPS, SERVICE_REGIONS } from '../data/siteData';

export function ProcessSection() {
  return (
    <section id="process" className="py-16 lg:py-24 bg-[#F7F8FA] border-t border-[#E2E6EB]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl pb-10 border-b border-[#E2E6EB]">
          <p className="text-sm font-medium text-[#0E5A7A] mb-2">
            Workmanship &amp; Method
          </p>
          <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.02em] text-[#0F1E2E] leading-[1.15]">
            Clear steps from inspection to final pressure test
          </h2>
        </div>

        {/* 4-column horizontal hairline-divided workflow */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#E2E6EB] border-b border-[#E2E6EB]">
          {PROCESS_STEPS.map((step) => (
            <div key={step.index} className="py-8 md:px-6 first:md:pl-0 last:md:pr-0">
              <div className="flex items-center gap-2 text-xs font-medium text-[#64748B]">
                <span className="tabular-nums">{step.index}</span>
                <span aria-hidden="true">·</span>
                <span>{step.duration}</span>
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold text-[#0F1E2E]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.6] text-[#475569]">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Materials & standards row */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <h3 className="font-display text-2xl font-bold tracking-tight text-[#0F1E2E]">
              Materials and fittings we work with
            </h3>
            <p className="mt-3 text-[15px] leading-[1.6] text-[#475569]">
              We install client-supplied branded sanitaryware or supply certified piping, valves, and fixtures directly with clear unit pricing.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
            {MATERIAL_STANDARDS.map((item) => (
              <div key={item.title} className="pt-4 border-t border-[#CBD5E1]">
                <h4 className="font-display text-base font-semibold text-[#0F1E2E]">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-[1.6] text-[#475569]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Service coverage regions */}
        <div className="mt-14 pt-8 border-t border-[#E2E6EB] flex flex-col md:flex-row md:items-baseline justify-between gap-4">
          <p className="text-sm font-semibold text-[#0F1E2E] whitespace-nowrap shrink-0">
            Service Coverage
          </p>
          <p className="text-[15px] text-[#334155] flex flex-wrap items-center gap-x-3 gap-y-1">
            {SERVICE_REGIONS.map((region, idx) => (
              <span key={region} className="inline-flex items-center gap-3">
                <span>{region}</span>
                {idx < SERVICE_REGIONS.length - 1 && (
                  <span aria-hidden="true" className="text-[#94A3B8]">
                    ·
                  </span>
                )}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
