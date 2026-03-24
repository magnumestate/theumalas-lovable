import { strapiImage, getSrcSetImage } from '@/lib/strapi';

interface VillasSectionProps {
  data: any;
}

export function VillasSection({ data }: VillasSectionProps) {
  if (!data) return null;

  return (
    <section id="section-villas" className="relative py-16 md:py-24">
      {data.backgroundImage && (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${strapiImage(data.backgroundImage.url)})` }}
        >
          <div className="absolute inset-0 bg-[#1a1924]/70" />
        </div>
      )}
      <div className="container relative z-10">
        <h2 className="text-white text-2xl md:text-4xl font-bold uppercase text-center mb-4">
          {data.title}
        </h2>
        <p className="text-white/60 text-sm md:text-base text-center max-w-2xl mx-auto mb-8">
          {data.subtitle}
        </p>
        {data.infoText && (
          <div
            className="text-center text-white/80 text-sm mb-10 [&>p]:mb-1 [&>b]:text-umalas-gold [&>b]:font-semibold"
            dangerouslySetInnerHTML={{ __html: data.infoText }}
          />
        )}

        {/* Info blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.infoBlocks?.map((block: any) => (
            <div key={block.id} className="bg-white/5 backdrop-blur-sm rounded-xl p-6">
              {block.image && (
                <img
                  src={getSrcSetImage(block.image)}
                  alt=""
                  className="w-full rounded-lg mb-4 object-cover"
                />
              )}
              {block.descriptions?.map((desc: any) => (
                <div key={desc.id} className="flex justify-between py-2 border-b border-white/10 last:border-0">
                  <span className="text-white/50 text-xs">{desc.title}</span>
                  <span className="text-white text-sm font-medium">{desc.value}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
