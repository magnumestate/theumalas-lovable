'use client';

import { useScrollAnimation } from '@/lib/useScrollAnimation';

interface AnnualSectionProps {
  data: any;
}

export function AnnualSection({ data }: AnnualSectionProps) {
  const { ref, isVisible } = useScrollAnimation();

  if (!data) return null;

  return (
    <section id="section-annual" className="bg-[#1a1924] py-16 md:py-24">
      <div className="container" ref={ref}>
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 stagger-children ${isVisible ? 'scroll-visible' : ''}`}>
          {data.items?.map((item: any) => (
            <div key={item.id} className="bg-white/5 rounded-xl p-6 md:p-8 border border-white/10 text-center hover:border-umalas-gold/30 transition-colors">
              <h3
                className="text-umalas-gold text-3xl md:text-4xl font-bold mb-3 [&>span]:text-lg [&>span]:text-white/50"
                dangerouslySetInnerHTML={{ __html: item.title }}
              />
              <p className="text-white/70 text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
