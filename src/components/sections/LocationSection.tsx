import { getSrcSetImage } from '@/lib/strapi';

interface LocationSectionProps {
  data: any;
}

export function LocationSection({ data }: LocationSectionProps) {
  if (!data) return null;

  return (
    <section id="section-location" className="bg-[#1a1924] py-16 md:py-24">
      <div className="container">
        <h2 className="text-white text-2xl md:text-4xl font-bold uppercase text-center mb-2">
          {data.title}
        </h2>
        <p className="text-umalas-gold text-lg md:text-xl text-center font-semibold uppercase mb-4">
          {data.subtitle}
        </p>
        <p className="text-white/60 text-sm text-center mb-10">{data.infoText}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.image && (
            <img
              src={getSrcSetImage(data.image)}
              alt="Location"
              className="w-full rounded-xl object-cover"
            />
          )}
          {data.mapImage && (
            <img
              src={getSrcSetImage(data.mapImage)}
              alt="Map"
              className="w-full rounded-xl object-cover"
            />
          )}
        </div>
      </div>
    </section>
  );
}
