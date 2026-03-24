'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { getResponsiveImage } from '@/lib/strapi';

interface SlideshowSectionProps {
  data: any;
}

export function SlideshowSection({ data }: SlideshowSectionProps) {
  if (!data || !data.slides?.length) return null;

  return (
    <section className="py-0">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop
        className="w-full aspect-[16/9] md:aspect-[21/9]"
      >
        {data.slides.map((slide: any) => (
          <SwiperSlide key={slide.id}>
            <img
              src={getResponsiveImage(slide, 'large')}
              alt={slide.alternativeText || 'Complex view'}
              className="w-full h-full object-cover"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
