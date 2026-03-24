import { getSrcSetImage } from '@/lib/strapi';

interface FeatureSectionProps {
  data: any;
}

export function FeatureSection({ data }: FeatureSectionProps) {
  if (!data) return null;

  return (
    <section id="section-feature" className="bg-[#1a1924] py-16 md:py-24">
      <div className="container text-center">
        <h2 className="text-white text-2xl md:text-3xl font-bold uppercase mb-2">{data.title}</h2>
        <p className="text-umalas-gold text-sm md:text-base mb-12">{data.subtitle}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {data.featureItems?.map((item: any) => (
            <div key={item.id} className="text-center">
              {item.image && (
                <img
                  src={getSrcSetImage(item.image)}
                  alt={item.title || ''}
                  className="w-full rounded-xl mb-4 object-cover"
                />
              )}
              <h3 className="text-white text-lg font-bold mb-2">{item.title}</h3>
              <p className="text-white/60 text-sm">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
