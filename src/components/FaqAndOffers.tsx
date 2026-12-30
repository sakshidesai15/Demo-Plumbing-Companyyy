import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Check,
} from 'lucide-react';
import { FAQ_ITEMS, SERVICE_OFFERS } from '../config/business';

interface FaqAndOffersProps {
  onOpenSchedule: (presetService?: string) => void;
}

export const FaqAndOffers: React.FC<FaqAndOffersProps> = ({
  onOpenSchedule,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [expandedOffers, setExpandedOffers] = useState<Record<string, boolean>>({});

  const toggleOffer = (id: string) => {
    setExpandedOffers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      {/* Section 13: FAQ on Oceanic Gradient with SINGLE White Card Container (node 2iv31fkmh4tb) */}
      <section
        className="py-14 lg:py-[60px]"
        style={{ backgroundImage: 'var(--bg-ocean-faq)' }}
      >
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="bg-white rounded-[10px] shadow-xl px-6 sm:px-10 lg:px-16 py-10 lg:py-14 max-w-[1220px] mx-auto">
            <div className="text-center max-w-[780px] mx-auto mb-10">
              <h2 className="text-[#133166] text-[28px] sm:text-[34px] lg:text-[38px] font-extrabold mb-3">
                Have Questions? We’re Here to Help.
              </h2>
              <p className="text-[16px] text-[#333333] leading-[1.65]">
                We’ve served thousands of homes across the metro. Here are some of the most common questions we hear (and the straight answers).
              </p>
            </div>

            {/* Clean hairline-divided accordion matching pp-accordion-button 2px border-top */}
            <div className="border-b-2 border-[#cccccc]/50">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.question}
                    className="border-t-2 border-[#cccccc]/50"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left hover:text-[#008ca0] transition-colors"
                    >
                      <span className="flex items-center gap-4">
                        <span className="w-11 h-11 rounded-full bg-[#f1f6ff] border border-[#e5eaf3] flex items-center justify-center shrink-0">
                          <HelpCircle
                            className="w-5 h-5 text-[#0e407d]"
                            aria-hidden="true"
                          />
                        </span>
                        <span className="font-display font-bold text-[17px] sm:text-[19px] text-[#133166] leading-snug">
                          {item.question}
                        </span>
                      </span>
                      {isOpen ? (
                        <ChevronUp
                          className="w-5 h-5 text-[#008ca0] shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <ChevronDown
                          className="w-5 h-5 text-[#585e6a] shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                    {isOpen && (
                      <div className="pb-6 pl-[3.75rem] pr-4 text-[15.5px] text-[#333333] leading-[1.7]">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 14: Offers on Oceanic Gradient with 2 Centered White Cards (node hv9pg6st1fij) */}
      <section
        id="offers"
        className="py-16 lg:py-20"
        style={{ backgroundImage: 'var(--bg-ocean-offers)' }}
      >
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-[820px] mx-auto mb-12 text-white">
            <h2 className="text-white text-[28px] sm:text-[34px] lg:text-[40px] font-extrabold mb-3">
              Current Plumbing Service Offers for Homeowners
            </h2>
            <p className="font-display italic font-semibold text-[18px] text-[#a5e3ec] mb-3">
              Simple, honest ways to get started — with clear options and no pressure.
            </p>
            <p className="text-[15.5px] text-white/90 leading-[1.6]">
              Plumbing problems don’t always come with a plan — and that’s okay. These everyday, evergreen offers are designed to help you get straight answers before committing to any work.
            </p>
          </div>

          {/* Exact centered 40% | 40% two-card row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-[1180px] mx-auto">
            {SERVICE_OFFERS.map((offer, idx) => {
              const isExpanded = Boolean(expandedOffers[offer.id]);
              const isAssessment = idx === 0;
              return (
                <article
                  key={offer.id}
                  className="bg-white rounded-[8px] shadow-xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {/* Wide Panoramic Coupon Banner Header matching scaled-panorama offer graphics */}
                    <div
                      className={`px-6 py-8 text-white flex items-center justify-between gap-4 ${
                        isAssessment
                          ? 'bg-gradient-to-r from-[#06294f] via-[#0e407d] to-[#008ca0]'
                          : 'bg-gradient-to-r from-[#037e8c] via-[#0e407d] to-[#133166]'
                      }`}
                    >
                      <div>
                        <p className="font-display italic font-semibold text-[13px] uppercase tracking-[0.08em] text-[#a5e3ec] mb-1">
                          {offer.badge}
                        </p>
                        <p className="font-display font-extrabold text-[22px] sm:text-[26px] leading-tight text-white">
                          {isAssessment ? 'Plumbing Assessment' : 'Second Look Evaluation'}
                        </p>
                      </div>
                      <div className="bg-white text-[#133166] rounded-[8px] px-4 py-3 text-center shrink-0 shadow-md">
                        <span className="font-display font-extrabold text-[28px] sm:text-[32px] leading-none block tabular-nums">
                          {isAssessment ? '$69' : 'FREE'}
                        </span>
                        <span className="text-[11px] font-bold uppercase tracking-wide text-[#008ca0]">
                          {isAssessment ? 'Everyday' : 'No Obligation'}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 sm:p-8">
                      <h3 className="text-[#133166] text-[22px] font-extrabold mb-3">
                        {offer.title}
                      </h3>
                      <p className="text-[15px] text-[#333333] leading-[1.65] mb-5">
                        {offer.description}
                      </p>

                      {/* Includes Accordion */}
                      <div className="border-t border-b border-[#e5eaf3] py-3 mb-5">
                        <button
                          type="button"
                          onClick={() => toggleOffer(offer.id)}
                          aria-expanded={isExpanded}
                          className="w-full flex items-center justify-between text-[14.5px] font-bold text-[#133166]"
                        >
                          <span>Includes:</span>
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded bg-[#f1f6ff] text-[#008ca0] text-[13px]">
                            {isExpanded ? 'Hide' : 'Expand'}
                            {isExpanded ? (
                              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                            )}
                          </span>
                        </button>
                        {isExpanded && (
                          <ul className="mt-3 space-y-2 pt-2 border-t border-[#f1f6ff]">
                            {offer.includes.map((line) => (
                              <li
                                key={line}
                                className="flex items-start gap-2.5 text-[14px] text-[#112337]"
                              >
                                <Check
                                  className="w-4 h-4 text-[#008ca0] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <span>{line}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <p className="text-[13.5px] font-bold text-[#133166] mb-1.5">
                        Offer Code: <span className="text-[#008ca0] font-semibold">{offer.code}</span>
                      </p>
                      <p className="text-[12.5px] text-[#585e6a] leading-[1.5] mb-4">
                        Disclaimer: {offer.disclaimer}
                      </p>
                      <p className="text-[13.5px] font-semibold text-[#0e407d]">
                        {offer.steps}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 sm:px-8 pb-7">
                    <button
                      type="button"
                      onClick={() => onOpenSchedule(offer.servicePreset)}
                      className="w-full bg-[#037e8c] hover:bg-[#008ca0] text-white font-display font-bold text-[15px] py-3.5 rounded-[4px] transition-colors"
                    >
                      {offer.ctaLabel}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
