'use client';

import { useState } from 'react';
import {
  ArrowRight,
  Clock,
  Quote,
  Smile,
  Target,
  Users,
  CheckCircle2,
  Cpu,
} from 'lucide-react';

const caseStudies = [
  {
    code: '01',
    company: 'Home Services Company',
    location: 'Manchester',
    industry: 'Trades & Maintenance',
    serviceKey: 'customer-enquiry',
    service: 'Customer Enquiry Assistant',
    challenge:
      'Enquiries arriving by phone, web form and email were not always followed up quickly outside office hours.',
    solution:
      'Customer Enquiry Assistant with instant FAQ answers, structured quote capture and clean morning handoff to the office team.',
    architecture: ['Web / Form Enquiry', 'AI Triage & FAQ Lookup', 'Office Inbox + Callback Card'],
    results: [
      { label: 'Triage Admin', value: 'Reduced' },
      { label: 'First Reply', value: 'Instant 24/7' },
      { label: 'Missed Jobs', value: 'Minimised' },
    ],
    quote:
      'Imagine every new enquiry captured cleanly, with the right questions asked before your team calls back. AI handles the first pass while people handle the relationship.',
    icon: Users,
  },
  {
    code: '02',
    company: 'Professional Services Firm',
    location: 'Birmingham',
    industry: 'Business Services',
    serviceKey: 'admin-documents',
    service: 'Admin & Document Assistant',
    challenge:
      'Consultants were losing hours every week turning client meetings, rough notes and emails into polished action lists.',
    solution:
      'Admin & Document Assistant configured around house templates for instant meeting summaries, action logs and email first drafts.',
    architecture: ['Call Transcript', 'Private Copilot / LLM', 'Action Log + Client Draft'],
    results: [
      { label: 'Copy-Paste Admin', value: 'Cut Down' },
      { label: 'Action Lists', value: 'Standardised' },
      { label: 'Client Focus', value: 'More Time' },
    ],
    quote:
      'Picture every meeting ending with a crisp action list, follow-up email and summary draft. The team still checks every word, without starting from a blank page.',
    icon: Target,
  },
  {
    code: '03',
    company: 'B2B Sales Company',
    location: 'Leeds',
    industry: 'Commercial B2B',
    serviceKey: 'lead-follow-up',
    service: 'Lead & Quote Follow-Up',
    challenge:
      'Quotes were going out promptly, but busy account managers weren’t chasing warm prospects consistently.',
    solution:
      'Lead & Quote Follow-Up pipeline with tailored Day 2 / Day 7 chaser drafts and a weekly missed-lead digest.',
    architecture: ['Sent Quote Event', 'Tailored UK Draft Engine', '1-Click Rep Send + CRM Sync'],
    results: [
      { label: 'Warm Follow-Up', value: 'Consistent' },
      { label: 'Chaser Prompts', value: 'Same-Day' },
      { label: 'Pipeline Visibility', value: 'Weekly Digest' },
    ],
    quote:
      'Envision your team no longer relying on memory to chase open quotes. AI-assisted reminders keep warm prospects moving without sounding robotic.',
    icon: Smile,
  },
  {
    code: '04',
    company: 'Growing Local SME',
    location: 'Milton Keynes & UK',
    industry: 'Operations',
    serviceKey: 'ai-training',
    service: 'AI Consultancy & Crash Course',
    challenge:
      'Staff were experimenting with public AI tools informally, and directors were unsure what was safe or actually useful.',
    solution:
      'Live AI Crash Course covering ChatGPT, Copilot, structured prompting, UK GDPR safe-use boundaries and a 30-day playbook.',
    architecture: ['Team Audit', '2-Hr Live Workshop', 'Safe-Use Policy + Prompt Pack'],
    results: [
      { label: 'Data Safety', value: 'Clear Rules' },
      { label: 'Output Checks', value: 'Standardised' },
      { label: 'Team Confidence', value: 'High' },
    ],
    quote:
      'Consider the gap between random AI guesswork and a team that knows what to ask, what to double-check, and what client data stays strictly private.',
    icon: Clock,
  },
  {
    code: '05',
    company: 'Electrical Contractor',
    location: 'Bristol',
    industry: 'Electrical Services',
    serviceKey: 'admin-documents',
    service: 'Admin & Document Assistant',
    challenge:
      'Field engineers were sending rough job notes back to the office in inconsistent formats, creating invoicing delays.',
    solution:
      'Admin & Document Assistant with structured job-summary prompts and clean office handoff templates.',
    architecture: ['Field Job Notes', 'Structured Extraction', 'Clean Office & Xero Handoff'],
    results: [
      { label: 'Job Handovers', value: 'Standardised' },
      { label: 'Admin Gaps', value: 'Eliminated' },
      { label: 'Client Updates', value: 'Faster' },
    ],
    quote:
      'Think about engineers sending consistent job summaries back to the office without typing essays on their phone. AI structures the notes while people stay in control.',
    icon: Users,
  },
  {
    code: '06',
    company: 'Artisan Bakery',
    location: 'York',
    industry: 'Food Production',
    serviceKey: 'ai-training',
    service: 'AI Consultancy & Crash Course',
    challenge:
      'Customer review replies, local offers and seasonal updates were always pushed behind busy daily operations.',
    solution:
      'AI crash course paired with a tailored brand-voice prompt pack for offers, review replies and seasonal updates.',
    architecture: ['Brief Bullet Points', 'Brand-Voice Prompt Pack', 'Ready-to-Post Updates'],
    results: [
      { label: 'First Drafts', value: 'Minutes' },
      { label: 'Local Updates', value: 'Consistent' },
      { label: 'Brand Tone', value: 'Preserved' },
    ],
    quote:
      'Imagine having a ready-to-use prompt pack matched to your brand voice so marketing never starts from a blank page at the end of a long day.',
    icon: Clock,
  },
];

export default function CaseStudies() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = caseStudies[activeIndex];

  const handleBuildSimilar = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('aiboffins:prefill', {
          detail: {
            service: current.serviceKey,
            note: `Interested in an example similar to "${current.company}" (${current.service}).`,
          },
        })
      );
    }
  };

  return (
    <section
      id="case-studies"
      className="py-20 md:py-28 bg-boffin-harbour border-b border-white/10 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7 space-y-4">
            <div className="eyebrow-mono">04 // REAL-WORLD SME SCENARIOS</div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-[-0.03em]">
              How practical AI supports{' '}
              <span className="text-boffin-mint">everyday UK teams</span>
              <span className="text-boffin-tangerine">.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-boffin-muted text-base sm:text-lg leading-relaxed">
              Select any scenario to inspect its system architecture, human checkpoints and realistic operational outcomes.
            </p>
          </div>
        </div>

        {/* IT Boffins-Inspired Split Showcase Plate */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 7 Cols: Featured Active Blueprint Plate */}
          <div className="lg:col-span-7 hud-corners bg-boffin-deep border border-white/20 shadow-boffin-orange-lg flex flex-col justify-between">
            <div>
              {/* Top Metadata Bar */}
              <div className="px-6 py-4 bg-boffin-void border-b border-white/15 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-boffin-tangerine">
                    {current.code} / 0{caseStudies.length}
                  </span>
                  <span className="text-white/25">|</span>
                  <span className="font-mono text-xs uppercase tracking-wider text-boffin-mint">
                    {current.service}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-boffin-muted">
                  {current.location} · {current.industry}
                </span>
              </div>

              <div className="p-6 sm:p-8 space-y-7">
                <div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mb-2">
                    {current.company}
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-4 pt-3">
                    <div className="bg-boffin-void/70 border border-white/12 p-4">
                      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-boffin-tangerine mb-1">
                        TEAM CHALLENGE
                      </div>
                      <p className="text-xs sm:text-sm text-boffin-muted leading-relaxed">
                        {current.challenge}
                      </p>
                    </div>
                    <div className="bg-boffin-void/70 border border-white/12 p-4">
                      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-boffin-mint mb-1">
                        AI BOFFINS SOLUTION
                      </div>
                      <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                        {current.solution}
                      </p>
                    </div>
                  </div>
                </div>

                {/* System Architecture Flow Pills (Echoing IT Boffins) */}
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-boffin-muted/80 inline-flex items-center gap-1.5 mb-3">
                    <Cpu className="h-3.5 w-3.5 text-boffin-cyan" />
                    <span>SYSTEM ARCHITECTURE</span>
                  </div>
                  <div className="grid sm:grid-cols-3 gap-2.5">
                    {current.architecture.map((node, idx) => (
                      <div
                        key={node}
                        className="bg-boffin-sailor/75 border border-white/15 px-3.5 py-3 flex items-center gap-2"
                      >
                        <span className="font-mono text-[10px] font-bold text-boffin-tangerine">
                          0{idx + 1}
                        </span>
                        <span className="text-xs font-semibold text-white">{node}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quote */}
                <div className="border-l-2 border-boffin-tangerine pl-5 py-1">
                  <Quote className="h-5 w-5 text-boffin-tangerine/70 mb-2" />
                  <blockquote className="text-base sm:text-lg text-white/95 font-light leading-relaxed">
                    &ldquo;{current.quote}&rdquo;
                  </blockquote>
                </div>

                {/* Outcomes Row */}
                <div className="grid grid-cols-3 gap-3">
                  {current.results.map((res) => (
                    <div
                      key={res.label}
                      className="bg-boffin-void border border-boffin-mint/30 p-3.5"
                    >
                      <div className="font-display font-bold text-base sm:text-lg text-boffin-mint">
                        {res.value}
                      </div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-boffin-muted mt-0.5">
                        {res.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom CTA Bar */}
            <div className="px-6 sm:px-8 py-4 bg-boffin-void border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono text-[11px] text-boffin-muted">
                Illustrative SME workflow blueprint
              </span>
              <a
                href="/#contact"
                onClick={handleBuildSimilar}
                className="font-mono text-xs font-bold text-boffin-tangerine hover:text-boffin-mint inline-flex items-center gap-1.5 transition-colors"
              >
                <span>BUILD THIS FOR MY BUSINESS</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right 5 Cols: Vertical Interactive Selector List */}
          <div className="lg:col-span-5 flex flex-col border border-white/15 bg-boffin-deep divide-y divide-white/12">
            <div className="px-5 py-3.5 bg-boffin-void font-mono text-[11px] uppercase tracking-[0.16em] text-boffin-muted">
              SELECT A SCENARIO TO INSPECT
            </div>

            {caseStudies.map((cs, idx) => {
              const Icon = cs.icon;
              const isSelected = idx === activeIndex;

              return (
                <button
                  key={cs.code}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left px-5 py-4 transition-all flex items-center justify-between gap-4 flex-1 ${
                    isSelected
                      ? 'bg-boffin-sailor border-l-4 border-l-boffin-tangerine'
                      : 'hover:bg-boffin-sailor/45 border-l-4 border-l-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`font-mono text-xs font-bold ${
                        isSelected ? 'text-boffin-tangerine' : 'text-boffin-muted/60'
                      }`}
                    >
                      {cs.code}
                    </span>
                    <div className="min-w-0">
                      <div className="font-display font-bold text-base text-white truncate">
                        {cs.company}
                      </div>
                      <div className="font-mono text-[11px] text-boffin-muted truncate">
                        {cs.service} · {cs.location}
                      </div>
                    </div>
                  </div>
                  <div className="flex-shrink-0">
                    {isSelected ? (
                      <CheckCircle2 className="h-4 w-4 text-boffin-mint" />
                    ) : (
                      <Icon className="h-4 w-4 text-white/35" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
