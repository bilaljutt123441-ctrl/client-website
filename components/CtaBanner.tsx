import {MessageCircle, Phone} from 'lucide-react';
import {BUSINESS_INFO} from '../data/businessData';
import {ArchitecturalImage} from './ArchitecturalImage';

export function CtaBanner() {
  return (
    <section
      aria-label="Direct Consultation Call to Action"
      className="border-b border-[#DCD0C2] bg-[#F7F2EC] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-stretch border border-[#C6B39F] bg-[#EDE5DC] lg:grid-cols-12">
          {/* Left Copy Column */}
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-7 lg:p-14">
            <p className="text-xs font-medium tracking-[0.14em] text-[#756555] uppercase">
              {BUSINESS_INFO.tagline}
            </p>
            <h2
              className="mt-3 font-serif font-normal leading-[1.12] text-[#25211D]"
              style={{fontSize: 'clamp(2rem, 3.2vw, 3rem)'}}
            >
              Let&apos;s Make Your Space Beautiful
            </h2>
            <p className="mt-4 max-w-xl text-base leading-[1.7] text-[#4E463E]">
              Planning a new ceiling, a stylish wallpaper installation, or a complete interior
              refresh? Let&apos;s discuss your ideas and create a design that suits your space.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={`tel:${BUSINESS_INFO.phone1Tel}`}
                className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-[3px] bg-[#25211D] px-7 py-3 text-xs font-medium tracking-[0.08em] text-[#FFFCF8] uppercase transition-colors hover:bg-[#3A342E] whitespace-nowrap shrink-0"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <a
                href={`https://wa.me/${BUSINESS_INFO.phone1WhatsApp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-[3px] border border-[#25211D] bg-[#FFFCF8] px-7 py-3 text-xs font-medium tracking-[0.08em] text-[#25211D] uppercase transition-colors hover:bg-[#F7F2EC] whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

          {/* Right Image Column */}
          <div className="border-t border-[#C6B39F] lg:col-span-5 lg:border-l lg:border-t-0">
            <ArchitecturalImage
              src={BUSINESS_INFO.ctaImage}
              alt="Contemporary feature wall with warm linear LED illumination and ceiling spotlights"
              fallbackTitle="Let's Make Your Space Beautiful"
              className="aspect-[4/3] w-full lg:aspect-auto lg:h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
