import { strapiImage } from '@/lib/strapi';

interface CapacitySectionProps {
  data: any;
}

export function CapacitySection({ data }: CapacitySectionProps) {
  if (!data) return null;

  return (
    <section id="section-capacity" className="relative py-20 md:py-32">
      {data.backgroundImage && (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${strapiImage(data.backgroundImage.url)})` }}
        >
          <div className="absolute inset-0 bg-[#1a1924]/50" />
        </div>
      )}
      <div className="container relative z-10">
        <div className="max-w-xl">
          <h2
            className="text-white text-2xl md:text-4xl font-bold uppercase mb-6 [&>b]:text-umalas-gold"
            dangerouslySetInnerHTML={{ __html: data.title }}
          />
          <p className="text-umalas-gold text-lg md:text-xl font-bold uppercase mb-2">
            {data.capacityInfoTitleText}
          </p>
          <p
            className="text-white text-3xl md:text-5xl font-bold uppercase mb-3 [&>b]:text-umalas-gold [&>span]:text-lg"
            dangerouslySetInnerHTML={{ __html: data.capacityInfoDescriptionText }}
          />
          <p className="text-white/70 text-sm md:text-base">
            {data.capacityInfoText}
          </p>
        </div>
      </div>
    </section>
  );
}
