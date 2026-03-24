import { getSrcSetImage } from '@/lib/strapi';

interface SystemSectionProps {
  data: any;
}

export function SystemSection({ data }: SystemSectionProps) {
  if (!data) return null;

  return (
    <section id="section-system" className="bg-[#2a2d47] py-16 md:py-24">
      <div className="container">
        <h2
          className="text-white text-2xl md:text-3xl font-bold uppercase text-center mb-4 [&>span]:text-umalas-gold [&>p]:text-lg [&>p]:font-normal [&>p]:text-white/70"
          dangerouslySetInnerHTML={{ __html: data.title }}
        />

        <div className="text-center mb-10">
          <p className="text-white/70 text-sm mb-2">{data.systemInfoTitle}</p>
          <p
            className="text-white text-sm [&>b]:text-umalas-gold [&>b]:font-bold"
            dangerouslySetInnerHTML={{ __html: data.systemInfoText }}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {data.systemItemBlocks?.map((item: any) => (
            <div key={item.id} className="bg-white/5 rounded-xl p-4 text-center border border-white/10">
              {item.icon && (
                <img
                  src={getSrcSetImage(item.icon)}
                  alt=""
                  className="w-10 h-10 mx-auto mb-3 object-contain"
                />
              )}
              <p className="text-white/80 text-xs">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
