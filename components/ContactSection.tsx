import {useEffect, useState, type FormEvent} from 'react';
import {CheckCircle2, Clock, ExternalLink, MapPin, MessageCircle, Phone, User} from 'lucide-react';
import {BUSINESS_INFO, SERVICES} from '../data/businessData';

interface ContactSectionProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  service?: string;
  message?: string;
}

export function ContactSection({selectedService, onServiceChange}: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(selectedService || SERVICES[0].title);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<{
    fullName: string;
    phone: string;
    service: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
      setPreparedWhatsAppUrl(null);
    }
  }, [selectedService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = fullName.trim();
    const cleanedPhone = phone.replace(/[\s\-()]/g, '');

    if (trimmedName.length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    if (!/^\+?\d{10,15}$/.test(cleanedPhone)) {
      nextErrors.phone = 'Please enter a valid phone number (e.g., 0302-9791735).';
    }

    if (!service.trim()) {
      nextErrors.service = 'Please select the service you are interested in.';
    }

    if (message.trim().length < 10) {
      nextErrors.message = 'Please share brief details about your space or requirement (at least 10 characters).';
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const summary = {
      fullName: fullName.trim(),
      phone: phone.trim(),
      service,
      message: message.trim(),
    };

    const encodedText = encodeURIComponent(
      `Hello Sharjah Ceiling Centre and 3D Wallpaper,\n\n` +
        `Name: ${summary.fullName}\n` +
        `Phone: ${summary.phone}\n` +
        `Service Required: ${summary.service}\n` +
        `Project Details: ${summary.message}`
    );

    const whatsappUrl = `https://wa.me/${BUSINESS_INFO.phone1WhatsApp}?text=${encodedText}`;
    setSubmittedSummary(summary);
    setPreparedWhatsAppUrl(whatsappUrl);
  };

  const handleReset = () => {
    setFullName('');
    setPhone('');
    setMessage('');
    setErrors({});
    setPreparedWhatsAppUrl(null);
    setSubmittedSummary(null);
  };

  return (
    <section id="contact" className="border-b border-[#DCD0C2] bg-[#F7F2EC] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.14em] text-[#756555] uppercase">
            Get in Touch
          </p>
          <h2
            className="mt-3 font-serif font-normal leading-[1.12] text-[#25211D]"
            style={{fontSize: 'clamp(2rem, 3.4vw, 3.1rem)'}}
          >
            Let&apos;s Discuss Your Interior Project
          </h2>
          <p className="mt-4 text-base leading-[1.7] text-[#4E463E]">
            Share your ceiling, wallpaper, moulding, paint, or lighting requirements with us, or
            call directly to discuss your space in Samundri and nearby areas.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Direct Business Contact Details */}
          <div className="flex flex-col justify-between border border-[#DCD0C2] bg-[#EDE5DC] p-7 sm:p-9 lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-[0.12em] text-[#756555] uppercase">
                Contact Information
              </p>
              <h3 className="mt-2 font-serif text-3xl font-normal text-[#25211D]">
                {BUSINESS_INFO.name}
              </h3>
              <p className="mt-2 text-sm font-medium text-[#756555]">{BUSINESS_INFO.tagline}</p>

              <dl className="mt-8 space-y-6 border-t border-[#C6B39F]/70 pt-7">
                <div className="flex items-start gap-3.5">
                  <User className="mt-0.5 h-5 w-5 shrink-0 text-[#756555]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium tracking-[0.08em] text-[#756555] uppercase">
                      Owner
                    </dt>
                    <dd className="mt-1 text-base font-medium text-[#25211D]">
                      {BUSINESS_INFO.owner} — {BUSINESS_INFO.ownerRole}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#756555]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium tracking-[0.08em] text-[#756555] uppercase">
                      Address
                    </dt>
                    <dd className="mt-1 text-base text-[#25211D]">{BUSINESS_INFO.location}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#756555]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium tracking-[0.08em] text-[#756555] uppercase">
                      Phone Numbers
                    </dt>
                    <dd className="mt-1.5 flex flex-col gap-2">
                      <a
                        href={`tel:${BUSINESS_INFO.phone1Tel}`}
                        className="inline-flex min-h-[36px] items-center text-base font-medium tabular-nums text-[#25211D] underline decoration-[#C6B39F] underline-offset-4 transition-colors hover:text-[#756555] hover:decoration-[#25211D]"
                      >
                        {BUSINESS_INFO.phone1Display}
                      </a>
                      <a
                        href={`tel:${BUSINESS_INFO.phone2Tel}`}
                        className="inline-flex min-h-[36px] items-center text-base font-medium tabular-nums text-[#25211D] underline decoration-[#C6B39F] underline-offset-4 transition-colors hover:text-[#756555] hover:decoration-[#25211D]"
                      >
                        {BUSINESS_INFO.phone2Display}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#756555]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium tracking-[0.08em] text-[#756555] uppercase">
                      Business Timings
                    </dt>
                    <dd className="mt-1.5 space-y-1.5 text-sm text-[#25211D]">
                      {BUSINESS_INFO.timings.map((item) => (
                        <div key={item.days}>
                          <span className="font-medium">{item.days}:</span>{' '}
                          <span className="tabular-nums text-[#4E463E]">{item.hours}</span>
                        </div>
                      ))}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-10 border-t border-[#C6B39F]/70 pt-6">
              <a
                href={`https://wa.me/${BUSINESS_INFO.phone1WhatsApp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-[3px] border border-[#25211D] bg-[#FFFCF8] px-6 py-3 text-xs font-medium tracking-[0.08em] text-[#25211D] uppercase transition-colors hover:bg-[#F7F2EC]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp ({BUSINESS_INFO.phone1Display})</span>
              </a>
            </div>
          </div>

          {/* Right Column: Validated WhatsApp Enquiry Form */}
          <div className="border border-[#DCD0C2] bg-[#FFFCF8] p-7 sm:p-9 lg:col-span-7">
            <h3 className="font-serif text-2xl font-medium text-[#25211D]">
              Project Enquiry Form
            </h3>
            <p className="mt-1.5 text-sm text-[#5C534A]">
              Fill in your details below to prepare a ready-to-send WhatsApp enquiry for{' '}
              {BUSINESS_INFO.phone1Display}.
            </p>

            {preparedWhatsAppUrl && submittedSummary ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 border border-[#C6B39F] bg-[#F7F2EC] p-6"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#25211D]"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="font-serif text-2xl font-medium text-[#25211D]">
                      Your Enquiry Message Is Ready
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4E463E]">
                      Review your prepared enquiry details below and click the button to open
                      WhatsApp and send your message directly to {BUSINESS_INFO.shortName}.
                    </p>
                  </div>
                </div>

                <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-[#DCD0C2] pt-4 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-[#756555] uppercase">Full Name</dt>
                    <dd className="mt-0.5 font-medium text-[#25211D]">
                      {submittedSummary.fullName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#756555] uppercase">Phone Number</dt>
                    <dd className="mt-0.5 font-medium tabular-nums text-[#25211D]">
                      {submittedSummary.phone}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-[#756555] uppercase">Service Required</dt>
                    <dd className="mt-0.5 font-medium text-[#25211D]">
                      {submittedSummary.service}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-[#756555] uppercase">Message</dt>
                    <dd className="mt-0.5 text-[#4E463E]">{submittedSummary.message}</dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={preparedWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[3px] bg-[#25211D] px-6 py-3 text-xs font-medium tracking-[0.08em] text-[#FFFCF8] uppercase transition-colors hover:bg-[#3A342E]"
                  >
                    <span>Open WhatsApp to Send</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-[3px] border border-[#C6B39F] bg-[#FFFCF8] px-5 py-3 text-xs font-medium tracking-[0.08em] text-[#25211D] uppercase transition-colors hover:bg-[#EDE5DC]"
                  >
                    Edit Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-full-name"
                      className="block text-xs font-medium tracking-[0.08em] text-[#25211D] uppercase"
                    >
                      Full Name <span className="text-[#756555]">*</span>
                    </label>
                    <input
                      id="enquiry-full-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((prev) => ({...prev, fullName: undefined}));
                      }}
                      placeholder="Enter your full name"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'error-full-name' : undefined}
                      className={`mt-2 block min-h-[46px] w-full rounded-[3px] border bg-[#F7F2EC]/60 px-4 py-2.5 text-sm text-[#25211D] placeholder:text-[#9A8978] transition-colors focus:bg-[#FFFCF8] focus:outline-none ${
                        errors.fullName
                          ? 'border-[#8B3A3A]'
                          : 'border-[#DCD0C2] focus:border-[#25211D]'
                      }`}
                    />
                    {errors.fullName && (
                      <p id="error-full-name" className="mt-1.5 text-xs text-[#8B3A3A]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-xs font-medium tracking-[0.08em] text-[#25211D] uppercase"
                    >
                      Phone Number <span className="text-[#756555]">*</span>
                    </label>
                    <input
                      id="enquiry-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({...prev, phone: undefined}));
                      }}
                      placeholder="03XX-XXXXXXX"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      className={`mt-2 block min-h-[46px] w-full rounded-[3px] border bg-[#F7F2EC]/60 px-4 py-2.5 text-sm text-[#25211D] placeholder:text-[#9A8978] transition-colors focus:bg-[#FFFCF8] focus:outline-none ${
                        errors.phone
                          ? 'border-[#8B3A3A]'
                          : 'border-[#DCD0C2] focus:border-[#25211D]'
                      }`}
                    />
                    {errors.phone && (
                      <p id="error-phone" className="mt-1.5 text-xs text-[#8B3A3A]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-service"
                    className="block text-xs font-medium tracking-[0.08em] text-[#25211D] uppercase"
                  >
                    Service Required <span className="text-[#756555]">*</span>
                  </label>
                  <select
                    id="enquiry-service"
                    name="service"
                    required
                    value={service}
                    onChange={(e) => {
                      const val = e.target.value;
                      setService(val);
                      onServiceChange(val);
                      if (errors.service) setErrors((prev) => ({...prev, service: undefined}));
                    }}
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={errors.service ? 'error-service' : undefined}
                    className={`mt-2 block min-h-[46px] w-full rounded-[3px] border bg-[#F7F2EC]/60 px-4 py-2.5 text-sm text-[#25211D] transition-colors focus:bg-[#FFFCF8] focus:outline-none ${
                      errors.service
                        ? 'border-[#8B3A3A]'
                        : 'border-[#DCD0C2] focus:border-[#25211D]'
                    }`}
                  >
                    {SERVICES.map((item) => (
                      <option key={item.id} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p id="error-service" className="mt-1.5 text-xs text-[#8B3A3A]">
                      {errors.service}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-xs font-medium tracking-[0.08em] text-[#25211D] uppercase"
                  >
                    Message <span className="text-[#756555]">*</span>
                  </label>
                  <textarea
                    id="enquiry-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({...prev, message: undefined}));
                    }}
                    placeholder="Tell us about your room, ceiling or wall dimensions, and preferred style..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    className={`mt-2 block w-full rounded-[3px] border bg-[#F7F2EC]/60 px-4 py-3 text-sm text-[#25211D] placeholder:text-[#9A8978] transition-colors focus:bg-[#FFFCF8] focus:outline-none ${
                      errors.message
                        ? 'border-[#8B3A3A]'
                        : 'border-[#DCD0C2] focus:border-[#25211D]'
                    }`}
                  />
                  {errors.message && (
                    <p id="error-message" className="mt-1.5 text-xs text-[#8B3A3A]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[3px] bg-[#25211D] px-8 py-3.5 text-xs font-medium tracking-[0.1em] text-[#FFFCF8] uppercase transition-colors duration-200 hover:bg-[#3A342E] sm:w-auto"
                  >
                    Send Your Enquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
