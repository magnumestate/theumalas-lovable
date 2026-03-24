import { strapiImage } from '@/lib/strapi';

interface FashionSectionProps {
  data: any;
}

export function FashionSection({ data }: FashionSectionProps) {
  if (!data) return null;

  return (
    <section id="section-fashion" className="relative py-24 md:py-40">
      {data.backgroundImage && (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${strapiImage(data.backgroundImage.url)})` }}
        >
          <div className="absolute inset-0 bg-[#1a1924]/60" />
        </div>
      )}
      <div className="container relative z-10 text-center">
        <h2 className="text-umalas-gold text-2xl md:text-4xl lg:text-5xl font-bold uppercase leading-tight mb-4">
          {data.title}
        </h2>
        <p className="text-white/70 text-sm md:text-base uppercase tracking-widest max-w-2xl mx-auto">
          {data.subtitle}
        </p>
      </div>
    </section>
  );
}
