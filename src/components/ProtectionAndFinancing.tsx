import React from 'react';
import {
  Clock,
  Percent,
  ClipboardCheck,
  ShieldCheck,
  Award,
  Handshake,
} from 'lucide-react';
import {
  BUSINESS,
  PROTECTION_BENEFITS,
  FINANCING_PARTNERS,
} from '../config/business';

interface ProtectionAndFinancingProps {
  onOpenSchedule: (presetService?: string) => void;
}

const BENEFIT_ICONS = [
  Clock,
  Percent,
  ClipboardCheck,
  ShieldCheck,
  Award,
  Handshake,
];

export const ProtectionAndFinancing: React.FC<ProtectionAndFinancingProps> = ({
  onOpenSchedule,
}) => {
  return (
    <section
      id="protection-plan"
      className="text-white py-16 lg:py-24"
      style={{ backgroundImage: 'var(--bg-ocean-protect)' }}
    >
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-12 space-y-16 lg:space-y-20">
        {/* Top Row: Exact 50% / 50% split (node nc3sromziauw) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Left Text + Dual Teal Buttons */}
          <div>
            <h2 className="text-white text-[28px] sm:text-[34px] lg:text-[40px] font-extrabold leading-[1.24] mb-4">
              Is Your Plumbing Covered? Explore Our Home Protection Plan
            </h2>
            <p className="font-display italic font-semibold text-[18px] text-[#a5e3ec] mb-4">
              Trusted tradesmen protecting your home’s plumbing the right way.
            </p>
            <p className="text-[15.5px] text-white/90 leading-[1.68] mb-7">
              Protect the most important system in your home with the Plumbing Tradesman Home Assurance Protection Plan. Designed for homeowners who want peace of mind, priority response, and lasting warranties.
            </p>

            {/* Dual solid #008ca0 buttons matching reference node 3iyoktuxw86r */}
            <div className="flex flex-wrap items-center gap-4 mb-5">
              <button
                type="button"
                onClick={() => onOpenSchedule('Home Assurance Protection Plan')}
                className="bg-[#008ca0] hover:bg-[#f1f6ff] hover:text-[#133166] text-white font-display font-bold text-[15.5px] px-7 py-4 rounded-[4px] transition-colors"
              >
                Compare Plans
              </button>
              <a
                href={BUSINESS.phoneHref}
                className="bg-[#008ca0] hover:bg-[#f1f6ff] hover:text-[#133166] text-white font-display font-bold text-[15.5px] px-7 py-4 rounded-[4px] transition-colors"
              >
                Call To Learn More
              </a>
            </div>

            <p className="text-[14px] text-white/85">
              Join today and enjoy priority service, exclusive savings, and protection starting on your very first call.
            </p>
          </div>

          {/* Right 6-Item Infolist with SOLID WHITE Circular Icon Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {PROTECTION_BENEFITS.map((benefit, idx) => {
              const Icon = BENEFIT_ICONS[idx];
              return (
                <div key={benefit.title} className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-white text-[#0e407d] flex items-center justify-center shrink-0 shadow-md">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-white font-display font-bold text-[17px] leading-snug mb-1">
                      {benefit.title}
                    </h3>
                    <p className="text-[14px] text-white/88 leading-[1.5]">
                      {benefit.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Hairline Separator */}
        <div className="border-t border-white/20" />

        {/* Bottom Row: Exact 50% / 50% Financing Split */}
        <div
          id="financing"
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center"
        >
          <div>
            <h2 className="text-white text-[28px] sm:text-[34px] lg:text-[40px] font-extrabold leading-[1.24] mb-3">
              Flexible Financing. Because We Give Options, Never Ultimatums
            </h2>
            <p className="font-display italic font-semibold text-[18px] text-[#a5e3ec] mb-4">
              Plumbing Services Made Affordable
            </p>
            <p className="text-[15.5px] text-white/90 leading-[1.68] mb-6">
              {BUSINESS.name} partners with {FINANCING_PARTNERS.join(', ')} to make expert repairs and upgrades fit your household budget — with simple monthly options and fast decisions.
            </p>
            <button
              type="button"
              onClick={() => onOpenSchedule('Financing Options Inquiry')}
              className="btn-navy bg-[#06294f] hover:bg-[#008ca0] border-white/30 px-8 py-4 text-[15.5px]"
            >
              Apply For Financing Now
            </button>
          </div>

          {/* Prominent Brand Mark + Financing Partner Grid (matching inception-icon-large.png side) */}
          <div className="flex flex-col items-center justify-center">
            <div className="w-28 h-28 rounded-[22px] bg-white shadow-xl flex items-center justify-center mb-6">
              <svg
                width="68"
                height="68"
                viewBox="0 0 44 44"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M22 4C22 4 9 17.5 9 25.8C9 32.8 14.8 38.5 22 38.5C29.2 38.5 35 32.8 35 25.8C35 17.5 22 4 22 4Z"
                  fill="#0e407d"
                />
                <path
                  d="M22 13C22 13 15 20.8 15 26C15 29.9 18.1 33 22 33C25.9 33 29 29.9 29 26C29 20.8 22 13 22 13Z"
                  fill="#008ca0"
                />
                <path
                  d="M18.5 26.2C18.5 23.8 20 21.5 21.6 19.6"
                  stroke="#ffffff"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="grid grid-cols-2 gap-3 w-full max-w-[440px]">
              {FINANCING_PARTNERS.map((partner) => (
                <div
                  key={partner}
                  className="bg-white/12 border border-white/25 rounded-[6px] px-4 py-3 text-center font-display font-bold text-[15px] text-white"
                >
                  {partner}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
