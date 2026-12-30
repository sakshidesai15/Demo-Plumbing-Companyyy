import React, { useEffect } from 'react';
import { X, Phone } from 'lucide-react';
import { BUSINESS } from '../config/business';

export interface VideoInfo {
  title: string;
  subtitle: string;
  image: string;
  summary: string;
}

interface VideoModalProps {
  video: VideoInfo | null;
  onClose: () => void;
  onSchedule: (preset?: string) => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({
  video,
  onClose,
  onSchedule,
}) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (video) window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [video, onClose]);

  if (!video) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#06294f]/80 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onClick={onClose}
    >
      <div
        className="w-full max-w-[760px] bg-white rounded-[10px] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#06294f] text-white px-5 py-3.5 flex items-center justify-between gap-4">
          <h3 className="font-display font-bold text-[18px] text-white truncate">
            {video.title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video preview"
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="relative aspect-video bg-[#06294f]">
          <img
            src={video.image}
            alt={video.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06294f]/90 via-[#06294f]/35 to-transparent flex flex-col justify-end p-6 text-white">
            <p className="font-display italic font-semibold text-[13px] uppercase tracking-[0.06em] text-[#7cd4e0] mb-1">
              {video.subtitle}
            </p>
            <p className="text-[15px] text-white/95 max-w-[600px] leading-[1.6]">
              {video.summary}
            </p>
          </div>
        </div>

        <div className="px-6 py-4 bg-[#f1f6ff] flex flex-wrap items-center justify-between gap-3">
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2 font-display font-bold text-[14.5px] text-[#133166] hover:text-[#008ca0] tabular-nums"
          >
            <Phone className="w-4 h-4 text-[#008ca0]" aria-hidden="true" />
            Call {BUSINESS.phone}
          </a>
          <button
            type="button"
            onClick={() => {
              onClose();
              onSchedule(video.title);
            }}
            className="btn-teal px-5 py-2.5 text-[14px]"
          >
            Schedule Service Now
          </button>
        </div>
      </div>
    </div>
  );
};
