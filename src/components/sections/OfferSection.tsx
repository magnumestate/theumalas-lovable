import { strapiImage } from '@/lib/strapi';

interface OfferSectionProps {
  data: any;
}

export function OfferSection({ data }: OfferSectionProps) {
  if (!data) return null;

  return (
    <section id="section-offer" className="bg-[#2a2d47] py-16 md:py-24">
      <div className="container">
        <div className="flex flex-col lg:flex-row gap-10 items-start">
          {/* Title side */}
          <div className="lg:w-1/3">
            <h2
              className="text-white text-3xl md:text-5xl font-bold uppercase leading-tight [&>b]:text-umalas-gold [&>span]:text-umalas-gold [&>span]:text-lg [&>span]:font-normal"
              dangerouslySetInnerHTML={{ __html: data.title }}
            />
            {data.icon && (
              <img src={strapiImage(data.icon.url)} alt="" className="w-12 h-12 mt-4 opacity-60" />
            )}
          </div>

          {/* Info blocks */}
          <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {data.infoBlocks?.map((block: any, i: number) => (
              <div
                key={block.id}
                className="bg-white/5 rounded-xl p-5 border border-white/10 hover:border-umalas-gold/30 transition-all duration-300"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <h3 className="text-umalas-gold text-lg font-bold mb-2">{block.title}</h3>
                <p className="text-white/70 text-sm">{block.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
