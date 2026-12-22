import { useEffect, useState, type FormEvent, type RefObject } from 'react';
import { Phone, Mail, User, Clock, MapPin, CheckCircle2, Trash2 } from 'lucide-react';
import { CONTACT_DETAILS, SERVICES } from '../data/siteData';

export interface SavedInquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  propertyType: string;
  location: string;
  preferredDate: string;
  notes: string;
  submittedAt: string;
}

interface ContactSectionProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

const STORAGE_KEY = 'sai_enterprises_inquiries_v1';

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'Residential Sanitary Fit-Out',
  'Commercial Restroom Build',
  'Residential Society Retrofit',
  'General Inspection / Other',
];

const PROPERTY_TYPES = ['Apartment / Flat', 'Independent House / Villa', 'Office / Commercial', 'Retail / Clinic'];

function loadSavedInquiries(): SavedInquiry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function ContactSection({
  selectedService,
  onServiceChange,
  nameInputRef,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [propertyType, setPropertyType] = useState(PROPERTY_TYPES[0]);
  const [location, setLocation] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRecord, setSubmittedRecord] = useState<SavedInquiry | null>(null);
  const [savedInquiries, setSavedInquiries] = useState<SavedInquiry[]>([]);

  useEffect(() => {
    setSavedInquiries(loadSavedInquiries());
  }, []);

  const persistInquiries = (items: SavedInquiry[]) => {
    setSavedInquiries(items);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digitCount = phone.replace(/\D/g, '').length;
    if (digitCount < 8) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address or leave blank.';
    }
    if (!selectedService) {
      nextErrors.service = 'Please choose a service type.';
    }
    if (!location.trim()) {
      nextErrors.location = 'Please enter your area or site location.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedRecord(null);
      return;
    }

    setErrors({});
    const refNumber = `SE-${Math.floor(1000 + Math.random() * 9000)}`;
    const record: SavedInquiry = {
      id: refNumber,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      service: selectedService,
      propertyType,
      location: location.trim(),
      preferredDate,
      notes: notes.trim(),
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    const updated = [record, ...savedInquiries].slice(0, 6);
    persistInquiries(updated);
    setSubmittedRecord(record);

    setName('');
    setPhone('');
    setEmail('');
    setLocation('');
    setPreferredDate('');
    setNotes('');
  };

  const handleDeleteInquiry = (id: string) => {
    const updated = savedInquiries.filter((item) => item.id !== id);
    persistInquiries(updated);
    if (submittedRecord?.id === id) {
      setSubmittedRecord(null);
    }
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-white border-t border-[#E2E6EB]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: direct business contact info & saved requests */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm font-medium text-[#0E5A7A] mb-2">
                Schedule Site Visit
              </p>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.02em] text-[#0F1E2E] leading-[1.15]">
                Request an estimate from Sai Enterprises
              </h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-[#475569] max-w-[44ch]">
                Share your plumbing or sanitary requirement below to schedule an on-site inspection and receive a clear, itemized quote.
              </p>
            </div>

            <div className="divide-y divide-[#E2E6EB] border-t border-b border-[#E2E6EB]">
              <div className="flex items-start gap-4 py-4">
                <User className="w-5 h-5 text-[#0E5A7A] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-[#64748B]">Contact Person</p>
                  <p className="text-[15px] font-semibold text-[#0F1E2E]">
                    {CONTACT_DETAILS.owner}
                  </p>
                  <p className="mt-0.5 text-sm text-[#475569]">
                    All managed by {CONTACT_DETAILS.managedBy}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-4">
                <Phone className="w-5 h-5 text-[#0E5A7A] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-[#64748B]">Phone</p>
                  <div className="mt-0.5 flex flex-col gap-1">
                    {CONTACT_DETAILS.phones.map((phone) => (
                      <a
                        key={phone.href}
                        href={phone.href}
                        className="text-[15px] font-semibold text-[#0F1E2E] hover:text-[#0E5A7A] tabular-nums transition-colors w-fit"
                      >
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <a
                href={CONTACT_DETAILS.emailHref}
                className="flex items-start gap-4 py-4 group"
              >
                <Mail className="w-5 h-5 text-[#0E5A7A] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-[#64748B]">Email</p>
                  <p className="text-[15px] font-semibold text-[#0F1E2E] group-hover:text-[#0E5A7A] transition-colors">
                    {CONTACT_DETAILS.email}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4 py-4">
                <Clock className="w-5 h-5 text-[#0E5A7A] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-[#64748B]">Working Hours</p>
                  <p className="text-[15px] font-medium text-[#0F1E2E]">
                    {CONTACT_DETAILS.hours}
                  </p>
                  <p className="mt-0.5 text-sm text-[#64748B]">
                    {CONTACT_DETAILS.emergencyNote}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-4">
                <MapPin className="w-5 h-5 text-[#0E5A7A] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-[#64748B]">Address</p>
                  <p className="text-[15px] font-medium text-[#0F1E2E] leading-snug">
                    {CONTACT_DETAILS.address}
                  </p>
                  <p className="mt-0.5 text-sm text-[#64748B]">
                    Serving {CONTACT_DETAILS.serviceArea}
                  </p>
                </div>
              </div>
            </div>

            {savedInquiries.length > 0 && (
              <div className="pt-2">
                <h3 className="font-display text-sm font-semibold text-[#0F1E2E] mb-3">
                  Your saved requests ({savedInquiries.length})
                </h3>
                <ul className="divide-y divide-[#E2E6EB] border border-[#E2E6EB] rounded-lg bg-[#F7F8FA]">
                  {savedInquiries.map((item) => (
                    <li
                      key={item.id}
                      className="px-4 py-3 flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#0F1E2E] truncate">
                          {item.service}
                        </p>
                        <p className="text-xs text-[#475569] mt-0.5 tabular-nums">
                          {item.id} · {item.location} · {item.submittedAt}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteInquiry(item.id)}
                        aria-label={`Remove saved request ${item.id}`}
                        className="p-2 text-[#64748B] hover:text-red-700 transition-colors rounded cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right column: validated quote form */}
          <div className="lg:col-span-7">
            <div className="bg-[#F7F8FA] border border-[#E2E6EB] rounded-lg p-6 sm:p-8">
              {submittedRecord && (
                <div
                  role="status"
                  className="mb-6 bg-[#EEF5F8] border border-[#B8D6E3] rounded-md p-4 flex items-start gap-3"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-[#0E5A7A] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="text-sm text-[#0F1E2E]">
                    <p className="font-semibold">
                      Quote request saved — Reference {submittedRecord.id}
                    </p>
                    <p className="mt-1 text-[#334155] leading-relaxed">
                      Thank you, {submittedRecord.name}. Your request for{' '}
                      <span className="font-medium">{submittedRecord.service}</span> at{' '}
                      {submittedRecord.location} is saved on this device. For immediate scheduling, call{' '}
                      <a
                        href={CONTACT_DETAILS.phones[0].href}
                        className="font-medium text-[#0E5A7A] underline underline-offset-2 tabular-nums"
                      >
                        {CONTACT_DETAILS.phones[0].display}
                      </a>{' '}
                      or{' '}
                      <a
                        href={CONTACT_DETAILS.phones[1].href}
                        className="font-medium text-[#0E5A7A] underline underline-offset-2 tabular-nums"
                      >
                        {CONTACT_DETAILS.phones[1].display}
                      </a>
                      .
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-sm font-medium text-[#0F1E2E] mb-1.5"
                    >
                      Full Name <span className="text-red-700">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="quote-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Rajesh Sharma"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 bg-white border border-[#CBD5E1] rounded-md text-[15px] text-[#0F1E2E] placeholder:text-[#94A3B8] focus:border-[#0E5A7A]"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-sm font-medium text-[#0F1E2E] mb-1.5"
                    >
                      Phone Number <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="quote-phone"
                      name="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98200 12345"
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 bg-white border border-[#CBD5E1] rounded-md text-[15px] text-[#0F1E2E] placeholder:text-[#94A3B8] tabular-nums focus:border-[#0E5A7A]"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-service"
                      className="block text-sm font-medium text-[#0F1E2E] mb-1.5"
                    >
                      Service Needed <span className="text-red-700">*</span>
                    </label>
                    <select
                      id="quote-service"
                      name="service"
                      value={selectedService}
                      onChange={(e) => onServiceChange(e.target.value)}
                      aria-invalid={Boolean(errors.service)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 bg-white border border-[#CBD5E1] rounded-md text-[15px] text-[#0F1E2E] focus:border-[#0E5A7A]"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.service}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-property"
                      className="block text-sm font-medium text-[#0F1E2E] mb-1.5"
                    >
                      Property Type
                    </label>
                    <select
                      id="quote-property"
                      name="propertyType"
                      value={propertyType}
                      onChange={(e) => setPropertyType(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 bg-white border border-[#CBD5E1] rounded-md text-[15px] text-[#0F1E2E] focus:border-[#0E5A7A]"
                    >
                      {PROPERTY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-location"
                      className="block text-sm font-medium text-[#0F1E2E] mb-1.5"
                    >
                      Area / Site Location <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="quote-location"
                      name="location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Neighborhood or building name"
                      aria-invalid={Boolean(errors.location)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 bg-white border border-[#CBD5E1] rounded-md text-[15px] text-[#0F1E2E] placeholder:text-[#94A3B8] focus:border-[#0E5A7A]"
                    />
                    {errors.location && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.location}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-date"
                      className="block text-sm font-medium text-[#0F1E2E] mb-1.5"
                    >
                      Preferred Visit Date
                    </label>
                    <input
                      id="quote-date"
                      name="preferredDate"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 bg-white border border-[#CBD5E1] rounded-md text-[15px] text-[#0F1E2E] tabular-nums focus:border-[#0E5A7A]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-email"
                    className="block text-sm font-medium text-[#0F1E2E] mb-1.5"
                  >
                    Email Address <span className="text-[#64748B] font-normal">(optional)</span>
                  </label>
                  <input
                    id="quote-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 bg-white border border-[#CBD5E1] rounded-md text-[15px] text-[#0F1E2E] placeholder:text-[#94A3B8] focus:border-[#0E5A7A]"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="quote-notes"
                    className="block text-sm font-medium text-[#0F1E2E] mb-1.5"
                  >
                    Work Details <span className="text-[#64748B] font-normal">(optional)</span>
                  </label>
                  <textarea
                    id="quote-notes"
                    name="notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Number of bathrooms, leak description, or renovation timeline..."
                    className="w-full px-3.5 py-2.5 bg-white border border-[#CBD5E1] rounded-md text-[15px] text-[#0F1E2E] placeholder:text-[#94A3B8] focus:border-[#0E5A7A] resize-y"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center min-h-[44px] px-7 py-3 text-[15px] font-medium text-white bg-[#0E5A7A] hover:bg-[#0A4259] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Submit Estimate Request
                  </button>
                  <p className="text-xs text-[#64748B]">
                    No payment required to request an inspection.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
