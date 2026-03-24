'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { strapiImage, getResponsiveImage } from '@/lib/strapi';
import { useScrollAnimation } from '@/lib/useScrollAnimation';

interface ProjectSectionProps {
  data: any;
}

export function ProjectSection({ data }: ProjectSectionProps) {
  const { ref, isVisible } = useScrollAnimation();

  if (!data) return null;

  const title = data.title?.replace('{percentage}', data.percentage || '');
  const infoText = data.contentInfoText?.replace('{contentInfoTextBold}', `<b>${data.contentInfoTextBold}</b>`);

  return (
    <section id="section-project" className="bg-[#1a1924] py-16 md:py-24">
      <div className="container" ref={ref}>
        <h2 className={`text-white text-2xl md:text-4xl font-bold uppercase text-center mb-4 scroll-hidden ${isVisible ? 'scroll-visible' : ''}`}>
          {title}
        </h2>
        <p className="text-white/60 text-center text-sm md:text-base mb-10">
          {data.subtitle}
        </p>

        {/* Progress bar */}
        <div className="w-full bg-white/10 rounded-full h-2 mb-4 max-w-2xl mx-auto">
          <div
            className="bg-umalas-gold h-2 rounded-full transition-all duration-1000"
            style={{ width: isVisible ? (data.percentage || '100%') : '0%' }}
          />
        </div>
        <p
          className="text-white/50 text-center text-xs mb-10"
          dangerouslySetInnerHTML={{ __html: infoText || '' }}
        />

        {/* Swiper slides */}
        {data.slides && data.slides.length > 0 && (
          <Swiper
            modules={[Navigation, Pagination]}
            navigation
            pagination={{ clickable: true }}
            spaceBetween={16}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-12"
          >
            {data.slides.map((slide: any) => (
              <SwiperSlide key={slide.id}>
                <div className="rounded-lg overflow-hidden">
                  <img
                    src={getResponsiveImage(slide, 'medium')}
                    alt={slide.alternativeText || 'Project progress'}
                    className="w-full h-48 md:h-64 object-cover"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>
    </section>
  );
}
