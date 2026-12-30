import React from 'react';
import { Phone, Calendar, ArrowUp, Mail, MapPin, Clock } from 'lucide-react';
import { BUSINESS, FOOTER_COLUMNS, MEDIA } from '../config/business';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onOpenSchedule: (presetService?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenSchedule }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Section 18: Main Footer (matching node m4ntcu6rpkw3) */}
      <footer className="relative text-white overflow-hidden">
        <img
          src={MEDIA.fleetPanoramic}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ backgroundColor: 'var(--overlay-footer)' }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[50px] pt-12 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-[34%_16.5%_17.5%_16.8%_15.2%] gap-8 lg:gap-4">
            {/* Brand & Two-Location Column (34% width) */}
            <div className="space-y-5 lg:pr-6">
              <div>
                <BrandLogo variant="dark" />
                <p className="font-display font-bold text-[17px] text-[#7cd4e0] mt-2.5">
                  {BUSINESS.tagline}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px] text-[#dce6f5]">
                {BUSINESS.locations.map((loc) => (
                  <div
                    key={loc.name}
                    className="space-y-1.5 border-t border-white/20 pt-3"
                  >
                    <p className="font-display font-bold text-[14.5px] text-white">
                      {loc.name}
                    </p>
                    <p className="flex items-start gap-1.5 leading-snug">
                      <MapPin className="w-3.5 h-3.5 text-[#7cd4e0] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{loc.address}</span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-[#7cd4e0] shrink-0" aria-hidden="true" />
                      <a
                        href={loc.phoneHref}
                        className="text-white hover:text-[#7cd4e0] font-semibold tabular-nums"
                      >
                        {loc.phone}
                      </a>
                    </p>
                    <p className="flex items-center gap-1.5 text-[12px]">
                      <Clock className="w-3.5 h-3.5 text-[#7cd4e0] shrink-0" aria-hidden="true" />
                      <span>{loc.hours}</span>
                    </p>
                    <div className="pt-1 flex flex-wrap items-center gap-1.5 text-[12px]">
                      {BUSINESS.socialLinks.map((social, idx) => (
                        <React.Fragment key={social.label}>
                          <a
                            href={social.href}
                            className="text-[#7cd4e0] hover:text-white transition-colors"
                          >
                            {social.label}
                          </a>
                          {idx < BUSINESS.socialLinks.length - 1 && (
                            <span className="text-white/30" aria-hidden="true">
                              |
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <p className="flex items-center gap-2 text-[13px] text-[#dce6f5]">
                <Mail className="w-3.5 h-3.5 text-[#7cd4e0] shrink-0" aria-hidden="true" />
                <a href={BUSINESS.emailHref} className="hover:text-white transition-colors">
                  {BUSINESS.email}
                </a>
              </p>
            </div>

            {/* 4 Link Columns directly aligned in the exact 5-column grid */}
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h4 className="font-display font-bold text-[15.5px] text-white pb-2 mb-3.5 border-b border-white/20">
                  {column.title}
                </h4>
                <ul className="space-y-2 text-[13.5px]">
                  {column.links.map((label) => (
                    <li key={label}>
                      {label === 'Schedule Service' ? (
                        <button
                          type="button"
                          onClick={() => onOpenSchedule()}
                          className="text-[#dce6f5] hover:text-[#7cd4e0] transition-colors text-left"
                        >
                          {label}
                        </button>
                      ) : (
                        <a
                          href={
                            column.title === 'Homeowner Hub'
                              ? '#protection-plan'
                              : column.title === 'Why Choose Us?'
                              ? '#why-choose-us'
                              : '#services'
                          }
                          className="text-[#dce6f5] hover:text-[#7cd4e0] transition-colors"
                        >
                          {label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </footer>

      {/* Section 19: Bottom Copyright Bar (matching node xv76ahmocqgl #06294f) */}
      <div className="bg-[#06294f] text-white border-t border-white/15">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#dce6f5]">
          <p>
            © {BUSINESS.copyrightYear} {BUSINESS.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <a href="#contact" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <span className="text-white/30" aria-hidden="true">
              |
            </span>
            <a href="#contact" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <span className="text-white/30" aria-hidden="true">
              |
            </span>
            <a href="#contact" className="hover:text-white transition-colors">
              Licensing
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="ml-2 inline-flex items-center justify-center w-8 h-8 rounded bg-white/10 hover:bg-[#008ca0] text-white transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Section 20: Mobile Sticky Action Bar (56px height matching --fcta-height) */}
      <div
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex h-[56px] shadow-[0_-2px_12px_rgba(0,0,0,0.18)]"
        role="region"
        aria-label="Quick actions"
      >
        <a
          href={BUSINESS.phoneHref}
          className="flex-1 bg-[#123066] text-white font-display font-bold text-[15px] inline-flex items-center justify-center gap-2 border-r border-white/20"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          Call Now
        </a>
        <button
          type="button"
          onClick={() => onOpenSchedule()}
          className="flex-1 bg-[#037e8c] text-white font-display font-bold text-[15px] inline-flex items-center justify-center gap-2"
        >
          <Calendar className="w-4 h-4" aria-hidden="true" />
          Schedule Service
        </button>
      </div>
    </>
  );
};
