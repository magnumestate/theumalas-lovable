'use client';

import { useState } from 'react';

interface BookingSectionProps {
  data: any;
  formTranslations: any;
}

export function BookingSection({ data, formTranslations }: BookingSectionProps) {
  if (!data) return null;

  const [phone, setPhone] = useState('');
  const [dates, setDates] = useState('');
  const [roomType, setRoomType] = useState('');

  return (
    <section id="section-booking" className="bg-[#2a2d47] py-12 md:py-16">
      <div className="container">
        <h2 className="text-white text-xl md:text-3xl font-bold uppercase text-center mb-8">
          {data.title}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-w-4xl mx-auto">
          <div>
            <label className="text-white/50 text-xs mb-1 block">{formTranslations?.datesLabel}</label>
            <input
              type="text"
              placeholder={formTranslations?.datesPlaceholder}
              value={dates}
              onChange={(e) => setDates(e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-md px-4 py-3 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-umalas-gold transition-colors"
            />
          </div>
          <div>
            <label className="text-white/50 text-xs mb-1 block">{formTranslations?.roomLabel}</label>
            <select
              value={roomType}
              onChange={(e) => setRoomType(e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-md px-4 py-3 text-white text-sm focus:outline-none focus:border-umalas-gold transition-colors"
            >
              <option value="">{formTranslations?.roomPlaceholder}</option>
              <option value="1br">1 Bedroom</option>
              <option value="2br">2 Bedroom</option>
              <option value="villa">Villa</option>
            </select>
          </div>
          <div>
            <label className="text-white/50 text-xs mb-1 block">{formTranslations?.phoneLabel}</label>
            <input
              type="tel"
              placeholder={formTranslations?.phonePlaceholder}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-md px-4 py-3 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-umalas-gold transition-colors"
            />
          </div>
          <div className="flex items-end">
            <button className="btn btn-primary w-full py-3 text-sm font-semibold rounded-md">
              {data.buttonText}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
