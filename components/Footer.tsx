import {Clock, MapPin, Phone} from 'lucide-react';
import {BUSINESS_INFO, SERVICES} from '../data/businessData';
import {CeilingEmblem} from './BrandMark';

interface FooterProps {
  onSelectService: (serviceTitle: string) => void;
}

const QUICK_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'About', href: '#about'},
  {label: 'Services', href: '#services'},
  {label: 'Our Work', href: '#our-work'},
  {label: 'Contact', href: '#contact'},
];

export function Footer({onSelectService}: FooterProps) {
  return (
    <footer className="bg-[#F7F2EC] text-[#25211D]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Business Identity */}
          <div className="lg:col-span-4 lg:pr-6">
            <div className="flex items-start gap-3">
              <CeilingEmblem className="mt-1 h-7 w-7 shrink-0 text-[#9A8978]" />
              <div>
                <p className="font-serif text-xl font-medium leading-tight tracking-tight text-[#25211D]">
                  {BUSINESS_INFO.name}
                </p>
                <p className="mt-1 text-xs font-medium tracking-[0.12em] text-[#756555] uppercase">
                  {BUSINESS_INFO.tagline}
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-sm text-sm leading-[1.7] text-[#4E463E]">
              Beautiful ceiling designs, decorative wallpapers, and modern interior finishing for
              residential spaces.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold tracking-[0.12em] text-[#25211D] uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-block py-0.5 text-sm text-[#4E463E] transition-colors hover:text-[#25211D]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: All Nine Services */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.12em] text-[#25211D] uppercase">
              Our Services
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectService(service.title);
                    }}
                    className="inline-block py-0.5 text-sm text-[#4E463E] transition-colors hover:text-[#25211D]"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.12em] text-[#25211D] uppercase">
              Contact
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-[#4E463E]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9A8978]" aria-hidden="true" />
                <span>{BUSINESS_INFO.location}</span>
              </li>
              <li>
                <a
                  href={`tel:${BUSINESS_INFO.phone1Tel}`}
                  className="inline-flex items-center gap-2.5 tabular-nums transition-colors hover:text-[#25211D]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#9A8978]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phone1Display}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${BUSINESS_INFO.phone2Tel}`}
                  className="inline-flex items-center gap-2.5 tabular-nums transition-colors hover:text-[#25211D]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#9A8978]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phone2Display}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 pt-1">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#9A8978]" aria-hidden="true" />
                <div className="space-y-1 text-xs leading-relaxed">
                  {BUSINESS_INFO.timings.map((item) => (
                    <p key={item.days}>
                      <span className="font-medium text-[#25211D]">{item.days}:</span>{' '}
                      <span className="tabular-nums">{item.hours}</span>
                    </p>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Tagline Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-[#DCD0C2] pt-7 text-xs text-[#756555] sm:flex-row sm:items-center">
          <p>&copy; 2026 {BUSINESS_INFO.name}. All Rights Reserved.</p>
          <p className="font-medium tracking-[0.1em] text-[#4E463E] uppercase">
            {BUSINESS_INFO.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
