import { getSrcSetImage } from '@/lib/strapi';

interface DocumentsSectionProps {
  data: any;
}

export function DocumentsSection({ data }: DocumentsSectionProps) {
  if (!data) return null;

  return (
    <section id="section-documentation" className="bg-[#2a2d47] py-16 md:py-24">
      <div className="container">
        <div className="text-center mb-10">
          <h2 className="text-white text-2xl md:text-4xl font-bold uppercase mb-2">
            {data.titleText} <b className="text-umalas-gold">{data.titleTextBold}</b>
          </h2>
          <p className="text-white/60 text-sm max-w-2xl mx-auto">{data.subtitle}</p>
        </div>

        {/* Documents grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
          {data.documents?.map((doc: any) => (
            <div
              key={doc.id}
              className="bg-white/5 rounded-xl overflow-hidden border border-white/10 hover:border-umalas-gold/30 transition-colors group cursor-pointer"
            >
              {doc.srcSet && (
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={getSrcSetImage(doc.srcSet)}
                    alt={doc.infoText || 'Document'}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}
              {doc.infoText && (
                <div className="p-3">
                  <p className="text-white/70 text-xs text-center">{doc.infoText}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Get documents button */}
        <div className="text-center">
          <p className="text-white/60 text-sm mb-4">{data.getTitleText}</p>
          <button className="btn btn-primary px-8 py-3 text-sm font-semibold rounded-md">
            {data.buttonText}
          </button>
        </div>
      </div>
    </section>
  );
}
