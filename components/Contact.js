'use client';

import { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Clock,
  Sparkles,
} from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: '',
    service: '',
    website: '', // Honeypot anti-bot trap (kept hidden from real users)
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [prefillBanner, setPrefillBanner] = useState('');

  // Listen for 1-click prefill events from Hero, Workflow Matcher, ROI Calculator, Services & Pricing
  useEffect(() => {
    const handlePrefill = (event) => {
      const detail = event.detail || {};
      setFormData((prev) => ({
        ...prev,
        service: detail.service || prev.service,
        message: detail.note ? detail.note : prev.message,
      }));
      if (detail.note) {
        setPrefillBanner('Pre-filled from your interactive selection — feel free to edit or add details below.');
      }
      setIsSubmitted(false);
      setErrorMessage('');
    };

    window.addEventListener('aiboffins:prefill', handlePrefill);
    return () => window.removeEventListener('aiboffins:prefill', handlePrefill);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send message');
      }

      setIsSubmitting(false);
      setIsSubmitted(true);
      setPrefillBanner('');
      setFormData({
        name: '',
        email: '',
        company: '',
        phone: '',
        message: '',
        service: '',
        website: '',
      });
    } catch (error) {
      console.error('Failed to send email:', error);
      setIsSubmitting(false);
      setErrorMessage(
        error.message ||
          'We could not send your message right now. Please email info@aiboffins.co.uk or call 01908 410917.'
      );
    }
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-boffin-deep border-b border-white/10 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-tech-dots opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7 space-y-4">
            <div className="eyebrow-mono">07 // BOOK YOUR FREE AI REVIEW</div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-[-0.03em]">
              What do you need help with<span className="text-boffin-tangerine">?</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-boffin-muted text-base sm:text-lg leading-relaxed">
              Send us a quick note about your team. We usually reply within one working day with a plain-English starting plan — no hard sell.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left 4 Cols: Direct Contact Plates */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-boffin-harbour border border-white/15 p-6 space-y-2 hover:border-boffin-tangerine/60 transition-colors">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-boffin-tangerine">
                <Phone className="h-4 w-4" />
                <span>DIRECT PHONE</span>
              </div>
              <a
                href="tel:01908410917"
                className="block font-display font-bold text-2xl text-white hover:text-boffin-tangerine transition-colors"
              >
                01908 410917
              </a>
              <p className="font-mono text-xs text-boffin-muted">Mon–Fri, 09:00–17:30 UK</p>
            </div>

            <div className="bg-boffin-harbour border border-white/15 p-6 space-y-2 hover:border-boffin-mint/60 transition-colors">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-boffin-mint">
                <Mail className="h-4 w-4" />
                <span>EMAIL STUDIO</span>
              </div>
              <a
                href="mailto:info@aiboffins.co.uk"
                className="block font-display font-bold text-xl text-white hover:text-boffin-mint transition-colors break-all"
              >
                info@aiboffins.co.uk
              </a>
              <p className="font-mono text-xs text-boffin-muted">Usually replies within 1 working day</p>
            </div>

            <div className="bg-boffin-harbour border border-white/15 p-6 space-y-2">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-boffin-cyan">
                <MapPin className="h-4 w-4" />
                <span>MILTON KEYNES STUDIO</span>
              </div>
              <div className="font-display font-bold text-lg text-white">
                Unit 20, Tanners Drive
              </div>
              <p className="text-sm text-boffin-muted">
                Blakelands, Milton Keynes, MK14 5BN
              </p>
              <p className="font-mono text-xs text-boffin-mint pt-1">
                Visits by appointment · Serving UK SMEs
              </p>
            </div>

            <div className="bg-boffin-void border border-white/15 p-5 space-y-2">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-boffin-mint">
                <Clock className="h-3.5 w-3.5" />
                <span>WHAT HAPPENS NEXT</span>
              </div>
              <p className="text-xs text-boffin-muted leading-relaxed">
                We review your workflow bottleneck and send back a clear 1-page starting recommendation — including which job to tackle first, indicative tools, fixed price and training needed.
              </p>
            </div>
          </div>

          {/* Right 8 Cols: Contact Console Form */}
          <div className="lg:col-span-8 hud-corners bg-boffin-harbour border border-white/20 shadow-boffin-orange-lg p-6 sm:p-8 lg:p-10">
            {isSubmitted ? (
              <div className="text-center py-12 space-y-5">
                <div className="w-16 h-16 bg-boffin-mint/15 border border-boffin-mint mx-auto flex items-center justify-center">
                  <CheckCircle2 className="h-8 w-8 text-boffin-mint" />
                </div>
                <div className="space-y-2">
                  <div className="font-mono text-xs uppercase tracking-[0.18em] text-boffin-mint">
                    TRANSMISSION RECEIVED
                  </div>
                  <h3 className="font-display font-bold text-3xl text-white">
                    Thanks — we&apos;ve got your enquiry<span className="text-boffin-tangerine">.</span>
                  </h3>
                  <p className="text-boffin-muted max-w-lg mx-auto">
                    Our Milton Keynes team will review your workflow challenge and usually reply within one working day with practical next steps.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="btn-boffin-outline text-sm mt-4"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Honeypot anti-spam trap (invisible to humans, catches automated bots) */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    type="text"
                    id="website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-4">
                  <h3 className="font-display font-bold text-2xl text-white">
                    Tell us about your team
                  </h3>
                  <span className="font-mono text-[11px] text-boffin-mint">
                    SECURED VIA PLUNK // NO SPAM
                  </span>
                </div>

                {prefillBanner && (
                  <div className="bg-boffin-mint/10 border border-boffin-mint/40 px-4 py-3 flex items-start gap-2.5 text-xs text-boffin-mint">
                    <Sparkles className="h-4 w-4 flex-shrink-0 mt-0.5" />
                    <span>{prefillBanner}</span>
                  </div>
                )}

                {errorMessage && (
                  <div className="bg-red-500/15 border border-red-400/50 px-4 py-3 flex items-start gap-2.5 text-sm text-red-200">
                    <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5 text-red-300" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block font-mono text-[11px] uppercase tracking-wider text-boffin-muted mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Alex Taylor"
                      required
                      className="w-full h-12 bg-boffin-void border border-white/20 px-4 text-sm text-white placeholder:text-boffin-muted/45 focus:outline-none focus:border-boffin-mint transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block font-mono text-[11px] uppercase tracking-wider text-boffin-muted mb-2"
                    >
                      Work Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="alex@company.co.uk"
                      required
                      className="w-full h-12 bg-boffin-void border border-white/20 px-4 text-sm text-white placeholder:text-boffin-muted/45 focus:outline-none focus:border-boffin-mint transition-colors"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="company"
                      className="block font-mono text-[11px] uppercase tracking-wider text-boffin-muted mb-2"
                    >
                      Company Name *
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder="Acme Services Ltd"
                      required
                      className="w-full h-12 bg-boffin-void border border-white/20 px-4 text-sm text-white placeholder:text-boffin-muted/45 focus:outline-none focus:border-boffin-mint transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block font-mono text-[11px] uppercase tracking-wider text-boffin-muted mb-2"
                    >
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="01908 000000"
                      className="w-full h-12 bg-boffin-void border border-white/20 px-4 text-sm text-white placeholder:text-boffin-muted/45 focus:outline-none focus:border-boffin-mint transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="block font-mono text-[11px] uppercase tracking-wider text-boffin-muted mb-2"
                  >
                    Which AI Service Interests You Most?
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full h-12 bg-boffin-void border border-white/20 px-4 text-sm leading-[3rem] text-white focus:outline-none focus:border-boffin-mint transition-colors"
                  >
                    <option value="">Select a service (optional)</option>
                    <option value="customer-enquiry">Customer Enquiry Assistant (From £59/mo)</option>
                    <option value="lead-follow-up">Lead &amp; Quote Follow-Up (From £79/mo)</option>
                    <option value="admin-documents">Admin &amp; Document Assistant (From £69/mo)</option>
                    <option value="ai-training">AI Consultancy &amp; Crash Course (From £360)</option>
                    <option value="starter-package">Managed AI Starter Package (£249/mo)</option>
                    <option value="consultation">Not sure — book a free AI review</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block font-mono text-[11px] uppercase tracking-wider text-boffin-muted mb-2"
                  >
                    Tell Us About Your Team&apos;s Challenges *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Where do leads, quotes, emails or admin slow your team down? How many people are on the team?"
                    required
                    className="w-full bg-boffin-void border border-white/20 p-4 text-sm text-white placeholder:text-boffin-muted/45 focus:outline-none focus:border-boffin-mint transition-colors resize-y"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-boffin-primary w-full justify-center py-4 text-base disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span className="inline-flex items-center gap-2">
                      <span className="animate-spin rounded-full h-4 w-4 border-2 border-boffin-tangerine-ink border-t-transparent" />
                      Sending Enquiry...
                    </span>
                  ) : (
                    <>
                      <span>Send Message &amp; Request Free AI Review</span>
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>

                <p className="font-mono text-[11px] text-boffin-muted/75 text-center">
                  By submitting this form, you acknowledge our{' '}
                  <a href="/privacy" className="text-white underline hover:text-boffin-tangerine">
                    Privacy Notice
                  </a>
                  . Please do not include passwords or sensitive personal records.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
