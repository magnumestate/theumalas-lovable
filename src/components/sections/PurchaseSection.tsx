interface PurchaseSectionProps {
  data: any;
}

export function PurchaseSection({ data }: PurchaseSectionProps) {
  if (!data) return null;

  return (
    <section id="section-purchase" className="bg-[#1a1924] py-16 md:py-24">
      <div className="container">
        <h2 className="text-white text-2xl md:text-4xl font-bold uppercase text-center mb-10">
          {data.title}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {data.purchaseInfoBlocks?.map((block: any) => (
            <div key={block.id} className="bg-white/5 rounded-xl p-6 md:p-8 border border-white/10">
              <p className="text-white/70 text-sm mb-2">{block.primaryText}</p>
              <p className="text-umalas-gold text-2xl md:text-3xl font-bold">{block.boldText}</p>
              {block.secondaryText && (
                <p className="text-white/50 text-xs mt-2">{block.secondaryText}</p>
              )}
              {block.items && block.items.length > 0 && (
                <ul className="mt-4 space-y-2">
                  {block.items.map((item: any) => (
                    <li key={item.id} className="flex items-start gap-2">
                      <span className="text-umalas-gold text-xs mt-1">●</span>
                      <span className="text-white/70 text-sm">{item.text}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
