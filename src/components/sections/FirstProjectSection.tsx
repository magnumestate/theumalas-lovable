'use client';

import { strapiImage } from '@/lib/strapi';
import { useScrollAnimation } from '@/lib/useScrollAnimation';

interface FirstProjectSectionProps {
  data: any;
}

export function FirstProjectSection({ data }: FirstProjectSectionProps) {
  const { ref, isVisible } = useScrollAnimation();

  if (!data) return null;

  return (
    <section className="relative py-20 md:py-32">
      {data.backgroundImage && (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${strapiImage(data.backgroundImage.url)})` }}
        >
          <div className="absolute inset-0 bg-[#1a1924]/60" />
        </div>
      )}
      <div className="container relative z-10" ref={ref}>
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 stagger-children ${isVisible ? 'scroll-visible' : ''}`}>
          {data.contentList?.map((item: any) => (
            <div key={item.id} className="text-center">
              <p
                className="text-2xl md:text-4xl font-bold"
                style={{ color: item.color || '#e4cda4' }}
                dangerouslySetInnerHTML={{ __html: item.value }}
              />
            </div>
          ))}
        </div>

        {data.contentInfo && (
          <div className={`flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 scroll-hidden ${isVisible ? 'scroll-visible' : ''}`}>
            {data.contentInfo.map((info: any, i: number) => (
              <div key={info.id} className="flex items-center gap-3">
                <p
                  className="text-sm md:text-base font-medium"
                  style={{ color: info.color || '#ffffff' }}
                  dangerouslySetInnerHTML={{ __html: info.value }}
                />
                {i < data.contentInfo.length - 1 && (
                  <span className="hidden md:block text-white/30 text-2xl">→</span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
