import React from 'react';
import { MEDIA } from '../config/business';

interface HeroSectionProps {
  onOpenSchedule: (presetService?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenSchedule }) => {
  return (
    <section
      id="top"
      className="relative w-full min-h-[600px] sm:min-h-[660px] lg:min-h-[760px] flex items-center overflow-hidden bg-[#06294f]"
    >
      {/* Full-Bleed Hero Photograph */}
      <img
        src={MEDIA.hero}
        alt="Friendly uniformed plumber speaking with a homeowner in a clean modern kitchen"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center lg:object-[70%_center]"
      />

      {/* Exact left-to-right gradient from reference node cviou69jp0x5 */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(89deg, #000000 0%, rgba(0, 0, 0, 0.78) 38%, rgba(51, 51, 51, 0.2) 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-[60px] py-16 lg:py-24">
        <div className="max-w-[660px]">
          <h1 className="text-white mb-5 font-extrabold text-[36px] sm:text-[44px] lg:text-[50px] leading-[1.2] tracking-normal">
            Trusted Plumbing and Drain Services for Local Families
          </h1>

          <p className="font-display text-[20px] sm:text-[23px] font-bold text-white leading-[1.38] mb-5">
            Ready for peace of mind? Our plumbers and drain experts treat your home like family.
          </p>

          <p className="text-[16px] text-white/90 leading-[1.65] mb-9 max-w-[590px]">
            From leaks to clogs, our licensed company shows up ready to fix it right — no mess, no surprises. We leave your home comfortable, clean, and worry-free.
          </p>

          <button
            type="button"
            onClick={() => onOpenSchedule()}
            className="btn-teal px-9 py-4 text-[16px] font-bold shadow-lg whitespace-nowrap"
          >
            Schedule Service Now
          </button>
        </div>
      </div>
    </section>
  );
};
