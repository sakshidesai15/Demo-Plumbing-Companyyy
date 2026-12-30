import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { BUSINESS, MEDIA, SERVICE_AREAS } from '../config/business';

interface ContactAndAreasProps {
  onOpenSchedule: (presetService?: string) => void;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  phone: '',
  service: 'General Plumbing Repair',
  message: '',
};

export const ContactAndAreas: React.FC<ContactAndAreasProps> = ({
  onOpenSchedule,
}) => {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!form.message.trim()) next.message = 'Please briefly describe how we can help.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <>
      {/* Section 15: Get in Touch With Us (matching node trmbcwnzjh8o) */}
      <section
        id="contact"
        className="py-16 lg:py-24 bg-white border-t border-[#e5eaf3]"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Info Column */}
            <div className="lg:col-span-5">
              <p className="section-kicker mb-2">Get in Touch With Us</p>
              <h2 className="text-[#133166] mb-4">
                Have more plumbing questions?
              </h2>
              <p className="font-display text-[20px] font-bold text-[#0e407d] mb-4">
                Let’s talk. We’ve got the answers.
              </p>
              <p className="text-[15.5px] text-[#333333] leading-[1.68] mb-8">
                Perfect for sending details, notes, or after-hours questions. Every message is reviewed and answered promptly by our local office team — a real person, never an automated menu.
              </p>

              <div className="space-y-4 bg-[#f1f6ff] border border-[#e5eaf3] rounded-[10px] p-6">
                <a
                  href={BUSINESS.phoneHref}
                  className="flex items-start gap-3.5 text-[#112337] hover:text-[#008ca0] transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#0e407d] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-[12.5px] font-semibold uppercase tracking-wide text-[#585e6a]">
                      Phone
                    </p>
                    <p className="font-display font-bold text-[17px] tabular-nums">
                      {BUSINESS.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={BUSINESS.emailHref}
                  className="flex items-start gap-3.5 text-[#112337] hover:text-[#008ca0] transition-colors"
                >
                  <Mail className="w-5 h-5 text-[#0e407d] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-[12.5px] font-semibold uppercase tracking-wide text-[#585e6a]">
                      Email
                    </p>
                    <p className="font-medium text-[15px]">{BUSINESS.email}</p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 text-[#112337]">
                  <MapPin className="w-5 h-5 text-[#0e407d] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-[12.5px] font-semibold uppercase tracking-wide text-[#585e6a]">
                      Office Address
                    </p>
                    <p className="font-medium text-[15px]">{BUSINESS.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 text-[#112337]">
                  <Clock className="w-5 h-5 text-[#0e407d] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-[12.5px] font-semibold uppercase tracking-wide text-[#585e6a]">
                      Hours
                    </p>
                    <p className="font-medium text-[15px]">{BUSINESS.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Contact Form Column */}
            <div className="lg:col-span-7 bg-white border border-[#e5eaf3] rounded-[12px] p-6 sm:p-8 lg:p-10 shadow-md">
              <h3 className="text-[#133166] text-[24px] font-extrabold mb-2">
                Contact Us
              </h3>
              <p className="text-[14.5px] text-[#585e6a] mb-6">
                Fill out the form below and our office team will get back to you promptly.
              </p>

              {submitted ? (
                <div className="bg-[#f1f6ff] border border-[#008ca0]/40 rounded-[8px] p-8 text-center">
                  <CheckCircle2
                    className="w-12 h-12 text-[#008ca0] mx-auto mb-3"
                    aria-hidden="true"
                  />
                  <h4 className="text-[#133166] text-[20px] font-bold mb-2">
                    Message Received — Thank You, {form.name.split(' ')[0]}!
                  </h4>
                  <p className="text-[15px] text-[#333333] mb-6">
                    Our office team has received your request regarding{' '}
                    <strong>{form.service}</strong> and will reach out to{' '}
                    <span className="tabular-nums font-medium">{form.phone}</span> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="btn-navy px-6 py-2.5 text-[14px]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[13.5px] font-semibold text-[#112337] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Jane Doe"
                        className="w-full rounded-[4px] border border-[#d1d5db] px-3.5 py-2.5 text-[15px] text-[#112337] focus:border-[#008ca0]"
                      />
                      {errors.name && (
                        <p className="text-[12.5px] text-[#c02b0a] mt-1">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-[13.5px] font-semibold text-[#112337] mb-1.5"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="(555) 123-4567"
                        className="w-full rounded-[4px] border border-[#d1d5db] px-3.5 py-2.5 text-[15px] text-[#112337] focus:border-[#008ca0]"
                      />
                      {errors.phone && (
                        <p className="text-[12.5px] text-[#c02b0a] mt-1">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[13.5px] font-semibold text-[#112337] mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full rounded-[4px] border border-[#d1d5db] px-3.5 py-2.5 text-[15px] text-[#112337] focus:border-[#008ca0]"
                      />
                      {errors.email && (
                        <p className="text-[12.5px] text-[#c02b0a] mt-1">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-[13.5px] font-semibold text-[#112337] mb-1.5"
                      >
                        Service Needed
                      </label>
                      <select
                        id="contact-service"
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="w-full rounded-[4px] border border-[#d1d5db] px-3.5 py-2.5 text-[15px] text-[#112337] bg-white focus:border-[#008ca0]"
                      >
                        <option>General Plumbing Repair</option>
                        <option>Drain Clearing / Sewer Issue</option>
                        <option>Water Heater Service or Upgrade</option>
                        <option>Sump Pump or Backup System</option>
                        <option>Leak Detection / Repiping</option>
                        <option>Home Assurance Membership</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[13.5px] font-semibold text-[#112337] mb-1.5"
                    >
                      How Can We Help? *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about your plumbing issue, preferred timing, or questions..."
                      className="w-full rounded-[4px] border border-[#d1d5db] px-3.5 py-2.5 text-[15px] text-[#112337] focus:border-[#008ca0]"
                    />
                    {errors.message && (
                      <p className="text-[12.5px] text-[#c02b0a] mt-1">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#037e8c] hover:bg-[#008ca0] text-white font-display font-bold text-[15.5px] px-9 py-3.5 rounded-[4px] transition-colors"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section 16: Service Areas — Exact 53.7% / 46.3% split (node eoulw13hz4fv) */}
      <section
        id="service-areas"
        className="relative py-16 lg:py-[75px] text-white overflow-hidden"
      >
        <img
          src={MEDIA.serviceVan}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ backgroundColor: 'rgba(14, 63, 124, 0.84)' }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center max-w-[820px] mx-auto mb-10">
            <h2 className="text-white text-[28px] sm:text-[34px] lg:text-[40px] font-extrabold mb-3">
              Local Plumbing Experts for {BUSINESS.serviceRegion}
            </h2>
            <p className="text-[16px] text-white/92 leading-[1.6]">
              {BUSINESS.name} serves the entire metro area with fast, clean, guaranteed plumbing from every neighborhood listed below.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left ~54%: Two-Column City Grid */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4">
              {SERVICE_AREAS.map((area) => (
                <div
                  key={area}
                  className="flex items-center gap-2.5 text-[15.5px] font-semibold text-white py-1.5 border-b border-white/20"
                >
                  <MapPin className="w-4 h-4 text-[#7cd4e0] shrink-0" aria-hidden="true" />
                  <span>{area}</span>
                </div>
              ))}
            </div>

            {/* Right ~46%: Service Hub Card */}
            <div className="lg:col-span-5 bg-white text-[#112337] rounded-[10px] p-7 sm:p-8 shadow-xl">
              <p className="section-kicker mb-1.5">Local Dispatch Hub</p>
              <h3 className="text-[#133166] text-[22px] font-extrabold mb-4">
                Same-Day Coverage Across Every Zone
              </h3>
              <div className="space-y-3 text-[15px] text-[#333333] mb-6">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#008ca0] shrink-0 mt-1" aria-hidden="true" />
                  <span>{BUSINESS.address}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#008ca0] shrink-0" aria-hidden="true" />
                  <span>{BUSINESS.hours}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#008ca0] shrink-0" aria-hidden="true" />
                  <a
                    href={BUSINESS.phoneHref}
                    className="font-bold text-[#133166] hover:text-[#008ca0] tabular-nums"
                  >
                    {BUSINESS.phone}
                  </a>
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenSchedule('Service Availability Check')}
                className="btn-teal w-full py-3.5 text-[15px]"
              >
                Check Same-Day Availability
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 17: Final Pre-Footer CTA Band (matching node uqwj3so7xi9b) */}
      <section className="relative py-20 lg:py-24 overflow-hidden">
        <img
          src={MEDIA.fleetPanoramic}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ backgroundColor: 'var(--overlay-cta-wash)' }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[920px] mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-[#133166] mb-3">
            Ready for Plumbing Service You Can Trust?
          </h2>
          <p className="font-display text-[20px] font-bold text-[#0e407d] mb-4">
            Fast service. Clear options. Real tradesmen you can trust.
          </p>
          <p className="text-[16px] text-[#1f2937] leading-[1.65] mb-8 max-w-[720px] mx-auto">
            Whether it’s a leaky faucet, clogged drain, or major replacement, our licensed pros at {BUSINESS.name} are standing by to help.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
            <button
              type="button"
              onClick={() => onOpenSchedule()}
              className="btn-teal px-9 py-4 text-[16px] shadow-md"
            >
              Schedule Service
            </button>
            <a
              href={BUSINESS.phoneHref}
              className="btn-navy px-9 py-4 text-[16px] inline-flex items-center gap-2 tabular-nums shadow-md"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              Call {BUSINESS.phone}
            </a>
          </div>

          <a
            href="#protection-plan"
            className="inline-block text-[14.5px] font-semibold text-[#0e407d] hover:text-[#008ca0] underline underline-offset-4 transition-colors"
          >
            Join the Home Assurance Protection Plan
          </a>
        </div>
      </section>
    </>
  );
};
