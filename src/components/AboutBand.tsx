import { CONTACT_DETAILS, SAI_BABA_PORTRAIT } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

export function AboutBand() {
  return (
    <section
      aria-label="About Sai Enterprises"
      className="bg-[#FAF9F6] border-b border-[#E2E6EB]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 lg:py-16">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8 lg:gap-12 max-w-4xl mx-auto">
          {/* Dignified framed portrait of Shirdi Sai Baba */}
          <figure className="shrink-0">
            <div className="w-40 sm:w-44 p-1.5 bg-white border border-[#DCD4C6] rounded-md shadow-xs">
              <div className="aspect-[3/4] w-full overflow-hidden rounded-[3px] bg-[#EFEBE3]">
                <ResilientImage
                  src={SAI_BABA_PORTRAIT.src}
                  alt={SAI_BABA_PORTRAIT.alt}
                  fallbackLabel="Shirdi Sai Baba"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
            <figcaption className="mt-2.5 text-center text-xs font-medium text-[#6B5F4E]">
              Om Sai Ram
            </figcaption>
          </figure>

          {/* Grounded introduction to the proprietor and values */}
          <div className="text-center sm:text-left sm:pt-3">
            <p className="text-xs font-medium text-[#0E5A7A] mb-2">
              Led by {CONTACT_DETAILS.owner} · Managed by {CONTACT_DETAILS.managedBy}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1E2E] leading-[1.2]">
              Built on honest work, lasting fittings, and trust
            </h2>
            <p className="mt-3.5 text-[15px] leading-[1.68] text-[#475569] max-w-[54ch]">
              With the blessings of Shirdi Sai Baba, Sai Enterprises serves homes, apartments, offices, and commercial properties with clean concealed piping, reliable sanitary installations, and transparent estimates from our base in Krishnayanapalya, Bangalore.
            </p>
            <p className="mt-4 text-sm text-[#334155]">
              <span>Bangalore</span>
              <span aria-hidden="true" className="mx-2 text-[#94A3B8]">·</span>
              <span>Bhubaneswar</span>
              <span aria-hidden="true" className="mx-2 text-[#94A3B8]">·</span>
              <span>Delhi</span>
              <span aria-hidden="true" className="mx-2 text-[#94A3B8]">·</span>
              <span>Hyderabad</span>
              <span aria-hidden="true" className="mx-2 text-[#94A3B8]">·</span>
              <span>Pune</span>
              <span aria-hidden="true" className="mx-2 text-[#94A3B8]">·</span>
              <span>Andhra Pradesh</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
