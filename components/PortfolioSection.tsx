import {useEffect, useState} from 'react';
import {ArrowRight, Maximize2, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {PROJECT_CONCEPTS, type ProjectConcept} from '../data/businessData';
import {ArchitecturalImage} from './ArchitecturalImage';

interface PortfolioSectionProps {
  onDiscussProject: (serviceTitle?: string) => void;
}

export function PortfolioSection({onDiscussProject}: PortfolioSectionProps) {
  const [selectedConcept, setSelectedConcept] = useState<ProjectConcept | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedConcept) {
        setSelectedConcept(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedConcept]);

  return (
    <section id="our-work" className="border-b border-[#DCD0C2] bg-[#F7F2EC] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#756555] uppercase">
              Our Work
            </p>
            <h2
              className="mt-3 font-serif font-normal leading-[1.12] text-[#25211D]"
              style={{fontSize: 'clamp(2rem, 3.4vw, 3.1rem)'}}
            >
              Inspired Interiors. Beautiful Finishes.
            </h2>
          </div>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onDiscussProject();
            }}
            className="inline-flex min-h-[44px] items-center justify-center gap-2.5 self-start rounded-[3px] bg-[#25211D] px-6 py-3 text-xs font-medium tracking-[0.08em] text-[#FFFCF8] uppercase transition-colors hover:bg-[#3A342E] whitespace-nowrap shrink-0 md:self-end"
          >
            <span>Discuss Your Project</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* 6 Concept Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {PROJECT_CONCEPTS.map((concept, idx) => (
            <motion.article
              key={concept.id}
              initial={{opacity: 0, y: 18, scale: 0.985}}
              whileInView={{opacity: 1, y: 0, scale: 1}}
              viewport={{once: true, amount: 0.15}}
              transition={{duration: 0.45, delay: Math.min(idx * 0.06, 0.25), ease: [0.16, 1, 0.3, 1]}}
              className="group flex flex-col border border-[#DCD0C2] bg-[#FFFCF8] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#C6B39F]"
            >
              <button
                type="button"
                onClick={() => setSelectedConcept(concept)}
                aria-label={`Inspect ${concept.title} concept`}
                className="relative block w-full overflow-hidden border-b border-[#DCD0C2] text-left"
              >
                <motion.div
                  animate={{
                    scale: [1, 1.035, 1],
                    x: idx % 2 === 0 ? [0, 4, 0] : [0, -4, 0],
                  }}
                  transition={{
                    duration: 14 + idx * 1.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="will-change-transform"
                >
                  <ArchitecturalImage
                    src={concept.image}
                    alt={concept.imageAlt}
                    fallbackTitle={concept.title}
                    className="aspect-[4/3] w-full"
                    imgClassName={`${concept.imagePositionClass || 'object-center'} group-hover:scale-[1.06]`}
                  />
                </motion.div>
                <span className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-[3px] border border-[#DCD0C2] bg-[#FFFCF8]/90 text-[#25211D] opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:scale-105 group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs text-[#756555]">{concept.category}</p>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-[#25211D]">
                    {concept.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4E463E]">{concept.summary}</p>
                </div>

                <div className="mt-5 border-t border-[#EDE5DC] pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedConcept(concept)}
                    className="inline-flex min-h-[36px] items-center gap-2 text-xs font-medium tracking-[0.08em] text-[#25211D] uppercase transition-colors hover:text-[#756555]"
                  >
                    <span>View Design Concept</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Architectural Lightbox Modal */}
      <AnimatePresence>
        {selectedConcept && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.2}}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#25211D]/80 p-4 backdrop-blur-sm sm:p-6"
            onClick={() => setSelectedConcept(null)}
          >
            <motion.div
              initial={{opacity: 0, scale: 0.98, y: 8}}
              animate={{opacity: 1, scale: 1, y: 0}}
              exit={{opacity: 0, scale: 0.98, y: 8}}
              transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
              className="relative w-full max-w-4xl border border-[#C6B39F] bg-[#F7F2EC] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Close design concept preview"
                onClick={() => setSelectedConcept(null)}
                className="absolute right-3 top-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-[#DCD0C2] bg-[#FFFCF8] text-[#25211D] transition-colors hover:bg-[#EDE5DC]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="border-b border-[#DCD0C2] lg:col-span-7 lg:border-b-0 lg:border-r">
                  <ArchitecturalImage
                    src={selectedConcept.image}
                    alt={selectedConcept.imageAlt}
                    fallbackTitle={selectedConcept.title}
                    className="aspect-[4/3] w-full lg:h-full"
                  />
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                  <div>
                    <p className="text-xs font-medium tracking-[0.12em] text-[#756555] uppercase">
                      {selectedConcept.category}
                    </p>
                    <h3
                      id="lightbox-title"
                      className="mt-2 font-serif text-3xl font-normal text-[#25211D]"
                    >
                      {selectedConcept.title}
                    </h3>
                    <p className="mt-4 text-sm leading-[1.7] text-[#4E463E]">
                      {selectedConcept.summary}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-col gap-3 border-t border-[#DCD0C2] pt-6">
                    <button
                      type="button"
                      onClick={() => {
                        const service = selectedConcept.relatedService;
                        setSelectedConcept(null);
                        onDiscussProject(service);
                      }}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[3px] bg-[#25211D] px-5 py-3 text-xs font-medium tracking-[0.08em] text-[#FFFCF8] uppercase transition-colors hover:bg-[#3A342E]"
                    >
                      <span>Enquire About This Concept</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
