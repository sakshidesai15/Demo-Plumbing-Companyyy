import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { BUSINESS, REVIEWS } from '../config/business';

export const ReviewsSection: React.FC = () => {
  const [startIndex, setStartIndex] = useState(0);
  const pageSize = 3;
  const maxStart = REVIEWS.length - pageSize;

  const handlePrev = () => {
    setStartIndex((prev) => (prev <= 0 ? maxStart : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev >= maxStart ? 0 : prev + 1));
  };

  const visibleReviews = REVIEWS.slice(startIndex, startIndex + pageSize);

  return (
    <section id="reviews" className="bg-[#06294f] text-white py-16 lg:py-24">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Centered Header */}
        <div className="text-center max-w-[780px] mx-auto mb-10">
          <p className="font-display italic font-semibold text-[16px] uppercase tracking-[0.06em] text-[#7cd4e0] mb-2">
            5-Star Customer Feedback
          </p>
          <h2 className="text-white mb-4">
            Real Plumbing Service Reviews From Local Homeowners
          </h2>
          <p className="text-[16px] text-white/90 font-medium mb-2">
            Real customers. Real service. Real plumbing solutions.
          </p>
          <p className="text-[14.5px] text-[#dce6f5] leading-[1.6]">
            The reviews featured below are selected highlights from homeowners who trusted {BUSINESS.name} for clean, reliable repairs and replacements.
          </p>
        </div>

        {/* Review Summary Bar */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-10 pb-8 border-b border-white/15">
          <div className="flex items-center gap-1 text-[#f59e0b]" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-current" aria-hidden="true" />
            ))}
          </div>
          <span className="text-[14.5px] font-semibold text-white">
            4.9 Average Rating
          </span>
          <span className="text-white/40" aria-hidden="true">
            ·
          </span>
          <span className="text-[14px] text-[#dce6f5]">
            Verified Local Homeowner Reviews
          </span>
        </div>

        {/* 3-Card Carousel Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {visibleReviews.map((review) => (
            <article
              key={`${review.author}-${review.service}`}
              className="bg-white text-[#112337] rounded-[10px] p-6 sm:p-7 shadow-lg flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-0.5 text-[#f59e0b]" aria-label="5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-[#008ca0]/35" aria-hidden="true" />
                </div>
                <p className="text-[15px] text-[#333333] leading-[1.65] mb-6">
                  “{review.quote}”
                </p>
              </div>
              <div className="pt-4 border-t border-[#e5eaf3]">
                <p className="font-display font-bold text-[16px] text-[#133166]">
                  {review.author}
                </p>
                <p className="text-[13px] text-[#585e6a]">
                  {review.location} · {review.service}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Carousel Controls */}
        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous reviews"
            className="w-11 h-11 rounded-full border border-white/30 bg-white/10 text-white hover:bg-[#008ca0] hover:border-[#008ca0] transition-colors flex items-center justify-center"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            {Array.from({ length: maxStart + 1 }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setStartIndex(idx)}
                aria-label={`Show review group ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  startIndex === idx
                    ? 'w-7 bg-[#008ca0]'
                    : 'w-2.5 bg-white/35 hover:bg-white/60'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next reviews"
            className="w-11 h-11 rounded-full border border-white/30 bg-white/10 text-white hover:bg-[#008ca0] hover:border-[#008ca0] transition-colors flex items-center justify-center"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};
