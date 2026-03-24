'use client';

import { useState } from 'react';

interface SignSectionProps {
  data: any;
  formTranslations: any;
}

export function SignSection({ data, formTranslations }: SignSectionProps) {
  if (!data) return null;

  return (
    <section id="section-sign" className="bg-[#2a2d47] py-12 md:py-16">
      <div className="container text-center">
        <h2 className="text-white text-xl md:text-2xl font-bold uppercase mb-3">
          {data.title}
        </h2>
        <p className="text-white/60 text-sm mb-8 max-w-xl mx-auto">{data.subtitle}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-w-4xl mx-auto">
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
            className="w-full bg-white/10 border border-white/20 rounded-md px-4 py-3 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-umalas-gold transition-colors"
          />
          <button className="btn btn-primary w-full py-3 text-sm font-semibold rounded-md">
            {data.submitButtonText}
          </button>
        </div>
      </div>
    </section>
  );
}
