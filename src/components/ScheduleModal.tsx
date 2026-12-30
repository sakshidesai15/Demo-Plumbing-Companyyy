import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Phone } from 'lucide-react';
import { BUSINESS } from '../config/business';

interface ScheduleModalProps {
  open: boolean;
  presetService: string;
  onClose: () => void;
}

export const ScheduleModal: React.FC<ScheduleModalProps> = ({
  open,
  presetService,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(presetService || 'General Plumbing Repair');
  const [preferredTime, setPreferredTime] = useState('Morning (7 AM – 12 PM)');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setService(presetService || 'General Plumbing Repair');
      setError('');
      setSubmitted(false);
    }
  }, [open, presetService]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, '').length < 7) {
      setError('Please enter your name and a valid phone number so we can confirm your visit.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#06294f]/70 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="schedule-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[540px] bg-white rounded-[12px] shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-[#133166] to-[#0e407d] text-white px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-[12.5px] font-display italic font-semibold uppercase tracking-[0.06em] text-[#7cd4e0] mb-1">
              {BUSINESS.name}
            </p>
            <h3 id="schedule-modal-title" className="text-[22px] font-extrabold text-white">
              Schedule Plumbing Service
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close scheduling dialog"
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="text-center py-6">
              <CheckCircle2
                className="w-12 h-12 text-[#008ca0] mx-auto mb-3"
                aria-hidden="true"
              />
              <h4 className="text-[#133166] text-[20px] font-bold mb-2">
                Request Confirmed!
              </h4>
              <p className="text-[15px] text-[#333333] leading-[1.6] mb-6">
                Thank you, <strong>{name}</strong>. We received your request for{' '}
                <strong>{service}</strong> ({preferredTime}). Our office team will call{' '}
                <span className="tabular-nums font-semibold">{phone}</span> to confirm your arrival window.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="btn-navy px-7 py-3 text-[15px]"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="bg-[#fff5f5] border border-[#c02b0a]/30 text-[#c02b0a] text-[13.5px] rounded-[4px] px-3.5 py-2.5">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-[13.5px] font-semibold text-[#112337] mb-1">
                  Service Requested
                </label>
                <input
                  type="text"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full rounded-[4px] border border-[#d1d5db] px-3.5 py-2.5 text-[14.5px] text-[#112337] bg-[#f1f6ff]/60"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[13.5px] font-semibold text-[#112337] mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Smith"
                    className="w-full rounded-[4px] border border-[#d1d5db] px-3.5 py-2.5 text-[14.5px] text-[#112337]"
                  />
                </div>
                <div>
                  <label className="block text-[13.5px] font-semibold text-[#112337] mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(555) 123-4567"
                    className="w-full rounded-[4px] border border-[#d1d5db] px-3.5 py-2.5 text-[14.5px] text-[#112337]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[13.5px] font-semibold text-[#112337] mb-1">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-[4px] border border-[#d1d5db] px-3.5 py-2.5 text-[14.5px] text-[#112337]"
                  />
                </div>
                <div>
                  <label className="block text-[13.5px] font-semibold text-[#112337] mb-1">
                    Preferred Window
                  </label>
                  <select
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full rounded-[4px] border border-[#d1d5db] px-3.5 py-2.5 text-[14.5px] text-[#112337] bg-white"
                  >
                    <option>Morning (7 AM – 12 PM)</option>
                    <option>Afternoon (12 PM – 5 PM)</option>
                    <option>Evening (5 PM – 8 PM)</option>
                    <option>First Available</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[13.5px] font-semibold text-[#112337] mb-1">
                  Brief Description
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Let us know what is going on with your plumbing..."
                  className="w-full rounded-[4px] border border-[#d1d5db] px-3.5 py-2.5 text-[14.5px] text-[#112337]"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3 items-center">
                <button
                  type="submit"
                  className="btn-teal w-full sm:flex-1 py-3.5 text-[15.5px]"
                >
                  Confirm Service Request
                </button>
                <a
                  href={BUSINESS.phoneHref}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-[4px] border border-[#e5eaf3] text-[#133166] font-display font-bold text-[14.5px] hover:bg-[#f1f6ff] transition-colors whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#008ca0]" aria-hidden="true" />
                  Call Instead
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
