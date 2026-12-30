'use client';

import { useState } from 'react';
import {
  Search,
  Wrench,
  Users,
  Rocket,
  CheckCircle2,
  BarChart3,
  ArrowRight,
  ExternalLink,
  Terminal,
} from 'lucide-react';

const steps = [
  {
    icon: Search,
    number: '01',
    title: 'Free AI Review',
    subtitle: 'Find one sensible place to start',
    description:
      'We review your enquiries, admin, sales follow-up and team comfort level, then recommend one practical, fixed-price starting point.',
    features: [
      'Workflow & existing tools audit',
      'Clear highest-ROI recommendation',
      'Written data-flow & UK GDPR notes',
      'Fixed upfront quote before starting',
    ],
    duration: 'Up to 1 hr',
  },
  {
    icon: Wrench,
    number: '02',
    title: 'Lean Build',
    subtitle: 'Wire the workflow properly',
    description:
      'We configure the chosen workflow around your real documents, inbox, CRM and team responsibilities — no bloated software lock-in.',
    features: [
      'Isolated AI & scoped MCP / API setup',
      'House-style prompt & template pack',
      'Draft-first human-in-the-loop checkpoints',
      'End-to-end live pilot testing',
    ],
    duration: 'Days – 2 wks',
  },
  {
    icon: Users,
    number: '03',
    title: 'Team Crash Course',
    subtitle: 'Build safe, repeatable habits',
    description:
      'Hands-on training covering ChatGPT, Microsoft Copilot, prompting, verifying outputs and exactly what data stays out of public tools.',
    features: [
      'Role-specific live exercises',
      'Red / Amber / Green data rules',
      'Live Q&A with UK specialists',
      'Recorded handover notes',
    ],
    duration: '2 hours',
  },
  {
    icon: Rocket,
    number: '04',
    title: 'Review & Refine',
    subtitle: 'Measure real team adoption',
    description:
      'We check usage after launch, smooth out friction points and help you decide whether to expand, tweak or pause.',
    features: [
      '30-day usage & quality check-in',
      'Prompt & workflow tuning',
      'Direct Milton Keynes support',
      'Clear roadmap for phase two',
    ],
    duration: '30 days',
  },
];

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="how-it-works"
      className="py-20 md:py-28 bg-boffin-harbour border-b border-white/10 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7 space-y-4">
            <div className="eyebrow-mono">02 // DELIVERY PROCESS</div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-[-0.03em]">
              From first review to{' '}
              <span className="text-boffin-mint">working AI adoption</span>
              <span className="text-boffin-tangerine">.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-boffin-muted text-base sm:text-lg leading-relaxed">
              Four crisp stages. Pick one workflow, build it cleanly, train the people using it, and measure what changed.
            </p>
          </div>
        </div>

        {/* 4-Step Connected Engineering Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = activeStep === index;

            return (
              <div
                key={step.number}
                onMouseEnter={() => setActiveStep(index)}
                className={`p-6 border transition-all duration-200 flex flex-col justify-between ${
                  isActive
                    ? 'bg-boffin-sailor border-boffin-tangerine shadow-boffin-orange -translate-y-1'
                    : 'bg-boffin-deep/90 border-white/15 hover:border-white/35'
                }`}
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-11 h-11 flex items-center justify-center border ${
                        isActive
                          ? 'bg-boffin-tangerine text-boffin-tangerine-ink border-boffin-tangerine'
                          : 'bg-boffin-void text-boffin-mint border-boffin-mint/40'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-2xl font-bold text-white/25">
                      {step.number}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-xl text-white mb-1">
                      {step.title}
                    </h3>
                    <div className="font-mono text-xs text-boffin-mint">{step.subtitle}</div>
                  </div>

                  <p className="text-sm text-boffin-muted leading-relaxed">{step.description}</p>

                  <ul className="space-y-2 pt-3 border-t border-white/10">
                    {step.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-xs text-white/90">
                        <CheckCircle2 className="h-3.5 w-3.5 text-boffin-mint mt-0.5 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-3 border-t border-white/10 flex items-center justify-between font-mono text-[11px]">
                  <span className="text-boffin-muted/80">TIMELINE</span>
                  <span className="text-boffin-tangerine font-bold uppercase">{step.duration}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Sister-Studio Free Diagnostic Tools Strip (Echoing IT Boffins) */}
        <div className="mt-16 hud-corners bg-boffin-void border border-white/20 p-6 sm:p-8 lg:p-10">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-boffin-mint">
                <Terminal className="h-3.5 w-3.5 text-boffin-tangerine" />
                <span>FREE DIAGNOSTIC TOOLS // POWERED BY IT BOFFINS</span>
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-[-0.02em]">
                Check your website speed, SEO &amp; email health for free
                <span className="text-boffin-tangerine">.</span>
              </h3>
              <p className="text-boffin-muted text-sm sm:text-base max-w-2xl leading-relaxed">
                AI Boffins focuses purely on practical AI workflows and team training. If you also need a new website, Xero integration, or everyday IT support, visit our sister site{' '}
                <a
                  href="https://itboffins.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline hover:text-boffin-tangerine"
                >
                  IT Boffins
                </a>{' '}
                — or run their free website &amp; email health check right now.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href="https://itboffins.com/free-tools/website-analyser"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-boffin-mint justify-center text-sm py-3.5"
              >
                <BarChart3 className="h-4 w-4" />
                <span>Open Free Site Analyser</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href="/#contact"
                className="btn-boffin-outline justify-center text-sm py-3"
              >
                <span>Or Book Free AI Review</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
