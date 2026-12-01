import {Compass, Layers, Sparkles, Zap} from 'lucide-react';
import {HIGHLIGHT_PILLARS} from '../data/businessData';

const ICONS = {
  ceiling: Layers,
  wall: Compass,
  craft: Sparkles,
  complete: Zap,
} as const;

export function HighlightsBar() {
  return (
    <section
      aria-label="Service Highlights"
      className="border-b border-[#DCD0C2] bg-[#FFFCF8]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 divide-y divide-[#DCD0C2] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {HIGHLIGHT_PILLARS.map((pillar, index) => {
            const Icon = ICONS[pillar.id];
            return (
              <div
                key={pillar.id}
                className={`flex flex-col gap-3 py-8 sm:px-6 lg:px-8 ${
                  index % 2 === 1 ? 'sm:border-l sm:border-[#DCD0C2] lg:border-l-0' : ''
                } ${index >= 2 ? 'sm:border-t sm:border-[#DCD0C2] lg:border-t-0' : ''}`}
              >
                <Icon
                  className="h-5 w-5 text-[#9A8978]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <h2 className="font-sans text-xs font-semibold tracking-[0.1em] text-[#25211D] uppercase">
                  {pillar.title}
                </h2>
                <p className="text-sm leading-relaxed text-[#5C534A]">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
