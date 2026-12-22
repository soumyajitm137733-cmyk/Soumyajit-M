import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES, type ServiceCategory, type ServiceItem } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

const FILTER_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'plumbing', label: 'Plumbing' },
  { id: 'sanitaryware', label: 'Sanitaryware' },
  { id: 'drainage', label: 'Drainage & Repair' },
];

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('all');

  const visibleServices =
    activeFilter === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeFilter);

  const featuredServices = visibleServices.filter((service) => service.featured && service.image);
  const standardServices = visibleServices.filter((service) => !(service.featured && service.image));

  return (
    <section id="services" className="py-16 lg:py-24 bg-[#F7F8FA]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section header & interactive segmented filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E2E6EB]">
          <div>
            <p className="text-sm font-medium text-[#0E5A7A] mb-2">
              Capabilities &amp; Scope
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.02em] text-[#0F1E2E] leading-[1.15]">
              Complete plumbing and sanitary services
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter services by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E9EDF2] rounded-lg self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-[38px] px-3.5 py-1.5 text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#0F1E2E] shadow-sm'
                      : 'text-[#475569] hover:text-[#0F1E2E]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured marquee cards with high-craft photography */}
        {featuredServices.length > 0 && (
          <div
            className={`mt-10 grid grid-cols-1 gap-6 ${
              featuredServices.length === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-1 max-w-3xl'
            }`}
          >
            {featuredServices.map((service) => (
              <FeaturedServiceCard
                key={service.id}
                service={service}
                onSelectService={onSelectService}
              />
            ))}
          </div>
        )}

        {/* Secondary editorial service cards */}
        {standardServices.length > 0 && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {standardServices.map((service, idx) => (
              <article
                key={service.id}
                className={`bg-white border border-[#E2E6EB] rounded-lg p-7 flex flex-col justify-between transition-colors duration-150 hover:border-[#B6C2CF] ${
                  activeFilter === 'all' && standardServices.length === 5 && idx === 0
                    ? 'lg:col-span-2'
                    : ''
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#64748B]">
                    <span className="tabular-nums">{service.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{service.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{service.scope}</span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold text-[#0F1E2E] tracking-tight">
                    {service.index}. {service.title}
                  </h3>

                  <p className="mt-2.5 text-[15px] leading-[1.6] text-[#475569]">
                    {service.summary}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#F1F5F9] pt-4 text-sm text-[#334155]">
                    {service.highlights.map((item) => (
                      <li key={item} className="leading-snug">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F1F5F9]">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center gap-1.5 min-h-[36px] text-sm font-medium text-[#0E5A7A] hover:text-[#0A4259] transition-colors cursor-pointer"
                  >
                    Inquire about this service
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function FeaturedServiceCard({
  service,
  onSelectService,
}: {
  service: ServiceItem;
  onSelectService: (serviceTitle: string) => void;
}) {
  return (
    <article className="bg-white border border-[#E2E6EB] rounded-lg overflow-hidden flex flex-col transition-colors duration-150 hover:border-[#B6C2CF]">
      <div className="aspect-[16/10] w-full overflow-hidden bg-[#E9EEF2]">
        <ResilientImage
          src={service.image!}
          alt={service.imageAlt || service.title}
          fallbackLabel={service.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-7 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-[#64748B]">
            <span className="tabular-nums">{service.index}</span>
            <span aria-hidden="true">·</span>
            <span>{service.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{service.scope}</span>
          </div>

          <h3 className="mt-3 font-display text-2xl font-semibold text-[#0F1E2E] tracking-tight">
            {service.index}. {service.title}
          </h3>

          <p className="mt-2.5 text-[15px] leading-[1.6] text-[#475569]">
            {service.summary}
          </p>

          <ul className="mt-5 space-y-2 border-t border-[#F1F5F9] pt-4 text-sm text-[#334155]">
            {service.highlights.map((item) => (
              <li key={item} className="leading-snug">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 pt-4 border-t border-[#F1F5F9]">
          <button
            type="button"
            onClick={() => onSelectService(service.title)}
            className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-medium text-[#0E5A7A] hover:text-[#0A4259] transition-colors cursor-pointer"
          >
            Request quote for {service.title.toLowerCase()}
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
