'use client';

import { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { getSrcSetImage } from '@/lib/strapi';

interface ConsultationDialogProps {
  data: any;
  formTranslations: any;
  isOpen: boolean;
  onClose: () => void;
}

export function ConsultationDialog({ data, formTranslations, isOpen, onClose }: ConsultationDialogProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  if (!data) return null;

  const handleSubmit = () => {
    console.log('Consultation form:', { name, phone });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="p-6 md:p-8">
        <div className="flex gap-4 items-center mb-6">
          {data.thumbImage && (
            <img
              src={getSrcSetImage(data.thumbImage)}
              alt="Consultant"
              className="w-20 h-20 rounded-full object-cover flex-shrink-0"
            />
          )}
          <div>
            <div
              className="[&>b]:text-umalas-gold [&>b]:text-lg [&>b]:block [&>p]:text-white/60 [&>p]:text-sm"
              dangerouslySetInnerHTML={{ __html: data.consultantInfoText || '' }}
            />
          </div>
        </div>

        <h3 className="text-white text-lg font-bold mb-2">{data.title}</h3>
        <p className="text-white/50 text-sm mb-6">{data.subtitle}</p>

        <div className="space-y-3 mb-4">
          <input
            type="text"
            placeholder={formTranslations?.namePlaceholder}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-white/10 border border-white/20 rounded-md px-4 py-3 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-umalas-gold transition-colors"
          />
          <input
            type="tel"
            placeholder={formTranslations?.phonePlaceholder}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full bg-white/10 border border-white/20 rounded-md px-4 py-3 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-umalas-gold transition-colors"
          />
        </div>

        <button
          onClick={handleSubmit}
          className="btn btn-primary w-full py-3 text-sm font-semibold rounded-md mb-3"
        >
          {data.formSubmitButtonText}
        </button>

        <p className="text-white/30 text-[10px] text-center leading-tight">
          {data.agreementText}
        </p>
      </div>
    </Modal>
  );
}
