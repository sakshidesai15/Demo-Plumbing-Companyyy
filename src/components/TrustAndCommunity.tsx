import React from 'react';
import { Star, Shield, Wrench, Home, Play } from 'lucide-react';
import { BUSINESS, MEDIA, TRUST_REASONS } from '../config/business';
import type { VideoInfo } from './VideoModal';

interface TrustAndCommunityProps {
  onOpenSchedule: (presetService?: string) => void;
  onOpenVideo: (video: VideoInfo) => void;
}

const TRUST_ICONS = [Home, Wrench, Shield];

export const TrustAndCommunity: React.FC<TrustAndCommunityProps> = ({
  onOpenSchedule,
  onOpenVideo,
}) => {
  return (
    <>
      {/* Section 4: Real People. Real Service. 100% Local. (exact node hs8lvyr21jk5 layout) */}
      <section id="why-choose-us" className="bg-swoosh-subtle py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 space-y-14 lg:space-y-16">
          {/* Top Row: Truck Image LEFT | Intro + Review Badge Strip RIGHT */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-[10px] overflow-hidden shadow-lg border border-[#e5eaf3] bg-[#f1f6ff] aspect-[4/3]">
                <img
                  src={MEDIA.serviceVan}
                  alt="Clean white and navy blue plumbing service van parked in a residential driveway"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="text-[#133166] text-[30px] sm:text-[36px] lg:text-[42px] font-extrabold leading-[1.25] mb-4">
                Real People. Real Service. 100% Local.
              </h2>
              <p className="text-[16px] text-[#333333] leading-[1.68] mb-7 max-w-[700px]">
                {BUSINESS.name} is a locally owned plumbing team built on friendliness, integrity, and honest, no-pressure service. We provide expert residential repairs, replacements, and drain solutions backed by clear upfront pricing.
              </p>

              {/* Trust Badge Strip matching Trust-Badges-1600-Reviews.png */}
              <div className="inline-flex flex-wrap items-center gap-5 bg-white border border-[#e5eaf3] rounded-[10px] px-6 py-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#0e407d] text-white flex items-center justify-center font-display font-extrabold text-[15px]">
                    G
                  </div>
                  <div>
                    <div className="flex items-center gap-0.5 text-[#f59e0b]" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <p className="text-[13px] font-bold text-[#133166] tabular-nums">
                      1,600+ Five-Star Reviews
                    </p>
                  </div>
                </div>
                <div className="hidden sm:block h-9 w-px bg-[#e5eaf3]" aria-hidden="true" />
                <div className="text-[13px] text-[#585e6a]">
                  <p className="font-bold text-[#133166]">Licensed &amp; Insured</p>
                  <p>Locally Owned &amp; Operated</p>
                </div>
                <div className="hidden sm:block h-9 w-px bg-[#e5eaf3]" aria-hidden="true" />
                <a
                  href="#reviews"
                  className="text-[13.5px] font-bold text-[#008ca0] hover:text-[#133166] transition-colors whitespace-nowrap"
                >
                  See Reviews →
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Row: Why Homeowners Trust (3 items) LEFT | Video Thumbnail RIGHT */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pt-4">
            <div className="lg:col-span-7">
              <h3 className="text-[#133166] text-[24px] sm:text-[28px] font-extrabold mb-6">
                Why Homeowners Trust {BUSINESS.name}?
              </h3>

              <div className="space-y-5">
                {TRUST_REASONS.map((reason, idx) => {
                  const Icon = TRUST_ICONS[idx];
                  return (
                    <div key={reason.title} className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-[#f1f6ff] border border-[#e5eaf3] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-[#0e407d]" aria-hidden="true" />
                      </div>
                      <div>
                        <h4 className="text-[#133166] font-bold text-[18px] mb-1">
                          {reason.title}
                        </h4>
                        <p className="text-[15px] text-[#333333] leading-[1.6]">
                          {reason.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() =>
                  onOpenVideo({
                    title: `Why Choose ${BUSINESS.name}?`,
                    subtitle: 'Real People. Real Service. 100% Local.',
                    image: MEDIA.brandPromise,
                    summary:
                      'Meet our trained residential plumbing tradesmen and learn how we protect your home with upfront flat-rate options, spotless cleanup, and lasting workmanship.',
                  })
                }
                aria-label="Play video: Why Choose Us"
                className="group relative w-full block rounded-[10px] overflow-hidden shadow-lg border-2 border-white aspect-video bg-[#06294f] text-left"
              >
                <img
                  src={MEDIA.brandPromise}
                  alt={`Play video: Why Choose ${BUSINESS.name}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-[#06294f]/30 group-hover:bg-[#06294f]/20 transition-colors flex items-center justify-center">
                  <span className="w-16 h-16 rounded-full bg-[#008ca0] group-hover:bg-[#1baac0] text-white flex items-center justify-center shadow-xl transition-colors">
                    <Play className="w-7 h-7 fill-current ml-1" aria-hidden="true" />
                  </span>
                </div>
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#06294f]/85 to-transparent px-4 py-3 text-white">
                  <p className="font-display font-bold text-[14.5px]">
                    Watch: Why Choose {BUSINESS.shortName}?
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Clogs For Dogs — Exact 30% / 70% split (node r3vqdgs642p9) */}
      <section className="py-20 lg:py-[100px] bg-white border-t border-[#e5eaf3]">
        <div className="max-w-[1256px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Exact ~30% Left Video Thumbnail */}
            <div className="md:col-span-4">
              <button
                type="button"
                onClick={() =>
                  onOpenVideo({
                    title: 'Clogs For Dogs — Community Initiative',
                    subtitle: 'Clear a Clog. Feed a Dog. Help Local Shelters.',
                    image: MEDIA.communityDog,
                    summary:
                      'Every drain clearing helps support food, shelter, and veterinary care for local rescue dogs. Book a drain clearing today and make a difference right in our community.',
                  })
                }
                aria-label="Play video: Clogs For Dogs"
                className="group relative w-full block rounded-[10px] overflow-hidden shadow-lg aspect-[4/3] bg-[#06294f]"
              >
                <img
                  src={MEDIA.communityDog}
                  alt="Friendly plumber petting a happy golden retriever dog inside a sunlit home"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-[#06294f]/25 group-hover:bg-[#06294f]/15 transition-colors flex items-center justify-center">
                  <span className="w-14 h-14 rounded-full bg-[#008ca0] group-hover:bg-[#1baac0] text-white flex items-center justify-center shadow-xl transition-colors">
                    <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            </div>

            {/* Exact ~70% Right Content */}
            <div className="md:col-span-8">
              <h2 className="text-[#133166] text-[28px] sm:text-[34px] lg:text-[38px] font-extrabold mb-4">
                Clear a Clog. Feed a Dog. Help Local Shelters.
              </h2>
              <p className="text-[16px] text-[#333333] leading-[1.68] mb-6">
                A clogged drain is never convenient, but fixing one can make a real difference. During our Clogs for Dogs campaign, every drain clearing service helps provide meals and support for rescue pets at local shelters.
              </p>
              <button
                type="button"
                onClick={() => onOpenSchedule('Drain Clearing (Clogs for Dogs)')}
                className="btn-navy px-7 py-3.5 text-[15px]"
              >
                Clogs For Dogs
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
