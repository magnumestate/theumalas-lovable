'use client';

import { getSrcSetImage } from '@/lib/strapi';
import { useScrollAnimation } from '@/lib/useScrollAnimation';

interface ComplexSectionProps {
  data: any;
}

export function ComplexSection({ data }: ComplexSectionProps) {
  const { ref, isVisible } = useScrollAnimation();

  if (!data) return null;

  const title = data.titleText?.replace(
    '{titleTextHighlighted}',
    `<span class="text-umalas-gold">${data.titleTextHighlighted}</span>`
  );

  return (
    <section id="section-complex" className="bg-[#1a1924] py-16 md:py-24">
      <div className="container" ref={ref}>
        <h2
          className={`text-white text-2xl md:text-4xl font-bold uppercase text-center mb-12 scroll-hidden ${isVisible ? 'scroll-visible' : ''}`}
          dangerouslySetInnerHTML={{ __html: title || '' }}
        />

        <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 bg-white/5 rounded-2xl p-6 md:p-10 stagger-children ${isVisible ? 'scroll-visible' : ''}`}>
          {data.complexItems?.map((item: any) => (
            <div key={item.id} className="flex items-center gap-4 py-3">
              {item.image && (
                <img
                  src={getSrcSetImage(item.image)}
                  alt=""
                  className="w-8 h-8 flex-shrink-0 object-contain"
                />
              )}
              <p className="text-white/80 text-sm">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
