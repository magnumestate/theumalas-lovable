import { strapiImage, getSrcSetImage } from '@/lib/strapi';

interface TechSectionProps {
  data: any;
}

export function TechSection({ data }: TechSectionProps) {
  if (!data) return null;

  return (
    <section id="section-tech" className="bg-[#1a1924] py-16 md:py-24">
      <div className="container">
        <h2 className="text-umalas-gold text-2xl md:text-4xl font-bold uppercase text-center mb-12">
          {data.title}
        </h2>

        {/* Advantage info blocks */}
        {data.advantageInfos && (
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            {data.advantageInfos.map((info: any) => (
              <div
                key={info.id}
                className="text-center px-6 py-4"
                style={{ color: info.color || '#e4cda4' }}
              >
                <p className="text-sm md:text-base font-semibold uppercase tracking-wider">
                  {info.text}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Advantage items */}
        {data.advantageItems && (
          <div className="flex flex-wrap justify-center gap-8">
            {data.advantageItems.map((item: any) => (
              <div key={item.id} className="text-center">
                {item.image && (
                  <img
                    src={getSrcSetImage(item.image)}
                    alt=""
                    className="w-16 h-16 mx-auto mb-3 object-contain"
                  />
                )}
                <p className="text-white/80 text-sm">{item.text}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
