'use client';

import { useState } from 'react';
import { Plus, Minus, Phone, Mail } from 'lucide-react';

const faqs = [
  {
    q: 'Do we need expensive enterprise AI licences to get started?',
    a: 'Usually not. Most UK SMEs start cleanly using tools they already pay for (such as Microsoft 365 Copilot or ChatGPT Business) plus lightweight API or MCP connectors. During your free AI review we tell you honestly which licences are worth paying for and what to skip.',
  },
  {
    q: 'How do you keep our business and customer data UK GDPR-safe?',
    a: 'We follow IT Boffins Ltd’s three rules: Private by design (commercial APIs with training opt-out and least-privilege access), Your team approves (draft-first human review before messages go out or records change), and Traceable activity. Before launch we document in writing what data goes to each provider, retention, and UK GDPR responsibilities.',
  },
  {
    q: 'Will you just plug ChatGPT into our business, or build proper workflows?',
    a: 'We pick the right tool for the job rather than bolting on a generic chatbot. That often means draft-only inbox triage, structured supplier PDF extraction into Xero draft bills, or narrow, permission-scoped MCP connectors that can read specific data without unrestricted write access.',
  },
  {
    q: 'How quickly can our first AI pilot or training go live?',
    a: 'Team AI crash courses can usually be booked within a week. A small, well-defined workflow pilot — such as triaging enquiries, chasing quotes, or extracting invoice details — typically reaches live testing within days to a couple of weeks depending on system access, approvals, and testing.',
  },
  {
    q: 'How does pricing, VAT, and notice work?',
    a: 'Published prices are indicative starting rates in GBP, exclusive of VAT. Before any paid work starts we provide a fixed written quotation valid for 30 days detailing build fees, ongoing support, and any third-party usage costs. Monthly support plans operate on 30 days’ notice (after any agreed pilot minimum term such as 3 months on the Managed AI Starter Package).',
  },
  {
    q: 'How does AI Boffins relate to IT Boffins?',
    a: 'AI Boffins is the dedicated AI consultancy, automation, and training division of IT Boffins Ltd (Company No. 12408554, Milton Keynes, Cyber Essentials certified). AI Boffins focuses purely on practical AI; if you also need a new website, bespoke web app, or everyday IT support, our parent team at itboffins.com handles that seamlessly.',
  },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  })),
};

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="py-20 md:py-28 bg-boffin-harbour border-b border-white/10"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Intro Column (Echoing IT Boffins) */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="eyebrow-mono">06 // COMMON QUESTIONS</div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-[-0.03em]">
              Straight answers<span className="text-boffin-tangerine">.</span>
            </h2>
            <p className="text-boffin-muted text-base sm:text-lg leading-relaxed">
              No sales fluff. If you have a specific technical, security, or UK GDPR question, call or email our Milton Keynes team directly.
            </p>

            <div className="pt-2 space-y-3 font-mono text-sm">
              <a
                href="tel:01908410917"
                className="flex items-center gap-3 text-white hover:text-boffin-tangerine transition-colors"
              >
                <Phone className="h-4 w-4 text-boffin-tangerine" />
                <span>01908 410917 (Mon–Fri, 09:00–17:30)</span>
              </a>
              <a
                href="mailto:info@aiboffins.co.uk"
                className="flex items-center gap-3 text-white hover:text-boffin-mint transition-colors"
              >
                <Mail className="h-4 w-4 text-boffin-mint" />
                <span>info@aiboffins.co.uk</span>
              </a>
            </div>
          </div>

          {/* Right Minimalist Accordion */}
          <div className="lg:col-span-7 border-t border-white/20 divide-y divide-white/15">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-start justify-between gap-4 text-left group"
                  >
                    <span className="font-display font-semibold text-lg sm:text-xl text-white group-hover:text-boffin-tangerine transition-colors">
                      {item.q}
                    </span>
                    <span className="flex-shrink-0 mt-1 text-boffin-tangerine">
                      {isOpen ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                    </span>
                  </button>

                  {isOpen && (
                    <p className="mt-3.5 text-sm sm:text-base text-boffin-muted leading-relaxed pr-8 animate-fade-in">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
