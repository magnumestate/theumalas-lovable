import type { Metadata } from 'next';
import { LanguageProvider } from '@/lib/LanguageContext';
import './globals.css';

export const metadata: Metadata = {
  title: 'THE UMALAS SIGNATURE - an apartment complex in Bali',
  description: 'Discover exclusive investment properties for sale in Bali — from modern villas and beachfront residences to luxury resorts and profitable rental complexes.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          <div className="wrapper">
            {children}
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
