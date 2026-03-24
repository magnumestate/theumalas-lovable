'use client';

interface QuestionSectionProps {
  data: any;
  formTranslations: any;
}

export function QuestionSection({ data, formTranslations }: QuestionSectionProps) {
  if (!data) return null;

  return (
    <section id="section-question" className="bg-[#1a1924] py-16 md:py-24">
      <div className="container">
        <h2 className="text-white text-2xl md:text-4xl font-bold uppercase text-center mb-4">
          {data.title}
        </h2>
        <p className="text-white/60 text-sm text-center max-w-xl mx-auto mb-2">
          {data.infoText}
        </p>
        <p className="text-white/50 text-xs text-center max-w-xl mx-auto mb-10">
          {data.secondInfoText}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto mb-4">
          <input
            type="text"
            placeholder={formTranslations?.namePlaceholder}
            className="w-full bg-white/10 border border-white/20 rounded-md px-4 py-3 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-umalas-gold transition-colors"
          />
          <input
            type="tel"
            placeholder={formTranslations?.phonePlaceholder}
            className="w-full bg-white/10 border border-white/20 rounded-md px-4 py-3 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-umalas-gold transition-colors"
          />
          <input
            type="email"
            placeholder={formTranslations?.emailPlaceholder}
            className="w-full bg-white/10 border border-white/20 rounded-md px-4 py-3 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-umalas-gold transition-colors col-span-1 sm:col-span-2"
          />
        </div>
        <div className="text-center">
          <button className="btn btn-primary px-8 py-3 text-sm font-semibold rounded-md">
            {data.submitButtonText}
          </button>
        </div>
      </div>
    </section>
  );
}
