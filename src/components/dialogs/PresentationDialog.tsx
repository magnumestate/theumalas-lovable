'use client';

import { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { getSrcSetImage } from '@/lib/strapi';

interface PresentationDialogProps {
  data: any;
  formTranslations: any;
  isOpen: boolean;
  onClose: () => void;
}

export function PresentationDialog({ data, formTranslations, isOpen, onClose }: PresentationDialogProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  if (!data) return null;

  const handleSubmit = () => {
    // TODO: Connect to webhook
    console.log('Presentation form:', { name, phone });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="p-6 md:p-8">
        {data.thumbImage && (
          <img
            src={getSrcSetImage(data.thumbImage)}
            alt=""
            className="w-full h-40 object-cover rounded-xl mb-6"
          />
        )}

        <h3
          className="text-white text-xl font-bold mb-2 [&>b]:text-umalas-gold [&>b]:block [&>b]:text-2xl [&>p]:font-normal [&>p]:text-base [&>p]:text-white/70"
          dangerouslySetInnerHTML={{ __html: data.title }}
        />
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
