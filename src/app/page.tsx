'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { Header } from '@/components/sections/Header';
import { PromoSection } from '@/components/sections/PromoSection';
import { ProjectSection } from '@/components/sections/ProjectSection';
import { BookingSection } from '@/components/sections/BookingSection';
import { FashionSection } from '@/components/sections/FashionSection';
import { TechSection } from '@/components/sections/TechSection';
import { FirstProjectSection } from '@/components/sections/FirstProjectSection';
import { CapacitySection } from '@/components/sections/CapacitySection';
import { PresentationSection } from '@/components/sections/PresentationSection';
import { ComplexSection } from '@/components/sections/ComplexSection';
import { SlideshowSection } from '@/components/sections/SlideshowSection';
import { ApartmentsSection } from '@/components/sections/ApartmentsSection';
import { VillasSection } from '@/components/sections/VillasSection';
import { InteriorsSection } from '@/components/sections/InteriorsSection';
import { SignSection } from '@/components/sections/SignSection';
import { FeatureSection } from '@/components/sections/FeatureSection';
import { OfferSection } from '@/components/sections/OfferSection';
import { ConsultationSection } from '@/components/sections/ConsultationSection';
import { TermsSection } from '@/components/sections/TermsSection';
import { AnnualSection } from '@/components/sections/AnnualSection';
import { SystemSection } from '@/components/sections/SystemSection';
import { LocationSection } from '@/components/sections/LocationSection';
import { SurroundingSection } from '@/components/sections/SurroundingSection';
import { PurchaseSection } from '@/components/sections/PurchaseSection';
import { DocumentsSection } from '@/components/sections/DocumentsSection';
import { QuestionSection } from '@/components/sections/QuestionSection';
import { Footer } from '@/components/sections/Footer';
import { PresentationDialog } from '@/components/dialogs/PresentationDialog';
import { ConsultationDialog } from '@/components/dialogs/ConsultationDialog';

function getBlock(blocks: any[], name: string, index: number = 0) {
  const matches = blocks.filter((b: any) => b.__component === name);
  return matches[index] || null;
}

function getDialog(dialogs: any[], name: string) {
  return dialogs?.find((d: any) => d.__component === name) || null;
}

export default function HomePage() {
  const { pageData } = useLanguage();
  const [presentationOpen, setPresentationOpen] = useState(false);
  const [consultationOpen, setConsultationOpen] = useState(false);

  const blocks = pageData.blocks;
  const contactInfo = pageData.contactInfo;
  const navigationLinks = pageData.navigationLinks;
  const formTranslations = pageData.formTranslations;
  const dialogs = pageData.dialogs;

  return (
    <>
      <Header
        data={getBlock(blocks, 'umalas-widgets.app-header')}
        navigationLinks={navigationLinks}
        onPresentationClick={() => setPresentationOpen(true)}
      />
      <main>
        <PromoSection
          data={getBlock(blocks, 'umalas-widgets.promo-section')}
          onPresentationClick={() => setPresentationOpen(true)}
        />
        <ProjectSection data={getBlock(blocks, 'umalas-widgets.project-section')} />
        <BookingSection data={getBlock(blocks, 'umalas-widgets.booking-section')} formTranslations={formTranslations} />
        <FashionSection data={getBlock(blocks, 'umalas-widgets.fashion-section')} />
        <TechSection data={getBlock(blocks, 'umalas-widgets.tech-section')} />
        <FirstProjectSection data={getBlock(blocks, 'umalas-widgets.first-project-section')} />
        <CapacitySection data={getBlock(blocks, 'umalas-widgets.capacity-section')} />
        <PresentationSection data={getBlock(blocks, 'umalas-widgets.presentation-section')} formTranslations={formTranslations} />
        <ComplexSection data={getBlock(blocks, 'umalas-widgets.complex-section')} />
        <SlideshowSection data={getBlock(blocks, 'umalas-widgets.slideshow-section')} />
        <ApartmentsSection data={getBlock(blocks, 'umalas-widgets.apartments-section', 0)} />
        <VillasSection data={getBlock(blocks, 'umalas-widgets.villas-section')} />
        <ApartmentsSection data={getBlock(blocks, 'umalas-widgets.apartments-section', 1)} />
        <InteriorsSection data={getBlock(blocks, 'umalas-widgets.interiors-section')} />
        <SignSection data={getBlock(blocks, 'umalas-widgets.sign-section')} formTranslations={formTranslations} />
        <FeatureSection data={getBlock(blocks, 'umalas-widgets.feature-section')} />
        <OfferSection data={getBlock(blocks, 'umalas-widgets.offer-section')} />
        <ConsultationSection data={getBlock(blocks, 'umalas-widgets.consultation-section')} formTranslations={formTranslations} />
        <TermsSection data={getBlock(blocks, 'umalas-widgets.terms-section')} />
        <AnnualSection data={getBlock(blocks, 'umalas-widgets.annual-section')} />
        <SystemSection data={getBlock(blocks, 'umalas-widgets.system-section')} />
        <LocationSection data={getBlock(blocks, 'umalas-widgets.location-section')} />
        <SurroundingSection data={getBlock(blocks, 'umalas-widgets.surrounding-section')} />
        <PurchaseSection data={getBlock(blocks, 'umalas-widgets.purchase-section')} />
        <DocumentsSection data={getBlock(blocks, 'umalas-widgets.documents-section')} />
        <QuestionSection data={getBlock(blocks, 'umalas-widgets.question-section')} formTranslations={formTranslations} />
      </main>
      <Footer
        data={getBlock(blocks, 'umalas-widgets.app-footer')}
        contactInfo={contactInfo}
        navigationLinks={navigationLinks}
      />

      {/* Dialogs */}
      <PresentationDialog
        data={getDialog(dialogs, 'umalas-dialogs.presentation-dialog')}
        formTranslations={formTranslations}
        isOpen={presentationOpen}
        onClose={() => setPresentationOpen(false)}
      />
      <ConsultationDialog
        data={getDialog(dialogs, 'umalas-dialogs.consultation-dialog')}
        formTranslations={formTranslations}
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
      />
    </>
  );
}
