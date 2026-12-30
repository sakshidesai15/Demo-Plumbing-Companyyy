import React, { useState, useRef, useEffect } from 'react';
import { Phone, Menu, X, Calendar, ChevronDown } from 'lucide-react';
import { BUSINESS, SERVICE_AREAS } from '../config/business';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  onOpenSchedule: (presetService?: string) => void;
}

interface MegaGroup {
  heading: string;
  items: string[];
}

interface NavEntry {
  id: string;
  label: string;
  href: string;
  tagline: string;
  groups: MegaGroup[];
}

const MEGA_NAV: NavEntry[] = [
  {
    id: 'services',
    label: 'Plumbing Services',
    href: '#services',
    tagline: 'PLUMBING SERVICES | Fix It NOW',
    groups: [
      {
        heading: 'Bathroom Plumbing',
        items: ['Toilet Services', 'Bathroom Faucets & Sinks', 'Tub & Shower Repairs', 'Bathroom Drain Cleaning'],
      },
      {
        heading: 'Kitchen Plumbing',
        items: ['Faucets & Sinks', 'Garbage Disposal Services', 'Kitchen Appliance Hookup', 'Kitchen Sink Drain Cleaning'],
      },
      {
        heading: 'Water Heater Services',
        items: ['Water Heater Repair', 'Tank Tune-Up', 'Tankless Repair', 'Tankless Tune-Up'],
      },
      {
        heading: 'Sump Pumps & Drains',
        items: ['Sump Pump Repair', 'Battery Backups', 'Main Drain Clearing', 'Hose Spigots'],
      },
    ],
  },
  {
    id: 'solutions',
    label: 'Plumbing Solutions',
    href: '#services',
    tagline: 'PLUMBING SOLUTIONS | Upgrade Your System',
    groups: [
      {
        heading: 'Sewer & Drain Solutions',
        items: ['Sewer Line Repairs', 'Trenchless Sewer Solutions', 'Sewer Line Replacement', 'Sewer Cleanout Additions'],
      },
      {
        heading: 'Repiping Solutions',
        items: ['Whole-Home Drain Repiping', 'Water Supply Repiping', 'Under-Slab Solutions', 'Backwater Valves'],
      },
      {
        heading: 'Water Heater Upgrades',
        items: ['Tankless Installation', 'High-Efficiency Tanks', 'Recirculation Pumps', 'Pressure Regulators'],
      },
      {
        heading: 'Gas & Water Quality',
        items: ['Gas Leak Repair', 'Water Softeners', 'Drinking Water Systems', 'Whole-Home Filtration'],
      },
    ],
  },
  {
    id: 'why',
    label: 'Why Choose Us?',
    href: '#why-choose-us',
    tagline: 'WHY CHOOSE US? | Real People. Real Service. 100% Local',
    groups: [
      {
        heading: 'About Our Company',
        items: ['Our Origin', 'Vision & Purpose', 'Values & Ethics', 'Why Choose Us?'],
      },
      {
        heading: 'Our Team & Lab',
        items: ['Field Team', 'Office Team', 'Training Lab', 'Technician Careers'],
      },
      {
        heading: 'Customer Trust',
        items: ['5-Star Reviews', 'Our Process', 'Clogs For Dogs', 'Guarantees'],
      },
    ],
  },
  {
    id: 'hub',
    label: 'Homeowner Hub',
    href: '#protection-plan',
    tagline: 'HOMEOWNER HUB | Welcome',
    groups: [
      {
        heading: 'Plan & Save',
        items: ['Membership Plan', 'Current Service Offers', '$69 Assessment', 'Free Second Look'],
      },
      {
        heading: 'Flexible Financing',
        items: ['GreenSky', 'GoodLeap', 'Service Finance', 'Utility Plans'],
      },
      {
        heading: 'Resources',
        items: ['Talk To Us', 'Common Questions', 'Brands We Install', 'Schedule Service'],
      },
    ],
  },
  {
    id: 'areas',
    label: 'Neighborhoods',
    href: '#service-areas',
    tagline: "NEIGHBORHOODS | We're Just Around The Corner!",
    groups: [
      {
        heading: 'Primary Service Zones',
        items: SERVICE_AREAS.slice(0, 4),
      },
      {
        heading: 'North & West',
        items: SERVICE_AREAS.slice(4, 8),
      },
      {
        heading: 'East & South',
        items: SERVICE_AREAS.slice(8, 12),
      },
    ],
  },
];

export const Header: React.FC<HeaderProps> = ({ onOpenSchedule }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const currentMega = MEGA_NAV.find((n) => n.id === activeMenu);

  return (
    <header
      ref={headerRef}
      className="w-full sticky top-0 z-50 bg-white shadow-sm"
      onMouseLeave={() => setActiveMenu(null)}
    >
      {/* Row 1: Exact #06294f Top Utility Bar (node 726dqyxlr50c) */}
      <div className="bg-[#06294f] text-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 h-[38px] flex items-center justify-end gap-5 sm:gap-7 text-[13.5px] font-medium">
          <a
            href="#contact"
            className="hidden sm:inline-block text-white/90 hover:text-[#7cd4e0] transition-colors whitespace-nowrap shrink-0"
          >
            Join Our Team
          </a>
          <a
            href="#financing"
            className="hidden sm:inline-block text-white/90 hover:text-[#7cd4e0] transition-colors whitespace-nowrap shrink-0"
          >
            Financing
          </a>
          <button
            type="button"
            onClick={() => onOpenSchedule()}
            className="inline-flex items-center gap-1.5 text-white hover:text-[#7cd4e0] transition-colors whitespace-nowrap shrink-0 font-semibold"
          >
            <Calendar className="w-3.5 h-3.5 text-[#7cd4e0]" aria-hidden="true" />
            Schedule Service
          </button>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-1.5 text-white font-bold hover:text-[#7cd4e0] transition-colors whitespace-nowrap shrink-0 tabular-nums"
          >
            <Phone className="w-3.5 h-3.5 text-[#7cd4e0]" aria-hidden="true" />
            Call {BUSINESS.phone}
          </a>
        </div>
      </div>

      {/* Row 2: Exact White Sticky Header with Mega-Menu Triggers (node 54gla1xwoh6b) */}
      <div className="bg-white border-b border-[#e5e7eb] relative">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 h-[78px] flex items-center justify-between gap-6">
          <a
            href="#top"
            className="flex items-center shrink-0"
            aria-label={`${BUSINESS.name} Home`}
          >
            <BrandLogo variant="light" />
          </a>

          {/* Desktop 5-Item Mega-Menu Bar */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-8"
          >
            {MEGA_NAV.map((item) => {
              const isOpen = activeMenu === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveMenu(item.id)}
                  onClick={() => setActiveMenu(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className={`inline-flex items-center gap-1 text-[14.5px] font-semibold transition-colors whitespace-nowrap shrink-0 py-7 border-b-2 ${
                    isOpen
                      ? 'text-[#0e407d] border-[#008ca0]'
                      : 'text-[#112337] border-transparent hover:text-[#0e407d] hover:border-[#008ca0]'
                  }`}
                >
                  {item.label}
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${
                      isOpen ? 'rotate-180 text-[#008ca0]' : 'text-[#585e6a]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </nav>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-[#e5e7eb] text-[#133166] hover:bg-[#f1f6ff] transition-colors"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mega-Menu Dropdown Panel */}
        {currentMega && (
          <div className="hidden lg:block absolute left-0 right-0 top-full bg-white border-b-4 border-[#008ca0] shadow-xl z-50">
            <div className="max-w-[1440px] mx-auto px-12 py-7">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#e5eaf3]">
                <p className="font-display font-extrabold text-[14px] tracking-[0.06em] uppercase text-[#0e407d]">
                  {currentMega.tagline}
                </p>
                <a
                  href={currentMega.href}
                  onClick={() => setActiveMenu(null)}
                  className="text-[13.5px] font-bold text-[#008ca0] hover:text-[#133166] transition-colors"
                >
                  Jump to Section →
                </a>
              </div>

              <div
                className={`grid gap-8 ${
                  currentMega.groups.length === 4 ? 'grid-cols-4' : 'grid-cols-3'
                }`}
              >
                {currentMega.groups.map((group) => (
                  <div key={group.heading}>
                    <h4 className="font-display font-bold text-[15px] text-[#133166] mb-3 pb-1.5 border-b border-[#f1f6ff]">
                      {group.heading}
                    </h4>
                    <ul className="space-y-2">
                      {group.items.map((label) => (
                        <li key={label}>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveMenu(null);
                              if (currentMega.id === 'areas') {
                                document
                                  .getElementById('service-areas')
                                  ?.scrollIntoView({ behavior: 'smooth' });
                              } else {
                                onOpenSchedule(label);
                              }
                            }}
                            className="text-[14px] text-[#333333] hover:text-[#008ca0] hover:translate-x-0.5 transition-all text-left w-full"
                          >
                            {label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-[#e5eaf3] shadow-lg max-h-[75vh] overflow-y-auto">
          <nav aria-label="Mobile navigation" className="px-4 py-4 flex flex-col gap-1">
            {MEGA_NAV.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-3 text-[15px] font-semibold text-[#112337] hover:bg-[#f1f6ff] hover:text-[#0e407d] rounded transition-colors border-b border-[#f1f6ff]"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenSchedule();
                }}
                className="btn-teal w-full py-3 text-[15px]"
              >
                Schedule Service Now
              </button>
              <a
                href={BUSINESS.phoneHref}
                className="btn-navy w-full py-3 text-[15px] text-center inline-flex items-center justify-center gap-2 tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                {BUSINESS.phone}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
