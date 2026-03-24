import { strapiImage, getSrcSetImage } from '@/lib/strapi';

interface ApartmentsSectionProps {
  data: any;
}

export function ApartmentsSection({ data }: ApartmentsSectionProps) {
  if (!data) return null;

  const tagText = data.tagText?.replace(
    '{tagTextHighlight}',
    `<b>${data.tagTextHighlight || ''}</b>`
  );

  return (
    <section id={data.elementId || 'section-apartments'} className="bg-[#1a1924] py-16 md:py-24">
      <div className="container">
        {/* Section header */}
        {data.withHead && (
          <div className="text-center mb-12">
            <h2 className="text-white text-2xl md:text-4xl font-bold uppercase mb-4">
              {data.title}
            </h2>
            <p className="text-white/60 text-sm md:text-base max-w-2xl mx-auto mb-4">
              {data.subtitle}
            </p>
            {tagText && (
              <span
                className="inline-block bg-umalas-gold/10 border border-umalas-gold/30 text-umalas-gold text-xs px-4 py-1.5 rounded-full uppercase [&>b]:font-bold"
                dangerouslySetInnerHTML={{ __html: tagText }}
              />
            )}
          </div>
        )}

        {/* Apartment cards */}
        <div className="space-y-12">
          {data.apartments?.map((apt: any) => (
            <div
              key={apt.id}
              className={`flex flex-col ${apt.layoutDirection === 'rightToLeft' ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 items-center`}
            >
              {/* Image */}
              {apt.image && (
                <div className="lg:w-1/2">
                  <img
                    src={getSrcSetImage(apt.image)}
                    alt={apt.title}
                    className="w-full rounded-xl object-cover"
                  />
                </div>
              )}

              {/* Info */}
              <div className="lg:w-1/2">
                <h3 className="text-white text-xl md:text-2xl font-bold uppercase mb-6">
                  {apt.title}
                </h3>

                {/* Info cards */}
                <div className="space-y-4 mb-6">
                  {apt.infoCards?.map((card: any) => (
                    <div key={card.id} className="flex items-start gap-3">
                      {card.icon && (
                        <img
                          src={strapiImage(card.icon.url)}
                          alt=""
                          className="w-6 h-6 flex-shrink-0 mt-0.5"
                        />
                      )}
                      <div>
                        <p className="text-white/50 text-xs uppercase">{card.title}</p>
                        <p
                          className="text-white text-sm [&>span]:text-white/50 [&>span]:text-xs"
                          dangerouslySetInnerHTML={{ __html: card.description }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-white/40 text-xs mb-6">{apt.bottomInfoText}</p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button className="btn btn-primary px-6 py-3 text-sm rounded-md">
                    {apt.buttonText}
                  </button>
                  {apt.extraButtonText && (
                    <button className="btn btn-default px-6 py-3 text-sm rounded-md">
                      {apt.extraButtonText}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
