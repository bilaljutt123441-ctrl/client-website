import {useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {motion} from 'motion/react';
import {SERVICES, type ServiceItem} from '../data/businessData';
import {ArchitecturalImage} from './ArchitecturalImage';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

type FilterKey = 'all' | ServiceItem['category'];

const FILTER_OPTIONS: {key: FilterKey; label: string}[] = [
  {key: 'all', label: 'All Services'},
  {key: 'ceilings', label: 'Ceilings'},
  {key: 'walls', label: 'Walls & Panels'},
  {key: 'finishing', label: 'Finishing & Lighting'},
];

export function ServicesSection({onSelectService}: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const filteredServices =
    activeFilter === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeFilter);

  return (
    <section id="services" className="border-b border-[#DCD0C2] bg-[#F7F2EC] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#756555] uppercase">
              Our Services
            </p>
            <h2
              className="mt-3 font-serif font-normal leading-[1.12] text-[#25211D]"
              style={{fontSize: 'clamp(2rem, 3.4vw, 3.1rem)'}}
            >
              Beautiful Details. Better Spaces.
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-[#4E463E]">
              From elegant ceiling designs to decorative walls and finishing work, we offer interior
              solutions that help create beautiful, comfortable, and modern spaces.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter interior services by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-[4px] border border-[#DCD0C2] bg-[#EDE5DC] p-1 self-start lg:self-end"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = activeFilter === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(option.key)}
                  className={`min-h-[38px] rounded-[3px] px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#25211D] text-[#FFFCF8]'
                      : 'text-[#4E463E] hover:text-[#25211D]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Service Grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {filteredServices.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{opacity: 0, y: 14}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.15}}
              transition={{duration: 0.35, delay: Math.min(idx * 0.04, 0.2), ease: [0.16, 1, 0.3, 1]}}
              className="group flex flex-col justify-between border border-[#DCD0C2] bg-[#FFFCF8] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#C6B39F]"
            >
              <div>
                <div className="overflow-hidden border-b border-[#DCD0C2]">
                  <ArchitecturalImage
                    src={service.image}
                    alt={service.imageAlt}
                    fallbackTitle={service.title}
                    className="aspect-[4/3] w-full"
                    imgClassName={`${service.imagePositionClass || 'object-center'} group-hover:scale-[1.04]`}
                  />
                </div>

                <div className="p-6 sm:p-7">
                  <div className="flex items-center gap-2 text-xs text-[#756555]">
                    <span className="tabular-nums font-medium">{service.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{service.categoryLabel}</span>
                  </div>

                  <h3 className="mt-2.5 font-serif text-2xl font-medium tracking-[-0.01em] text-[#25211D]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.65] text-[#4E463E]">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#EDE5DC] px-6 py-4 sm:px-7">
                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="inline-flex min-h-[40px] w-full items-center justify-between text-xs font-medium tracking-[0.08em] text-[#25211D] uppercase transition-colors hover:text-[#756555]"
                >
                  <span>Enquire About {service.title}</span>
                  <ArrowRight
                    className="h-4 w-4 text-[#756555] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#25211D]"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
