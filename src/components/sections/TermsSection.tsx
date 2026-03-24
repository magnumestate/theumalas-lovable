import { getSrcSetImage } from '@/lib/strapi';

interface TermsSectionProps {
  data: any;
}

export function TermsSection({ data }: TermsSectionProps) {
  if (!data) return null;

  return (
    <section id="section-terms" className="bg-[#2a2d47] py-16 md:py-24">
      <div className="container">
        <div className="flex flex-col lg:flex-row gap-10 items-center">
          {data.thumbImage && (
            <div className="lg:w-1/2">
              <img
                src={getSrcSetImage(data.thumbImage)}
                alt="Investment terms"
                className="w-full rounded-xl object-cover"
              />
            </div>
          )}
          <div className="lg:w-1/2">
            <h2
              className="text-white text-2xl md:text-4xl font-bold uppercase mb-8"
              dangerouslySetInnerHTML={{ __html: data.title }}
            />
            <div className="space-y-4">
              {data.termsBlocks?.map((block: any) => (
                <div key={block.id} className="bg-white/5 rounded-xl p-5 border border-white/10">
                  <h3 className="text-umalas-gold text-base font-bold mb-1">{block.title}</h3>
                  <p className="text-white/70 text-sm">{block.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
