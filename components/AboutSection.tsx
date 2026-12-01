import {MapPin} from 'lucide-react';
import {motion} from 'motion/react';
import {BUSINESS_INFO} from '../data/businessData';
import {ArchitecturalImage} from './ArchitecturalImage';

export function AboutSection() {
  return (
    <section id="about" className="border-b border-[#DCD0C2] bg-[#EDE5DC] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial Interior Image */}
          <motion.div
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6"
          >
            <div className="h-full border border-[#C6B39F]/70 bg-[#F7F2EC] p-2.5 sm:p-3.5">
              <ArchitecturalImage
                src={BUSINESS_INFO.aboutImage}
                alt="Mehran Maqbool, CEO of Sharjah Ceiling Centre and 3D Wallpaper, seated at his office desk"
                fallbackTitle="Mehran Maqbool — CEO"
                fit="contain"
                className="aspect-[4/5] w-full bg-[#F7F2EC] lg:aspect-auto lg:h-full"
              />
            </div>
          </motion.div>

          {/* Right Column: Business Story & Leadership */}
          <motion.div
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-between py-2 lg:col-span-6 lg:py-4"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#756555] uppercase">
                Design That Feels Like Home
              </p>

              <h2
                className="mt-3 font-serif font-normal leading-[1.12] text-[#25211D]"
                style={{fontSize: 'clamp(2rem, 3.4vw, 3.1rem)'}}
              >
                A Better Look for Every Space
              </h2>

              <p className="mt-6 text-base leading-[1.75] text-[#4E463E] sm:text-[17px]">
                At Sharjah Ceiling Centre and 3D Wallpaper, we focus on bringing beauty, style, and
                thoughtful finishing to interior spaces. From modern ceiling designs and decorative
                wallpapers to wall moulding, paint work, and lighting details, our services help
                create interiors that feel complete.
              </p>

              {/* Highlighted Statement */}
              <div className="mt-8 border border-[#C6B39F] bg-[#F7F2EC] px-6 py-4">
                <p className="font-serif text-xl italic text-[#25211D]">
                  &ldquo;{BUSINESS_INFO.tagline}&rdquo;
                </p>
              </div>
            </div>

            {/* Leadership & Location */}
            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#C6B39F]/70 pt-7 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium tracking-[0.12em] text-[#756555] uppercase">
                  Leadership
                </p>
                <p className="mt-1.5 font-serif text-2xl font-medium text-[#25211D]">
                  {BUSINESS_INFO.owner}
                </p>
                <p className="mt-0.5 text-sm text-[#5C534A]">{BUSINESS_INFO.ownerRole}</p>
              </div>

              <div>
                <p className="text-xs font-medium tracking-[0.12em] text-[#756555] uppercase">
                  Location
                </p>
                <div className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-[#25211D]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#756555]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.location}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
