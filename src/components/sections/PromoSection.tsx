import { strapiImage } from '@/lib/strapi';

interface PromoSectionProps {
  data: any;
  onPresentationClick?: () => void;
}

export function PromoSection({ data, onPresentationClick }: PromoSectionProps) {
  if (!data) return null;

  return (
    <section id="section-promo" className="relative min-h-screen flex items-end pb-12 md:pb-20">
      {/* Background */}
      {data.backgroundImage && (
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${strapiImage(data.backgroundImage.url)})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1924] via-[#1a1924]/40 to-transparent" />
        </div>
      )}

      <div className="container relative z-10 w-full">
        {/* Info badge */}
        <div className="flex items-center gap-3 mb-6">
          {data.infoIcon && (
            <img src={strapiImage(data.infoIcon.url)} alt="" className="w-6 h-6" />
          )}
          <div>
            <p className="text-umalas-gold text-sm md:text-base font-semibold uppercase tracking-wider">
              {data.infoTitle}
            </p>
            <p className="text-white/70 text-xs md:text-sm">
              {data.infoSubTitle}
            </p>
          </div>
        </div>

        <p className="text-white/60 text-xs mb-2">{data.infoLocationText}</p>

        {/* Title */}
        <h1 className="text-white text-2xl md:text-4xl lg:text-5xl font-bold uppercase leading-tight mb-8 max-w-3xl">
          {data.title}
        </h1>

        {/* Promo cards */}
        {data.promoCards && data.promoCards.length > 0 && (
          <div className="flex flex-wrap gap-4 mb-8">
            {data.promoCards.map((card: any) => (
              <div
                key={card.id}
                className="bg-white/10 backdrop-blur-sm rounded-lg px-5 py-3 border border-white/10"
              >
                <p className="text-umalas-gold text-sm font-semibold uppercase">
                  {card.primaryText}
                </p>
                <p className="text-white/70 text-xs">
                  {card.secondaryText}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* CTA */}
        <button
          onClick={onPresentationClick}
          className="btn btn-primary px-8 py-3 text-sm font-semibold rounded-md flex items-center gap-2"
        >
          {data.buttonIcon && (
            <img src={strapiImage(data.buttonIcon.url)} alt="" className="w-5 h-5" />
          )}
          {data.buttonText}
        </button>
      </div>
    </section>
  );
}
