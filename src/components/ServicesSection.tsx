import React from 'react';
import {
  Droplets,
  Wrench,
  Flame,
  Gauge,
  Play,
} from 'lucide-react';
import {
  BUSINESS,
  MEDIA,
  SERVICE_CATEGORIES,
} from '../config/business';
import type { VideoInfo } from './VideoModal';

interface ServicesSectionProps {
  onOpenSchedule: (presetService?: string) => void;
  onOpenVideo: (video: VideoInfo) => void;
}

const CATEGORY_CONFIG = [
  {
    image: MEDIA.plumbingCare,
    icon: Wrench,
    tint: 'from-[#0e407d]/70 to-[#133166]/40',
  },
  {
    image: MEDIA.hero,
    icon: Droplets,
    tint: 'from-[#008ca0]/70 to-[#06294f]/45',
  },
  {
    image: MEDIA.brandPromise,
    icon: Flame,
    tint: 'from-[#133166]/72 to-[#0e407d]/40',
  },
  {
    image: MEDIA.serviceVan,
    icon: Gauge,
    tint: 'from-[#037e8c]/70 to-[#133166]/45',
  },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onOpenSchedule,
  onOpenVideo,
}) => {
  return (
    <>
      {/* Section 6: Exact 4-Column Side-by-Side Services Row (node ab7412h6r39c) */}
      <section
        id="services"
        className="py-16 lg:py-20 bg-[#f1f6ff]/50 border-t border-[#e5eaf3]"
      >
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-[820px] mx-auto mb-12">
            <h2 className="text-[#133166] text-[28px] sm:text-[34px] lg:text-[40px] font-extrabold mb-4">
              Plumbing Care, Maintenance, Upgrades, and Solutions
            </h2>
            <p className="text-[16px] text-[#333333] leading-[1.65]">
              Your home’s plumbing deserves more than quick fixes — it deserves thoughtful care and long-lasting solutions. From preventive maintenance to full upgrades, choose a service below.
            </p>
          </div>

          {/* 4-column 25% × 4 layout matching reference */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 mb-10">
            {SERVICE_CATEGORIES.map((category, idx) => {
              const cfg = CATEGORY_CONFIG[idx];
              const Icon = cfg.icon;
              return (
                <div
                  key={category.id}
                  className="bg-white border border-[#e5eaf3] rounded-[8px] overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
                >
                  {/* 2:1 Panoramic Card Image Header (matching image33/16/15 1024x512) */}
                  <div className="relative aspect-[2/1] bg-[#0e407d] overflow-hidden">
                    <img
                      src={cfg.image}
                      alt={category.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-t ${cfg.tint} flex items-end p-4`}
                    >
                      <span className="w-10 h-10 rounded-full bg-white text-[#0e407d] flex items-center justify-center shadow-md">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="text-[#133166] text-[20px] font-extrabold mb-1.5">
                      {category.title === 'Pumps & Water Quality' ? 'Pumps' : category.title}
                    </h3>
                    <p className="text-[13.5px] text-[#585e6a] leading-[1.45] mb-4">
                      {category.subtitle}
                    </p>

                    {/* 2-col #f1f6ff bordered service buttons (matching node d64wi29psblo) */}
                    <div className="grid grid-cols-2 gap-2 mt-auto">
                      {category.links.map((serviceName) => (
                        <button
                          key={serviceName}
                          type="button"
                          onClick={() => onOpenSchedule(serviceName)}
                          className="btn-service-link px-2.5 py-2.5 text-center text-[12.5px] font-medium leading-tight"
                        >
                          {serviceName}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <button
              type="button"
              onClick={() => onOpenSchedule('General Plumbing Service')}
              className="btn-navy px-9 py-3.5 text-[15.5px]"
            >
              View All Our Services
            </button>
          </div>
        </div>
      </section>

      {/* Section 7: Our Brand Promise — Exact 27.6% / 72.4% Split (node iatcpx2jl6gh) */}
      <section className="py-20 lg:py-[100px] bg-white border-t border-[#e5eaf3]">
        <div className="max-w-[1574px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* Exact ~28% Left Video Thumbnail */}
            <div className="md:col-span-4 lg:col-span-4">
              <button
                type="button"
                onClick={() =>
                  onOpenVideo({
                    title: 'Built on Trust. Backed by Care.',
                    subtitle: 'Our Brand Promise',
                    image: MEDIA.plumbingCare,
                    summary:
                      'From the first phone call to the final walkthrough, we give you clear flat-rate options and honest advice — never pressure or surprises.',
                  })
                }
                aria-label="Play video: Built on Trust. Backed by Care."
                className="group relative w-full block rounded-[10px] overflow-hidden shadow-lg aspect-[4/3] bg-[#06294f]"
              >
                <img
                  src={MEDIA.plumbingCare}
                  alt="Plumber carefully servicing gleaming chrome piping under a clean vanity"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-[#06294f]/28 group-hover:bg-[#06294f]/18 transition-colors flex items-center justify-center">
                  <span className="w-16 h-16 rounded-full bg-[#008ca0] group-hover:bg-[#1baac0] text-white flex items-center justify-center shadow-xl transition-colors">
                    <Play className="w-7 h-7 fill-current ml-1" aria-hidden="true" />
                  </span>
                </div>
              </button>
            </div>

            {/* Exact ~72% Right Copy */}
            <div className="md:col-span-8 lg:col-span-8">
              <p className="section-kicker mb-2">Our Brand Promise</p>
              <h2 className="text-[#133166] text-[30px] sm:text-[36px] lg:text-[42px] font-extrabold leading-[1.2] mb-5">
                Built on Trust.
                <br />
                Backed by Care.
              </h2>
              <p className="text-[16.5px] text-[#333333] leading-[1.7] max-w-[740px]">
                At {BUSINESS.name}, we know your plumbing system is one of the most important parts of your home. That is why we take the time to give you clear options and honest advice — so you always feel informed, respected, and protected.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Full-Width Panoramic Fleet Banner (node lpkcobrfn32t) */}
      <section className="relative w-full h-[260px] sm:h-[340px] lg:h-[400px] overflow-hidden bg-[#06294f]">
        <img
          src={MEDIA.fleetPanoramic}
          alt="Fleet of white and navy blue plumbing service vans lined up in front of the local shop"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06294f]/70 via-[#06294f]/20 to-transparent flex items-end justify-center pb-8 lg:pb-12">
          <h2 className="text-white text-[26px] sm:text-[34px] lg:text-[42px] font-extrabold text-center px-4 drop-shadow">
            Real People. Real Service. 100% Local
          </h2>
        </div>
      </section>
    </>
  );
};
