'use client';

import { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileText,
  GraduationCap,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
  Zap,
  Lock,
} from 'lucide-react';

const solutions = [
  {
    code: '01',
    tag: 'ENQUIRIES',
    serviceKey: 'customer-enquiry',
    icon: Bot,
    title: 'Customer Enquiry Assistant',
    description:
      'AI-assisted web chat, email triage, booking prompts, quote capture and clean human handoff for busy UK SMEs.',
    installTime: '1–2 days',
    timeSaved: 'Reduce missed enquiries',
    price: 'From £59/mo',
    setupNote: '+ £399 setup (excl. VAT)',
    features: [
      'Website FAQ & enquiry assistant trained on your services',
      'Lead capture & structured quote intake prompts',
      'Instant Outlook, Slack or CRM notification workflow',
      'Seamless human handoff for complex or urgent jobs',
      'UK GDPR-aware setup with private commercial endpoints',
    ],
    upgradeOptions: [
      'WhatsApp or Facebook Messenger integration',
      'Custom quote intake forms',
      'Monthly conversation review reports',
      'Expanded multi-page knowledge base',
    ],
    details: {
      howItWorks:
        'An isolated AI assistant is grounded strictly on your service pages, pricing guidance, coverage areas and FAQs. It handles first-line enquiries 24/7 and routes qualified leads straight to your inbox.',
      bullets: [
        {
          title: '24/7 Lead Capture',
          text: 'Qualifies enquiries after hours and weekends so warm prospects never bounce to a competitor.',
        },
        {
          title: 'Human Hand-off',
          text: 'Flags urgent or high-value enquiries immediately so your team takes over seamlessly.',
        },
      ],
      security:
        'Visitor data is handled under UK GDPR principles via isolated commercial APIs — customer conversations are never used to train public AI models.',
    },
  },
  {
    code: '02',
    tag: 'PIPELINE',
    serviceKey: 'lead-follow-up',
    icon: BarChart3,
    title: 'Lead & Quote Follow-Up',
    description:
      'Straightforward automations that stop quotes, enquiries and warm sales conversations slipping through the cracks.',
    installTime: '2–5 days',
    timeSaved: 'Win back warm leads',
    price: 'From £79/mo',
    setupNote: '+ £499 setup (excl. VAT)',
    features: [
      'Automated missed-lead & silent-quote alerts',
      'Friendly, non-robotic quote chaser sequences',
      'CRM pipeline tidy-up & clear deal stages',
      'AI-drafted personalised follow-up templates',
      'Weekly sales & pipeline activity digest',
    ],
    upgradeOptions: [
      'Xero & CRM API integrations',
      'Live sales pipeline dashboard',
      'Proposal & reply template packs',
      'Sales team coaching session',
    ],
    details: {
      howItWorks:
        'Lightweight automations monitor sent quotes and enquiries, drafting tailored follow-up messages at smart intervals (e.g. Day 2 & Day 7) for quick human review or automated sending.',
      bullets: [
        {
          title: 'Smart Follow-Up',
          text: 'Plain-English UK tone tailored to the prospect’s original quote rather than generic spam.',
        },
        {
          title: 'Pipeline Clarity',
          text: 'Moves deals cleanly through stages and highlights stale quotes before they go cold.',
        },
      ],
      security:
        'Integrations use scoped API tokens stored as encrypted server-side environment variables with full audit visibility.',
    },
  },
  {
    code: '03',
    tag: 'ADMIN & DOCS',
    serviceKey: 'admin-documents',
    icon: FileText,
    title: 'Admin & Document Assistant',
    description:
      'Draft-first inbox triage, meeting notes, document summaries, supplier PDF-to-Xero draft bills, and repetitive admin.',
    installTime: '2–5 days',
    timeSaved: 'Reclaim admin hours',
    price: 'From £69/mo',
    setupNote: '+ £449 setup (excl. VAT)',
    features: [
      'Shared inbox triage & reply drafts (M365 / Gmail)',
      'Automated meeting notes & owner action lists',
      'Supplier PDF & invoice extraction into Xero draft bills',
      'Permission-scoped API & MCP AI connectors',
      'Reusable department prompt & template library',
    ],
    upgradeOptions: [
      'Microsoft 365 Copilot or Google Workspace setup',
      'Multi-step approval & audit workflows',
      'Department-specific prompt libraries',
      'Xero / accounting handoff automation',
    ],
    details: {
      howItWorks:
        'Private internal workspaces configured with your company templates and tone of voice, turning messy transcripts, PDFs and field notes into structured deliverables in seconds.',
      bullets: [
        {
          title: 'Meeting Actions',
          text: 'Turns 45-minute calls into concise bullet actions and client recap drafts immediately.',
        },
        {
          title: 'Paperwork Extract',
          text: 'Reads supplier PDFs or field job sheets and formats clean structured rows for your office team.',
        },
      ],
      security:
        'Built inside commercial data-protected tenants so confidential client and financial files never leak outside your business.',
    },
  },
  {
    code: '04',
    tag: 'TRAINING',
    serviceKey: 'ai-training',
    icon: GraduationCap,
    title: 'AI Consultancy & Crash Course',
    description:
      'Hands-on ChatGPT & Copilot training and consultancy that shows your team what works, what to avoid and where to start.',
    installTime: '2 hrs / half day',
    timeSaved: 'Build team confidence',
    price: 'From £360',
    setupNote: 'Excl. VAT · up to 8–20 staff',
    features: [
      'Practical AI readiness & workflow review',
      'Live ChatGPT & Microsoft Copilot training',
      'Clear UK GDPR safe-use & data-safety rules',
      'Hands-on prompting using real SME business tasks',
      'Custom prompt pack & 30-day action plan',
    ],
    upgradeOptions: [
      'Director & leadership AI strategy session',
      'Department-specific workshops',
      'Bespoke internal AI safe-use policy',
      'Monthly AI office-hours support',
    ],
    details: {
      howItWorks:
        'We audit your daily workflows to spot the top 3 time-savers, then run an engaging live session where every attendee practices real prompts and leaves with a clear 30-day playbook.',
      bullets: [
        {
          title: 'Workflow Audit',
          text: 'Cuts through AI hype to pinpoint the highest-value tools worth paying for — and what to skip.',
        },
        {
          title: 'Safe-Use Confidence',
          text: 'Everyone learns how to verify AI outputs, spot hallucinations, and protect customer data.',
        },
      ],
      security:
        'Uses anonymised examples during training and equips staff with a clear Red / Amber / Green data checklist.',
    },
  },
];

const pillars = [
  {
    icon: Target,
    title: 'Clear Pain Points',
    text: 'Focused strictly on enquiries, follow-up, paperwork and practical team skills.',
  },
  {
    icon: Zap,
    title: 'Lean Architecture',
    text: 'Built around tools your team already uses — Microsoft 365, Google, Xero and your CRM.',
  },
  {
    icon: Users,
    title: 'Training Included',
    text: 'We hand over clear guides and train your staff so nobody is left guessing.',
  },
  {
    icon: ShieldCheck,
    title: 'Human Oversight',
    text: 'Practical UK GDPR guidance, quality checks and humans kept firmly in control.',
  },
];

export default function Solutions() {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const handlePrefill = (serviceKey, title) => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('aiboffins:prefill', {
          detail: {
            service: serviceKey,
            note: `I'd like to discuss "${title}" for our team.`,
          },
        })
      );
    }
  };

  return (
    <section
      id="solutions"
      className="py-20 md:py-28 bg-boffin-deep border-b border-white/10 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7 space-y-4">
            <div className="eyebrow-mono">01 // PRACTICAL AI CAPABILITIES</div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-[-0.03em]">
              Start with one useful workflow.{' '}
              <span className="text-boffin-mint">Train your team as you go</span>
              <span className="text-boffin-tangerine">.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-boffin-muted text-base sm:text-lg leading-relaxed">
              No bloated enterprise platforms. Four straightforward, fixed-price AI services designed around everyday UK SME bottlenecks.
            </p>
          </div>
        </div>

        {/* 2x2 Architectural Capability Plates */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 items-start">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            const isExpanded = expandedIndex === index;

            return (
              <div
                key={solution.code}
                className={`bg-boffin-harbour/85 border transition-all duration-200 flex flex-col justify-between ${
                  isExpanded
                    ? 'border-boffin-mint shadow-boffin-mint'
                    : 'border-white/15 hover:border-boffin-tangerine/70 hover:-translate-y-1'
                }`}
              >
                <div className="p-6 sm:p-8 space-y-6">
                  {/* Top Bar */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 bg-boffin-void border border-boffin-mint/40 flex items-center justify-center flex-shrink-0">
                        <Icon className="h-6 w-6 text-boffin-mint" />
                      </div>
                      <div>
                        <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-boffin-tangerine">
                          {solution.code} // {solution.tag}
                        </div>
                        <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                          {solution.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="text-boffin-muted text-sm sm:text-base leading-relaxed">
                    {solution.description}
                  </p>

                  {/* Telemetry Badges */}
                  <div className="flex flex-wrap gap-2 font-mono text-[11px]">
                    <span className="inline-flex items-center gap-1.5 bg-boffin-void border border-white/15 px-3 py-1 text-white">
                      <Clock className="h-3.5 w-3.5 text-boffin-tangerine" />
                      {solution.installTime}
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-boffin-mint/10 border border-boffin-mint/30 px-3 py-1 text-boffin-mint">
                      <TrendingUp className="h-3.5 w-3.5" />
                      {solution.timeSaved}
                    </span>
                  </div>

                  {/* Core Features */}
                  <div className="space-y-2.5 pt-2 border-t border-white/10">
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-boffin-muted/75">
                      WHAT&apos;S INCLUDED
                    </div>
                    <ul className="space-y-2">
                      {solution.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm text-white/90">
                          <CheckCircle2 className="h-4 w-4 text-boffin-mint mt-0.5 flex-shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Expandable Deep Technical Spec Drawer */}
                  {isExpanded && (
                    <div className="pt-5 border-t border-boffin-mint/30 space-y-5 animate-fade-in">
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-boffin-tangerine mb-1.5">
                          HOW IT WORKS
                        </div>
                        <p className="text-sm text-boffin-muted leading-relaxed">
                          {solution.details.howItWorks}
                        </p>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-3">
                        {solution.details.bullets.map((b) => (
                          <div
                            key={b.title}
                            className="bg-boffin-void/90 border border-white/12 p-3.5"
                          >
                            <div className="font-mono text-xs font-bold text-boffin-mint mb-1">
                              {b.title}
                            </div>
                            <p className="text-xs text-boffin-muted leading-relaxed">{b.text}</p>
                          </div>
                        ))}
                      </div>

                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-boffin-cyan mb-2">
                          OPTIONAL UPGRADE PATHS
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {solution.upgradeOptions.map((opt) => (
                            <span
                              key={opt}
                              className="font-mono text-[11px] bg-boffin-sailor/70 border border-white/15 px-2.5 py-1 text-white/90"
                            >
                              + {opt}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="bg-boffin-mint/[0.06] border border-boffin-mint/30 p-3.5">
                        <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-boffin-mint inline-flex items-center gap-1.5 mb-1">
                          <Lock className="h-3.5 w-3.5" />
                          SECURITY &amp; UK GDPR
                        </div>
                        <p className="text-xs text-boffin-muted leading-relaxed">
                          {solution.details.security}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom Action Strip */}
                <div className="px-6 sm:px-8 py-4 bg-boffin-void/85 border-t border-white/12 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="font-display font-bold text-xl text-white">{solution.price}</div>
                    <div className="font-mono text-[10px] text-boffin-muted">
                      {solution.setupNote}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setExpandedIndex(isExpanded ? null : index)}
                      className="font-mono text-xs uppercase tracking-wider text-boffin-muted hover:text-boffin-mint inline-flex items-center gap-1.5 px-3 py-2 border border-white/15 hover:border-boffin-mint/50 transition-colors"
                    >
                      <span>{isExpanded ? 'Hide Specs' : 'Tech Specs'}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <a
                      href="/#contact"
                      onClick={() => handlePrefill(solution.serviceKey, solution.title)}
                      className="bg-boffin-tangerine hover:bg-boffin-tangerine-hover text-boffin-tangerine-ink font-semibold text-xs px-4 py-2 inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>Scope This</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Attached 4-Column Architectural Grid (IT Boffins style) */}
        <div className="mt-16 border border-white/15 bg-boffin-void">
          <div className="px-6 py-4 border-b border-white/15 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-boffin-tangerine">
              WHY THESE FOUR WORKFLOWS?
            </span>
            <span className="font-mono text-[11px] text-boffin-muted">
              HIGHEST ROI FOR UK SMES WITHOUT ENTERPRISE BLOAT
            </span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
            {pillars.map((pillar) => {
              const PillarIcon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="p-6 hover:bg-boffin-harbour/60 transition-colors space-y-3"
                >
                  <PillarIcon className="h-5 w-5 text-boffin-mint" />
                  <h4 className="font-display font-bold text-base text-white">{pillar.title}</h4>
                  <p className="text-sm text-boffin-muted leading-relaxed">{pillar.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
