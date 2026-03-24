'use client';

import { getSrcSetImage, strapiImage } from '@/lib/strapi';

interface ConsultationSectionProps {
  data: any;
  formTranslations: any;
}

export function ConsultationSection({ data, formTranslations }: ConsultationSectionProps) {
  if (!data) return null;

  return (
    <section id="section-consultation" className="bg-[#1a1924] py-16 md:py-24 relative overflow-hidden">
      <div className="container">
        <div className="flex flex-col lg:flex-row gap-10 items-center">
          {/* Form side */}
          <div className="lg:w-1/2">
            <h2
              className="text-white text-2xl md:text-3xl font-bold uppercase mb-4 [&>p]:text-umalas-gold [&>p]:text-lg [&>p]:font-normal"
              dangerouslySetInnerHTML={{ __html: data.title }}
            />
            <p
              className="text-white/70 text-sm mb-8 [&>b]:text-white [&>b]:font-semibold"
              dangerouslySetInnerHTML={{ __html: data.subititle }}
            />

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
            <button className="btn btn-primary w-full sm:w-auto px-8 py-3 text-sm font-semibold rounded-md mb-3">
              {data.submitButtonText}
            </button>
            <p className="text-white/40 text-xs">{data.consultationNote}</p>
            <p className="text-white/50 text-xs mt-2">{data.consultationLanguage}</p>
          </div>

          {/* Consultant image */}
          <div className="lg:w-1/2 flex justify-center">
            {data.consultantImage && (
              <div className="relative">
                <img
                  src={getSrcSetImage(data.consultantImage)}
                  alt="Consultant"
                  className="w-64 md:w-80 rounded-xl object-cover"
                />
                <div
                  className="absolute bottom-4 left-4 bg-[#1a1924]/80 backdrop-blur-sm rounded-lg px-4 py-2 [&>b]:text-umalas-gold [&>b]:block [&>b]:text-base [&>p]:text-white/70 [&>p]:text-xs"
                  dangerouslySetInnerHTML={{ __html: data.consultantInfo }}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
