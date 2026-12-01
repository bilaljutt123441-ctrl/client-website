import {ArrowUpRight} from 'lucide-react';
import {motion} from 'motion/react';
import {INSPIRATION_ITEMS} from '../data/businessData';
import {ArchitecturalImage} from './ArchitecturalImage';

interface InspirationSectionProps {
  onSelectInspiration: (serviceTitle: string) => void;
}

export function InspirationSection({onSelectInspiration}: InspirationSectionProps) {
  return (
    <section
      id="inspiration"
      className="border-b border-[#DCD0C2] bg-[#EDE5DC] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.14em] text-[#756555] uppercase">
            Editorial Guide
          </p>
          <h2
            className="mt-3 font-serif font-normal leading-[1.12] text-[#25211D]"
            style={{fontSize: 'clamp(2rem, 3.4vw, 3.1rem)'}}
          >
            Design Ideas &amp; Inspiration
          </h2>
          <p className="mt-4 text-base leading-[1.7] text-[#4E463E]">
            Explore architectural ceiling proportions, dimensional wall textures, and warm lighting
            pairings tailored for modern residential spaces.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INSPIRATION_ITEMS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.15}}
              transition={{duration: 0.4, delay: Math.min(idx * 0.06, 0.2), ease: [0.16, 1, 0.3, 1]}}
              className="group flex flex-col justify-between border border-[#C6B39F]/80 bg-[#F7F2EC] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1"
            >
              <div>
                <div className="overflow-hidden border-b border-[#DCD0C2]">
                  <motion.div
                    animate={{scale: [1, 1.03, 1]}}
                    transition={{
                      duration: 15 + idx * 1.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="will-change-transform"
                  >
                    <ArchitecturalImage
                      src={item.image}
                      alt={item.imageAlt}
                      fallbackTitle={item.title}
                      className="aspect-[4/3] w-full"
                      imgClassName={`${item.imagePositionClass || 'object-center'} group-hover:scale-[1.06]`}
                    />
                  </motion.div>
                </div>
                <div className="p-5 sm:p-6">
                  <p className="text-xs text-[#756555]">{item.kicker}</p>
                  <h3 className="mt-2 font-serif text-xl font-medium leading-snug text-[#25211D]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4E463E]">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#DCD0C2]/70 px-5 py-3.5 sm:px-6">
                <button
                  type="button"
                  onClick={() => onSelectInspiration(item.relatedService)}
                  className="inline-flex min-h-[38px] w-full items-center justify-between text-xs font-medium tracking-[0.06em] text-[#25211D] uppercase transition-colors hover:text-[#756555]"
                >
                  <span>Request This Style</span>
                  <ArrowUpRight className="h-4 w-4 text-[#756555] group-hover:text-[#25211D]" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
