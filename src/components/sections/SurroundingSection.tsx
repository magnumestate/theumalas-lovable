'use client';

import { getSrcSetImage, strapiImage } from '@/lib/strapi';

interface SurroundingSectionProps {
  data: any;
}

export function SurroundingSection({ data }: SurroundingSectionProps) {
  if (!data) return null;

  return (
    <section id="section-surrounding" className="bg-[#2a2d47] py-16 md:py-24">
      <div className="container">
        <h2 className="text-white text-2xl md:text-4xl font-bold uppercase text-center mb-10">
          {data.title}
        </h2>

        {/* Slides row */}
        {data.slides && data.slides.length > 0 && (
          <div className="flex gap-4 overflow-x-auto scrollbar pb-6 mb-12">
            {data.slides.map((slide: any) => (
              <div key={slide.id} className="flex-shrink-0 w-64 md:w-80 rounded-xl overflow-hidden relative group">
                {slide.image && (
                  <img
                    src={getSrcSetImage(slide.image)}
                    alt={slide.title || ''}
                    className="w-full h-48 md:h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                  <div>
                    <p className="text-white text-sm font-semibold">{slide.title}</p>
                    {slide.subtitle && (
                      <p className="text-white/60 text-xs">{slide.subtitle}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Advantages grid */}
        {data.advantages && data.advantages.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {data.advantages.map((adv: any) => (
              <div key={adv.id} className="flex items-start gap-4 bg-white/5 rounded-xl p-5 border border-white/10">
                {adv.icon && (
                  <img
                    src={getSrcSetImage(adv.icon)}
                    alt=""
                    className="w-8 h-8 flex-shrink-0 object-contain mt-0.5"
                  />
                )}
                <div>
                  <h3 className="text-white text-sm font-semibold mb-1">{adv.title}</h3>
                  <p className="text-white/60 text-xs">{adv.text}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
