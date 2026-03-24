import { strapiImage, formatPhone } from '@/lib/strapi';

interface FooterProps {
  data: any;
  contactInfo: any;
  navigationLinks: any[];
}

export function Footer({ data, contactInfo, navigationLinks }: FooterProps) {
  if (!data) return null;

  const footerLinks = navigationLinks.filter((l: any) => l.footerEnabled);

  return (
    <footer className="bg-[#1a1924] border-t border-white/10 py-12 md:py-16">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Logo + copyright */}
          <div>
            {data.logo && (
              <img
                src={strapiImage(data.logo.url)}
                alt="The Umalas Signature"
                className="h-16 w-auto mb-4"
              />
            )}
            <p className="text-white/30 text-xs">{data.copyrightText}</p>
            <a href="#" className="text-white/40 text-xs hover:text-umalas-gold transition-colors mt-2 inline-block">
              {data.privacyPolicyText}
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white/50 text-xs uppercase tracking-wider mb-4">
              {data.sectionsText}
            </h3>
            <nav className="space-y-2">
              {footerLinks.map((link: any) => (
                <a
                  key={link.id}
                  href={link.href}
                  className="block text-white/70 text-sm hover:text-umalas-gold transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="text-white/50 text-xs uppercase tracking-wider mb-4">
              {data.contactInfoText}
            </h3>
            <div className="space-y-3">
              {contactInfo?.phone && (
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="flex items-center gap-3 text-white/70 text-sm hover:text-umalas-gold transition-colors"
                >
                  {data.phoneIcon && (
                    <img src={strapiImage(data.phoneIcon.url)} alt="" className="w-5 h-5 opacity-60" />
                  )}
                  {formatPhone(contactInfo.phone)}
                </a>
              )}
              {contactInfo?.email && (
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="flex items-center gap-3 text-white/70 text-sm hover:text-umalas-gold transition-colors"
                >
                  {data.emailIcon && (
                    <img src={strapiImage(data.emailIcon.url)} alt="" className="w-5 h-5 opacity-60" />
                  )}
                  {contactInfo.email}
                </a>
              )}
              {contactInfo?.address && (
                <div className="flex items-start gap-3 text-white/50 text-xs">
                  {data.locationIcon && (
                    <img src={strapiImage(data.locationIcon.url)} alt="" className="w-5 h-5 opacity-60 flex-shrink-0 mt-0.5" />
                  )}
                  {contactInfo.address}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
