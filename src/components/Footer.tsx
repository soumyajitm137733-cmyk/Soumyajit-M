import { CONTACT_DETAILS } from '../data/siteData';

export function Footer() {
  return (
    <footer className="bg-[#0F1E2E] text-white border-t border-[#1E2F42]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/15">
          <div className="md:col-span-5">
            <p className="font-display text-xl font-bold tracking-tight text-white">
              Sai Enterprises
            </p>
            <p className="mt-2.5 text-sm text-[#CBD5E1] leading-relaxed max-w-[38ch]">
              Residential and commercial plumbing, concealed water lines, SWR drainage, and sanitaryware installation services.
            </p>
            <p className="mt-3 text-xs text-[#94A3B8] leading-relaxed max-w-[40ch]">
              Serving Bangalore · Bhubaneswar · Delhi · Hyderabad · Pune · Andhra Pradesh
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-medium text-[#94A3B8] mb-3">Navigation</p>
            <ul className="space-y-2 text-sm text-[#E2E8F0]">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-white transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-white transition-colors">
                  Process
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-medium text-[#94A3B8] mb-3">Direct Contact</p>
            <ul className="space-y-2 text-sm text-[#E2E8F0]">
              <li className="font-medium text-white">{CONTACT_DETAILS.owner}</li>
              <li className="text-xs text-[#CBD5E1]">
                All managed by {CONTACT_DETAILS.managedBy}
              </li>
              {CONTACT_DETAILS.phones.map((phone) => (
                <li key={phone.href}>
                  <a
                    href={phone.href}
                    className="hover:text-white tabular-nums transition-colors"
                  >
                    {phone.display}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={CONTACT_DETAILS.emailHref}
                  className="hover:text-white transition-colors"
                >
                  {CONTACT_DETAILS.email}
                </a>
              </li>
              <li className="text-[#CBD5E1] pt-1 leading-relaxed">
                {CONTACT_DETAILS.address}
              </li>
              <li className="text-[#94A3B8]">{CONTACT_DETAILS.hours}</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#94A3B8]">
          <p>© {new Date().getFullYear()} Sai Enterprises. All rights reserved.</p>
          <p>All managed by {CONTACT_DETAILS.managedBy}</p>
        </div>
      </div>
    </footer>
  );
}
