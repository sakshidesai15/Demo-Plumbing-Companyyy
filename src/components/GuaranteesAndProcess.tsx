import React from 'react';
import {
  ShieldCheck,
  Award,
  BadgeCheck,
  ThumbsUp,
  PhoneCall,
  Clock,
  CalendarCheck,
  Calendar,
  DollarSign,
  CreditCard,
  Tag,
  Percent,
  MessageSquare,
  SlidersHorizontal,
  BookOpen,
  HeartHandshake,
  Phone,
  SearchCheck,
  Wrench,
  Shield,
} from 'lucide-react';
import { GUARANTEE_COLUMNS, PROCESS_STEPS } from '../config/business';

const GUARANTEE_ICON_MATRIX = [
  [Award, ShieldCheck, BadgeCheck, ThumbsUp],
  [PhoneCall, Clock, CalendarCheck, Calendar],
  [DollarSign, CreditCard, Tag, Percent],
  [MessageSquare, SlidersHorizontal, BookOpen, HeartHandshake],
];

const STEP_ICONS = [Phone, SearchCheck, Wrench, Shield];

export const GuaranteesAndProcess: React.FC = () => {
  return (
    <>
      {/* Section 9: 4-Column Guarantees Band (matching node dgcb9oz6le87) */}
      <section
        className="py-16 lg:py-20 text-white"
        style={{ backgroundImage: 'var(--overlay-guarantees)' }}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {GUARANTEE_COLUMNS.map((column, colIdx) => (
              <div
                key={column.title}
                className="bg-white/[0.06] border border-white/15 rounded-[10px] p-6"
              >
                <h3 className="text-white text-[19px] font-bold pb-3 mb-4 border-b border-white/20 text-center">
                  {column.title}
                </h3>
                <ul className="space-y-3.5">
                  {column.items.map((item, itemIdx) => {
                    const Icon = GUARANTEE_ICON_MATRIX[colIdx][itemIdx];
                    return (
                      <li key={item} className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-[#008ca0]/25 border border-[#7cd4e0]/40 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 text-[#7cd4e0]" aria-hidden="true" />
                        </div>
                        <span className="text-[14px] font-medium text-white/95 leading-snug">
                          {item}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 10: 4-Step Process (matching node rgo2mtcv31qx) */}
      <section id="process" className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-[780px] mx-auto mb-12 lg:mb-16">
            <p className="section-kicker mb-2">How It Works</p>
            <h2 className="text-[#133166] mb-4">
              Ready to See How We Work? Our Process Puts You First.
            </h2>
            <p className="text-[16px] text-[#333333] leading-[1.65]">
              We make plumbing stress-free with straightforward steps, honest advice, and dependable service from start to finish.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {PROCESS_STEPS.map((step, idx) => {
              const Icon = STEP_ICONS[idx];
              return (
                <div
                  key={step.step}
                  className="bg-[#f1f6ff]/55 border border-[#e5eaf3] rounded-[10px] p-6 flex flex-col items-center text-center relative"
                >
                  {/* Circular Step Emblem */}
                  <div className="w-20 h-20 rounded-full bg-white border-4 border-[#008ca0] shadow-md flex flex-col items-center justify-center mb-5 shrink-0">
                    <Icon className="w-7 h-7 text-[#0e407d]" aria-hidden="true" />
                  </div>

                  <p className="font-display text-[13px] font-bold uppercase tracking-[0.08em] text-[#008ca0] mb-1.5">
                    | {step.step}
                  </p>
                  <h3 className="text-[#133166] text-[18px] font-bold leading-snug mb-3">
                    {step.title}
                  </h3>
                  <p className="text-[14.5px] text-[#585e6a] leading-[1.6]">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
