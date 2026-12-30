'use client';

import { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Bot,
  Check,
  FileText,
  GraduationCap,
  Layers,
  Star,
} from 'lucide-react';

const services = [
  {
    key: 'customer-enquiry',
    code: '01',
    name: 'Customer Enquiry Assistant',
    shortName: 'Enquiries',
    description: 'AI-assisted FAQs, enquiry capture, booking prompts and live human handoff.',
    icon: Bot,
    basePrice: '£59',
    proPrice: '£119',
    setupFee: '£399',
    installTime: '1–2 days',
    features: [
      'Website enquiry assistant',
      'Up to 75 conversations / month',
      'FAQ & service-page grounding',
      'Lead capture email alerts',
      'Safe-use handover notes',
    ],
    proFeatures: [
      'Up to 300 conversations / month',
      'Custom quote intake forms',
      'WhatsApp or Facebook handoff',
      'Monthly conversation review',
      'Priority tweaks & Milton Keynes support',
      'Expanded knowledge sources',
    ],
  },
  {
    key: 'lead-follow-up',
    code: '02',
    name: 'Lead & Quote Follow-Up',
    shortName: 'Follow-Up',
    description: 'Automated chasers for quotes, warm leads and slow sales admin.',
    icon: BarChart3,
    basePrice: '£79',
    proPrice: '£149',
    setupFee: '£499',
    installTime: '2–5 days',
    features: [
      'One lead source connected',
      'Quote chaser email sequence',
      'CRM pipeline tidy-up',
      'AI follow-up draft templates',
      'Weekly missed-lead summary',
    ],
    proFeatures: [
      'Multiple lead sources & Xero/CRM hooks',
      'Custom CRM deal stages',
      'Live sales visibility dashboard',
      'Proposal & reply template pack',
      'Team workflow training',
      'Monthly optimisation check-in',
    ],
  },
  {
    key: 'admin-documents',
    code: '03',
    name: 'Admin & Document Assistant',
    shortName: 'Admin & Docs',
    description: 'Meeting notes, document summaries, forms and paperwork extraction.',
    icon: FileText,
    basePrice: '£69',
    proPrice: '£139',
    setupFee: '£449',
    installTime: '2–5 days',
    features: [
      'Meeting notes & action workflow',
      'Document summary templates',
      'Reusable team prompt library',
      'One core admin automation',
      'Team handover walkthrough',
    ],
    proFeatures: [
      'Three custom admin automations',
      'Supplier invoice or form extraction',
      'Microsoft 365 or Google Workspace setup',
      'Approval checkpoints & audit trail',
      'Department-specific prompt packs',
      'Monthly support & tuning slot',
    ],
  },
  {
    key: 'ai-training',
    code: '04',
    name: 'AI Consultancy & Crash Course',
    shortName: 'Training',
    description: 'Practical AI crash course and consultancy workshop for your whole team.',
    icon: GraduationCap,
    basePrice: '£360',
    proPrice: '£780',
    setupFee: '£0',
    installTime: '2 hours / half day',
    baseLabel: 'Crash Course',
    proLabel: 'Half-Day Workshop',
    features: [
      '2-hour live remote crash course',
      'Up to 8 team attendees',
      'ChatGPT & Microsoft Copilot essentials',
      'UK GDPR safe-use & data checklist',
      'Role prompt pack & 30-day plan',
    ],
    proFeatures: [
      'Half-day remote or Milton Keynes onsite',
      'Up to 20 team attendees',
      'Role-specific live business exercises',
      'AI workflow opportunity mapping',
      'Leadership Q&A & policy guidance',
      'Written 30-day action report',
    ],
  },
];

export default function Pricing() {
  const [selectedService, setSelectedService] = useState(0);
  const service = services[selectedService];
  const Icon = service.icon;
  const baseTitle = service.baseLabel || 'Base';
  const proTitle = service.proLabel || 'Pro';
  const isTraining = service.setupFee === '£0';

  const handleSelectPlan = (serviceKey, planLabel) => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('aiboffins:prefill', {
          detail: {
            service: serviceKey,
            note: `Interested in pricing for: ${planLabel}`,
          },
        })
      );
    }
  };

  return (
    <section
      id="pricing"
      className="py-20 md:py-28 bg-boffin-deep border-b border-white/10 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7 space-y-4">
            <div className="eyebrow-mono">03 // FIXED UPFRONT PRICING</div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-[-0.03em]">
              Practical AI help,{' '}
              <span className="text-boffin-mint">priced for UK SMEs</span>
              <span className="text-boffin-tangerine">.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-boffin-muted text-base sm:text-lg leading-relaxed">
              Clear indicative starting prices (exclusive of VAT) confirmed in a written fixed quote valid for 30 days before any work starts.
            </p>
          </div>
        </div>

        {/* Service Selector Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border border-white/20 bg-boffin-void mb-10">
          {services.map((s, idx) => {
            const TabIcon = s.icon;
            const active = selectedService === idx;
            return (
              <button
                key={s.key}
                type="button"
                onClick={() => setSelectedService(idx)}
                className={`px-4 py-4 text-left border-r border-b lg:border-b-0 border-white/15 last:border-r-0 transition-all flex items-center gap-3 ${
                  active
                    ? 'bg-boffin-tangerine text-boffin-tangerine-ink font-bold'
                    : 'text-boffin-muted hover:bg-boffin-harbour hover:text-white'
                }`}
              >
                <TabIcon className="h-5 w-5 flex-shrink-0" />
                <div className="min-w-0">
                  <div className="font-mono text-[10px] opacity-80">{s.code}</div>
                  <div className="text-sm font-semibold truncate">{s.shortName}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Tier Comparison Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-14">
          {/* Base Card */}
          <div className="bg-boffin-harbour/90 border border-white/20 p-7 sm:p-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-boffin-mint">
                    STARTER TIER // {baseTitle.toUpperCase()}
                  </span>
                  <h3 className="font-display font-bold text-2xl text-white mt-1">
                    {service.name}
                  </h3>
                </div>
                <div className="w-11 h-11 bg-boffin-void border border-white/20 flex items-center justify-center flex-shrink-0">
                  <Icon className="h-5 w-5 text-boffin-mint" />
                </div>
              </div>

              <p className="text-sm text-boffin-muted leading-relaxed">{service.description}</p>

              {/* Price Readout */}
              <div className="bg-boffin-void border border-white/15 p-5 flex items-end justify-between gap-4">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-boffin-muted">
                    {isTraining ? 'ONE-OFF SESSION' : 'MONTHLY SUPPORT'}
                  </div>
                  <div className="font-display font-bold text-4xl text-white mt-1">
                    {service.basePrice}
                    {!isTraining && (
                      <span className="font-mono text-sm font-normal text-boffin-muted">/mo</span>
                    )}
                  </div>
                </div>
                <div className="text-right font-mono">
                  {!isTraining && (
                    <div className="text-xs text-boffin-tangerine font-bold">
                      Setup: {service.setupFee}
                    </div>
                  )}
                  <div className="text-[11px] text-boffin-muted mt-0.5">
                    Lead time: {service.installTime}
                  </div>
                </div>
              </div>

              <ul className="space-y-3">
                {service.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-3 text-sm text-white/90">
                    <Check className="h-4 w-4 text-boffin-mint mt-0.5 flex-shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="/#contact"
              onClick={() => handleSelectPlan(service.key, `${service.name} (${baseTitle})`)}
              className="btn-boffin-outline w-full justify-center mt-8 py-3.5 text-sm font-semibold"
            >
              <span>Get Started with {baseTitle}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* Pro / Best Value Card */}
          <div className="hud-corners bg-boffin-sailor border-2 border-boffin-tangerine shadow-boffin-orange-lg p-7 sm:p-8 flex flex-col justify-between relative">
            <div className="absolute -top-3.5 right-6 bg-boffin-tangerine text-boffin-tangerine-ink px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
              <Star className="h-3.5 w-3.5 fill-current" />
              <span>Best Value</span>
            </div>

            <div className="space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-boffin-tangerine">
                    FULL SCOPE // {proTitle.toUpperCase()}
                  </span>
                  <h3 className="font-display font-bold text-2xl text-white mt-1">
                    {service.name}
                  </h3>
                </div>
                <div className="w-11 h-11 bg-boffin-tangerine/20 border border-boffin-tangerine flex items-center justify-center flex-shrink-0">
                  <Icon className="h-5 w-5 text-boffin-tangerine" />
                </div>
              </div>

              <p className="text-sm text-boffin-muted leading-relaxed">
                Expanded capacity, deeper integrations and ongoing optimisation for teams embedding AI properly.
              </p>

              {/* Price Readout */}
              <div className="bg-boffin-void border border-boffin-tangerine/40 p-5 flex items-end justify-between gap-4">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-boffin-muted">
                    {isTraining ? 'ONE-OFF WORKSHOP' : 'MONTHLY SUPPORT'}
                  </div>
                  <div className="font-display font-bold text-4xl text-white mt-1">
                    {service.proPrice}
                    {!isTraining && (
                      <span className="font-mono text-sm font-normal text-boffin-muted">/mo</span>
                    )}
                  </div>
                </div>
                <div className="text-right font-mono">
                  {!isTraining && (
                    <div className="text-xs text-boffin-mint font-bold">
                      Setup: {service.setupFee}
                    </div>
                  )}
                  <div className="text-[11px] text-boffin-muted mt-0.5">
                    Lead time: {service.installTime}
                  </div>
                </div>
              </div>

              <ul className="space-y-3">
                {service.proFeatures.map((feat) => (
                  <li key={feat} className="flex items-start gap-3 text-sm text-white">
                    <Check className="h-4 w-4 text-boffin-tangerine mt-0.5 flex-shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="/#contact"
              onClick={() => handleSelectPlan(service.key, `${service.name} (${proTitle})`)}
              className="btn-boffin-primary w-full justify-center mt-8 py-3.5 text-sm"
            >
              <span>Ask About {proTitle}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Managed AI Starter Package Spotlight */}
        <div className="bg-boffin-void border border-boffin-mint/45 shadow-boffin-mint-lg p-7 sm:p-10">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-boffin-mint">
                <Layers className="h-4 w-4" />
                <span>ALL-IN-ONE BUNDLE // MOST POPULAR FOR NEW TEAMS</span>
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                Managed AI Starter Package<span className="text-boffin-tangerine">.</span>
              </h3>
              <p className="text-boffin-muted text-base leading-relaxed">
                Combine a full team AI crash course, one complete enquiry, follow-up or admin workflow build, and 90 days of hands-on Milton Keynes optimisation and support.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-5 lg:border-l lg:border-white/15 lg:pl-8">
              <div className="lg:text-right">
                <div className="font-display font-bold text-4xl text-white">
                  £249<span className="font-mono text-base font-normal text-boffin-muted">/month + VAT</span>
                </div>
                <div className="font-mono text-xs text-boffin-tangerine mt-1">
                  Setup: £995 + VAT · Minimum term: 3 months
                </div>
              </div>

              <a
                href="/#contact"
                onClick={() =>
                  handleSelectPlan(
                    'starter-package',
                    'Managed AI Starter Package (£249/mo + £995 setup)'
                  )
                }
                className="btn-boffin-mint text-sm px-6 py-3.5 whitespace-nowrap"
              >
                <span>Ask About Starter Package</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Footnote Strip */}
        <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-2 font-mono text-[11px] uppercase tracking-wider text-boffin-muted/80">
          <span>[✓] All prices exclusive of VAT</span>
          <span>[✓] Handover training included</span>
          <span>[✓] UK GDPR-aware governance</span>
          <span>[✓] Fixed 30-day written quotes</span>
        </div>
      </div>
    </section>
  );
}
