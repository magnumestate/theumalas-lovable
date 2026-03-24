'use client';

import { getSrcSetImage } from '@/lib/strapi';
import { useScrollAnimation } from '@/lib/useScrollAnimation';

interface PresentationSectionProps {
  data: any;
  formTranslations: any;
}

export function PresentationSection({ data, formTranslations }: PresentationSectionProps) {
  const { ref, isVisible } = useScrollAnimation();

  if (!data) return null;

  return (
    <section id="section-presentation" className="bg-[#2a2d47] py-16 md:py-24">
      <div className="container" ref={ref}>
        <div className={`flex flex-col lg:flex-row gap-10 items-center ${isVisible ? '' : 'opacity-0'}`}
          style={{ transition: 'opacity 0.7s ease-out', opacity: isVisible ? 1 : 0 }}
        >
          {data.image && (
            <div className="lg:w-1/2">
              <img
                src={getSrcSetImage(data.image)}
                alt="Presentation"
                className="w-full rounded-xl object-cover"
              />
            </div>
          )}
          <div className="lg:w-1/2">
            <h2
              className="text-white text-xl md:text-2xl font-bold mb-3 [&>span]:text-umalas-gold [&>span]:block [&>span]:text-lg [&>b]:text-umalas-gold"
              dangerouslySetInnerHTML={{ __html: data.contentTitle }}
            />
            <p className="text-white/60 text-sm mb-6">{data.contentDescription}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              <input
                type="text"
                placeholder={formTranslations?.namePlaceholder}
                className="w-full bg-white/10 border border-white/20 rounded-md px-4 py-3 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-umalas-gold transition-colors"
              />
              <input
                type="tel"
                placeholder={formTranslations?.phonePlaceholder}
                className="w-full bg-white/10 border border-white/20 rounded-md px-4 py-3 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-umalas-gold transition-colors"
              />
            </div>
            <button className="btn btn-primary px-8 py-3 text-sm font-semibold rounded-md">
              {data.submitButtonText}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
