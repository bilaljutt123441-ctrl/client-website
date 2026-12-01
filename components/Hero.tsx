import {ArrowRight} from 'lucide-react';
import {motion} from 'motion/react';
import {BUSINESS_INFO} from '../data/businessData';
import {ArchitecturalImage} from './ArchitecturalImage';
import {CeilingEmblem} from './BrandMark';

export function Hero() {
  return (
    <section
      id="home"
      className="relative border-b border-[#DCD0C2] bg-[#F7F2EC] pb-14 pt-8 lg:pb-20 lg:pt-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Headline & CTAs */}
          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-between py-2 lg:col-span-6 lg:py-6"
          >
            <div>
              <div className="mb-6 flex items-center gap-3 text-xs font-medium tracking-[0.14em] text-[#756555] uppercase">
                <CeilingEmblem className="h-4 w-4 text-[#9A8978]" />
                <span>Ceiling &amp; Wall Design Specialists</span>
              </div>

              <h1
                className="font-serif font-normal leading-[1.08] tracking-[-0.015em] text-[#25211D]"
                style={{fontSize: 'clamp(2.5rem, 4.4vw, 4.1rem)'}}
              >
                Transform Your Space With Beautiful{' '}
                <span className="italic text-[#756555]">Ceiling &amp; Wall Designs</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-[1.7] text-[#4E463E] sm:text-[17px]">
                Discover elegant ceiling designs, beautiful 3D wallpapers, and refined interior
                finishes that bring character and style to your home.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#services"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-[3px] bg-[#25211D] px-7 py-3 text-xs font-medium tracking-[0.08em] text-[#FFFCF8] uppercase transition-colors duration-200 hover:bg-[#3A342E] whitespace-nowrap shrink-0"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-[3px] border border-[#C6B39F] bg-[#FFFCF8] px-7 py-3 text-xs font-medium tracking-[0.08em] text-[#25211D] uppercase transition-colors duration-200 hover:border-[#25211D] hover:bg-[#EDE5DC] whitespace-nowrap shrink-0"
                >
                  Contact Us
                </a>
              </div>
            </div>

            {/* Bottom Signature Line */}
            <div className="mt-10 border-t border-[#DCD0C2] pt-6 lg:mt-14">
              <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#756555]">
                <span className="font-medium tracking-[0.12em] text-[#25211D] uppercase">
                  {BUSINESS_INFO.tagline}
                </span>
                <span>{BUSINESS_INFO.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Architectural Living Room Showcase */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6"
          >
            <div className="h-full border border-[#DCD0C2] bg-[#EDE5DC] p-2 sm:p-3">
              <ArchitecturalImage
                src={BUSINESS_INFO.heroImage}
                alt="Luxury contemporary living room showcasing multi-layered POP false ceiling with warm recessed lighting, neutral wall moulding, and refined interior finishing"
                loading="eager"
                fallbackTitle="Sharjah Ceiling Centre & 3D Wallpaper"
                className="aspect-[4/3] w-full lg:aspect-auto lg:h-full"
                imgClassName="object-center"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
