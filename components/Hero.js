'use client';

import { useState, useEffect } from 'react';
import {
  ArrowRight,
  Bot,
  Cpu,
  FileText,
  Lock,
  MailCheck,
  Sparkles,
  Terminal,
  TrendingUp,
  CheckCircle2,
  Activity,
} from 'lucide-react';

const liveWorkflows = [
  {
    id: 'enquiry',
    code: '01',
    label: 'Enquiry Triage',
    icon: Bot,
    triggerTag: 'INBOUND // 21:42 GMT',
    triggerTitle: 'New website enquiry — Urgent boiler quote (MK14)',
    triggerDetail: 'Visitor asked for emergency callout availability, pricing estimate & warranty terms.',
    steps: [
      { label: 'Knowledge Lookup', detail: 'Matched MK postcode pricing & FAQ policy', status: '0.3s' },
      { label: 'UK GDPR Redaction', detail: 'Isolated enterprise endpoint · zero training retention', status: 'SAFE' },
      { label: 'Structured Capture', detail: 'Collected postcode, boiler model & preferred callback slot', status: '98%' },
    ],
    outputTitle: 'Lead Qualified & Routed to Office Team',
    outputBody:
      'Instant polite reply sent with indicative range. Full summary + callback button landed in Outlook & CRM before 9am.',
    metric: '0 missed after-hours enquiries',
    serviceKey: 'customer-enquiry',
  },
  {
    id: 'quotes',
    code: '02',
    label: 'Quote Chaser',
    icon: TrendingUp,
    triggerTag: 'CRM TRIGGER // DAY +3',
    triggerTitle: '£4,850 proposal unopened after 72 hours',
    triggerDetail: 'Pipeline monitor detected warm prospect with no reply since Tuesday.',
    steps: [
      { label: 'Context Read', detail: 'Pulled quote scope, client name & last email thread', status: '0.4s' },
      { label: 'Tone Calibration', detail: 'Drafted friendly UK plain-English check-in (no robot jargon)', status: 'OK' },
      { label: 'Human Approval', detail: 'Queued in Outlook Drafts for 1-click sign-off', status: 'READY' },
    ],
    outputTitle: 'Personalised Follow-Up Ready to Send',
    outputBody:
      'Drafted tailored check-in referencing the client’s timeline. Weekly digest flags 4 other quotes needing attention.',
    metric: 'Consistent follow-up without admin drag',
    serviceKey: 'lead-follow-up',
  },
  {
    id: 'admin',
    code: '03',
    label: 'Meeting → Actions',
    icon: FileText,
    triggerTag: 'TEAMS / ZOOM // 42 MINS',
    triggerTitle: 'Client discovery call recording completed',
    triggerDetail: 'Raw transcript uploaded to private Microsoft 365 / Copilot workspace.',
    steps: [
      { label: 'Action Extraction', detail: 'Identified 6 owners, deadlines & client blockers', status: '1.1s' },
      { label: 'Client Email Draft', detail: 'Formatted concise recap in your company house style', status: 'DONE' },
      { label: 'Privacy Boundary', detail: 'Commercial data protection active · stays inside tenant', status: 'UK' },
    ],
    outputTitle: 'Clean Action Log + Follow-Up Email Generated',
    outputBody:
      'Saved 35 minutes of post-call write-up. Your team reviews and sends in 90 seconds instead of starting from a blank page.',
    metric: 'Hours of weekly admin reclaimed',
    serviceKey: 'admin-documents',
  },
  {
    id: 'training',
    code: '04',
    label: 'Team Crash Course',
    icon: Cpu,
    triggerTag: 'WORKSHOP // 2 HRS',
    triggerTitle: '12-person SME team adopting ChatGPT & Copilot',
    triggerDetail: 'Staff experimenting informally — management wants safe, repeatable workflows.',
    steps: [
      { label: 'Safe-Use Policy', detail: 'Clear green / amber / red data rules for UK GDPR', status: 'SET' },
      { label: 'Live Role Prompts', detail: 'Hands-on exercises for sales, ops, finance & support', status: 'LIVE' },
      { label: '30-Day Playbook', detail: 'Custom prompt pack + measurable adoption checklist', status: 'SHIP' },
    ],
    outputTitle: 'Confident, Safe & Repeatable AI Habits',
    outputBody:
      'Everyone leaves with proven prompts for their real daily tasks and knows exactly how to fact-check AI outputs.',
    metric: 'Zero shadow-AI guesswork',
    serviceKey: 'ai-training',
  },
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [pulseStep, setPulseStep] = useState(0);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % liveWorkflows.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  useEffect(() => {
    setPulseStep(0);
    const t1 = setTimeout(() => setPulseStep(1), 350);
    const t2 = setTimeout(() => setPulseStep(2), 750);
    const t3 = setTimeout(() => setPulseStep(3), 1150);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [activeIndex]);

  const current = liveWorkflows[activeIndex];
  const ActiveIcon = current.icon;

  return (
    <section
      id="home"
      className="relative bg-boffin-void overflow-hidden border-b border-white/10"
    >
      {/* Blueprint technical grid + futuristic glowing orbs */}
      <div className="absolute inset-0 bg-tech-grid opacity-90 pointer-events-none" />
      <div
        className="absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(43,227,155,0.14) 0%, rgba(6,32,45,0) 70%)',
        }}
      />
      <div
        className="absolute -bottom-40 right-0 w-[620px] h-[620px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(255,132,73,0.15) 0%, rgba(6,32,45,0) 70%)',
        }}
      />

      {/* Faint decorative blueprint flask watermark */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 280"
        fill="none"
        className="hidden xl:block absolute -right-12 top-1/2 -translate-y-1/2 w-[360px] h-[420px] opacity-[0.04] pointer-events-none"
      >
        <path
          d="M84 24H156M98 24V96L36 198C22 222 40 256 68 256H172C200 256 218 222 204 198L142 96V24"
          stroke="#2be39b"
          strokeWidth="6"
          strokeLinecap="square"
        />
        <line x1="48" y1="186" x2="192" y2="186" stroke="#ff8449" strokeWidth="4" strokeDasharray="8 8" />
        <circle cx="110" cy="215" r="10" stroke="#ffffff" strokeWidth="4" />
        <circle cx="145" cy="205" r="7" stroke="#ffffff" strokeWidth="4" />
        <circle cx="122" cy="140" r="8" stroke="#ff8449" strokeWidth="4" />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* LEFT EDITORIAL COLUMN */}
          <div className="lg:col-span-6 space-y-6">
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-3 border border-boffin-mint/35 bg-boffin-mint/10 px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-boffin-mint animate-pulse" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-boffin-mint">
                AI Consultancy & Automation // UK SMEs
              </span>
            </div>

            {/* Display Headline (IT Boffins cadence + orange full stop) */}
            <div className="space-y-5">
              <h1 className="font-display font-bold text-white leading-[1.03] tracking-[-0.04em] text-[2.65rem] sm:text-[3.5rem] lg:text-[4.15rem]">
                Practical AI &amp; workflows built for small teams
                <span className="text-boffin-tangerine">.</span>
              </h1>

              <p className="text-lg sm:text-xl text-boffin-muted leading-relaxed max-w-xl font-normal">
                We build human-reviewed AI workflows, draft-first inbox &amp; document automations, permission-scoped MCP connectors, and hands-on ChatGPT &amp; Copilot crash courses — with{' '}
                <span className="text-white font-medium border-b border-boffin-tangerine/70 pb-0.5">
                  fixed upfront quotes
                </span>{' '}
                and zero hype.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-1">
              <a href="/#contact" className="btn-boffin-primary text-base px-7 py-4">
                <span>Book Free AI Review</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href="/#ai-lab" className="btn-boffin-outline text-base px-7 py-4">
                <Sparkles className="h-4 w-4 text-boffin-mint" />
                <span>Try Workflow Matcher</span>
              </a>
            </div>

            {/* Engineering Telemetry Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/15 border border-white/15 pt-0">
              {[
                { val: '1-Hr Free', lbl: 'AI process review' },
                { val: '£360 +VAT', lbl: 'Crash course from' },
                { val: 'Certified', lbl: 'Cyber Essentials' },
                { val: 'MK14 UK', lbl: 'IT Boffins Ltd' },
              ].map((item) => (
                <div key={item.lbl} className="bg-boffin-deep/95 px-3.5 py-3">
                  <div className="font-mono text-sm font-bold text-white">{item.val}</div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-boffin-muted/80 mt-0.5">
                    {item.lbl}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: FUTURISTIC LIVE WORKFLOW SIMULATOR */}
          <div className="lg:col-span-6">
            <div className="relative">
              {/* Main HUD Console Plate */}
              <div className="hud-corners bg-boffin-deep border border-white/20 shadow-boffin-orange-lg relative overflow-hidden">
                {/* Subtle animated scanline */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 h-20 bg-gradient-to-b from-transparent via-boffin-mint/[0.06] to-transparent animate-scan pointer-events-none"
                />

                {/* Terminal Top Chrome */}
                <div className="flex items-center justify-between px-4 sm:px-5 py-3 bg-boffin-void border-b border-white/15">
                  <div className="flex items-center gap-2.5">
                    <Terminal className="h-4 w-4 text-boffin-mint" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white">
                      BOFFINS.AI // LIVE WORKFLOW SIMULATOR
                    </span>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-[10px] text-boffin-mint">
                    <Activity className="h-3.5 w-3.5 animate-pulse" />
                    <span className="hidden sm:inline">SIMULATION ACTIVE</span>
                  </div>
                </div>

                {/* Interactive Mode Selector Tabs */}
                <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-white/15 bg-boffin-harbour/60">
                  {liveWorkflows.map((wf, idx) => {
                    const isSelected = idx === activeIndex;
                    return (
                      <button
                        key={wf.id}
                        type="button"
                        onClick={() => {
                          setActiveIndex(idx);
                          setIsAutoPlaying(false);
                        }}
                        className={`px-3 py-2.5 text-left transition-all border-r border-b sm:border-b-0 border-white/10 last:border-r-0 ${
                          isSelected
                            ? 'bg-boffin-tangerine text-boffin-tangerine-ink font-bold'
                            : 'text-boffin-muted hover:bg-boffin-sailor/70 hover:text-white'
                        }`}
                      >
                        <div className="font-mono text-[10px] opacity-80">{wf.code}</div>
                        <div className="text-xs font-semibold truncate">{wf.label}</div>
                      </button>
                    );
                  })}
                </div>

                {/* Live Pipeline Body */}
                <div className="p-5 sm:p-6 space-y-5">
                  {/* Stage 1: Incoming Trigger */}
                  <div className="bg-boffin-void/90 border border-white/15 p-4">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-boffin-tangerine">
                        {current.triggerTag}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-boffin-cyan">
                        <ActiveIcon className="h-3 w-3" />
                        INPUT EVENT
                      </span>
                    </div>
                    <div className="text-sm sm:text-base font-semibold text-white">
                      {current.triggerTitle}
                    </div>
                    <p className="text-xs text-boffin-muted mt-1 leading-relaxed">
                      {current.triggerDetail}
                    </p>
                  </div>

                  {/* Stage 2: AI Processing Pipeline Nodes */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-boffin-muted/80">
                      <span>AI PROCESSING &amp; GUARDRAILS</span>
                      <span className="inline-flex items-center gap-1 text-boffin-mint">
                        <Lock className="h-3 w-3" />
                        HUMAN-IN-THE-LOOP
                      </span>
                    </div>

                    <div className="space-y-2">
                      {current.steps.map((step, sIdx) => {
                        const active = pulseStep >= sIdx + 1;
                        return (
                          <div
                            key={step.label}
                            className={`flex items-center justify-between gap-3 px-3.5 py-2.5 border transition-all duration-300 ${
                              active
                                ? 'bg-boffin-harbour/90 border-boffin-mint/45 translate-x-0 opacity-100'
                                : 'bg-boffin-void/50 border-white/10 opacity-45'
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <CheckCircle2
                                className={`h-4 w-4 flex-shrink-0 transition-colors ${
                                  active ? 'text-boffin-mint' : 'text-white/30'
                                }`}
                              />
                              <div className="min-w-0">
                                <span className="text-xs font-semibold text-white mr-2">
                                  {step.label}
                                </span>
                                <span className="text-xs text-boffin-muted hidden sm:inline">
                                  — {step.detail}
                                </span>
                                <div className="text-[11px] text-boffin-muted sm:hidden truncate">
                                  {step.detail}
                                </div>
                              </div>
                            </div>
                            <span className="font-mono text-[10px] font-bold px-2 py-0.5 bg-boffin-mint/15 text-boffin-mint border border-boffin-mint/30 flex-shrink-0">
                              {step.status}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Stage 3: Output Card */}
                  <div
                    className={`border p-4 transition-all duration-500 ${
                      pulseStep >= 3
                        ? 'bg-boffin-sailor/70 border-boffin-mint/60'
                        : 'bg-boffin-sailor/30 border-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-boffin-mint">
                        <MailCheck className="h-3.5 w-3.5" />
                        AUTOMATED OUTPUT
                      </span>
                      <span className="font-mono text-[10px] text-boffin-tangerine font-bold">
                        {current.metric}
                      </span>
                    </div>
                    <div className="text-sm font-bold text-white">{current.outputTitle}</div>
                    <p className="text-xs text-boffin-muted mt-1 leading-relaxed">
                      {current.outputBody}
                    </p>
                  </div>
                </div>

                {/* Console Footer */}
                <div className="px-5 py-3 bg-boffin-void border-t border-white/15 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] text-boffin-muted/80">
                    CLICK ANY MODE ABOVE TO INSPECT WORKFLOW
                  </span>
                  <a
                    href={`/#contact`}
                    onClick={() => {
                      if (typeof window !== 'undefined') {
                        window.dispatchEvent(
                          new CustomEvent('aiboffins:prefill', {
                            detail: {
                              service: current.serviceKey,
                              note: `Interested in the "${current.label}" workflow shown in the live simulator.`,
                            },
                          })
                        );
                      }
                    }}
                    className="font-mono text-[11px] font-bold text-boffin-tangerine hover:text-boffin-mint inline-flex items-center gap-1 transition-colors"
                  >
                    <span>BUILD THIS FOR MY TEAM</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
