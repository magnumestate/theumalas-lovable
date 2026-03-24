import { getSrcSetImage } from '@/lib/strapi';

interface InteriorsSectionProps {
  data: any;
}

export function InteriorsSection({ data }: InteriorsSectionProps) {
  if (!data) return null;

  return (
    <section id="section-interiors" className="bg-[#1a1924] py-16 md:py-24">
      <div className="container">
        <h2 className="text-white text-2xl md:text-4xl font-bold uppercase text-center mb-2">
          {data.title}
        </h2>
        <p className="text-white/60 text-center text-sm mb-10">{data.subtitle}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.interiorsInfoBlocks?.map((block: any) => (
            <div key={block.id} className="relative rounded-xl overflow-hidden group">
              {block.image && (
                <img
                  src={getSrcSetImage(block.image)}
                  alt={block.title || ''}
                  className="w-full h-64 md:h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                <div>
                  <h3 className="text-white text-lg font-bold">{block.title}</h3>
                  <p className="text-white/70 text-sm">{block.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
