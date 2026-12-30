'use client';

import {
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  ShieldCheck,
  Users,
  Sparkles,
  Building2,
} from 'lucide-react';

const trustFactors = [
  {
    icon: MapPin,
    code: '01',
    title: 'Private by Design',
    description:
      'Commercial APIs with training opt-out, least-privilege permissions, and written data-flow documentation before launch.',
  },
  {
    icon: Users,
    code: '02',
    title: 'Your Team Approves',
    description:
      'Draft-first workflows keep your staff firmly in control before customer emails go out or financial records change.',
  },
  {
    icon: ShieldCheck,
    code: '03',
    title: 'Cyber Essentials Certified',
    description:
      'Operated by IT Boffins Ltd (Company No. 12408554), holding whole-organisation Cyber Essentials certification under IASME.',
  },
  {
    icon: Clock,
    code: '04',
    title: 'Traceable & Practical',
    description:
      'Logged activity, clear handover guides, and realistic pilots built in days to a few weeks with fixed upfront quotes.',
  },
];

const stats = [
  { number: '1 hr', label: 'Free AI process review' },
  { number: '2 hrs', label: 'Team AI crash course' },
  { number: '100%', label: 'Human-in-the-loop' },
  { number: 'MK14', label: 'Milton Keynes studio' },
];

const differences = [
  {
    title: 'No AI Hype or Jargon',
    text: 'Plain-English advice focused on one real operational bottleneck at a time.',
  },
  {
    title: 'We Actually Build & Wire It',
    text: 'Not slide-deck consultants — real UK developers from the IT Boffins studio who ship working code and integrations.',
  },
  {
    title: 'Direct Access to the Builders',
    text: 'You speak directly to the Milton Keynes team building your workflows and running your training.',
  },
  {
    title: 'Handover & Independence',
    text: 'Every build includes clear documentation and team training so you understand and own your workflows.',
  },
];

export default function Trust() {
  return (
    <section
      id="trust"
      className="py-20 md:py-28 bg-boffin-sailor border-b border-white/10 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-tech-grid opacity-45 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7 space-y-4">
            <div className="eyebrow-mono">05 // THE BOFFINS STUDIO</div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-[-0.03em]">
              A small UK team you can{' '}
              <span className="text-boffin-mint">actually talk to</span>
              <span className="text-boffin-tangerine">.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-boffin-muted text-base sm:text-lg leading-relaxed">
              AI Boffins is the specialist AI division of{' '}
              <a
                href="https://itboffins.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white font-semibold border-b border-boffin-tangerine hover:text-boffin-tangerine transition-colors"
              >
                IT Boffins
              </a>
              , our Milton Keynes web, software integration and IT studio.
            </p>
          </div>
        </div>

        {/* 4-Column Trust Pillars */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 border border-white/20 bg-boffin-deep divide-y md:divide-y-0 md:divide-x divide-white/15 mb-12">
          {trustFactors.map((factor) => {
            const Icon = factor.icon;
            return (
              <div
                key={factor.code}
                className="p-6 hover:bg-boffin-harbour/80 transition-colors space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 bg-boffin-void border border-boffin-mint/40 flex items-center justify-center">
                    <Icon className="h-5 w-5 text-boffin-mint" />
                  </div>
                  <span className="font-mono text-xs text-boffin-tangerine font-bold">
                    {factor.code}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-white">{factor.title}</h3>
                <p className="text-sm text-boffin-muted leading-relaxed">{factor.description}</p>
              </div>
            );
          })}
        </div>

        {/* Telemetry Numbers Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-boffin-void border border-white/15 p-6 text-center"
            >
              <div className="font-display font-bold text-3xl sm:text-4xl text-boffin-mint">
                {stat.number}
              </div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-boffin-muted mt-1.5">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Why Different + Milton Keynes Studio Card */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-boffin-deep border border-white/20 p-7 sm:p-9 space-y-6">
            <div className="eyebrow-mono">WHY WE&apos;RE DIFFERENT</div>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
              Engineers first, AI buzzwords never<span className="text-boffin-tangerine">.</span>
            </h3>

            <div className="grid sm:grid-cols-2 gap-5 pt-2">
              {differences.map((item) => (
                <div key={item.title} className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-boffin-mint flex-shrink-0" />
                    <h4 className="font-display font-bold text-base text-white">{item.title}</h4>
                  </div>
                  <p className="text-sm text-boffin-muted leading-relaxed pl-6">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 hud-corners bg-boffin-void border border-boffin-tangerine/50 shadow-boffin-orange-lg p-7 sm:p-9 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-boffin-mint">
                <Building2 className="h-4 w-4" />
                <span>MILTON KEYNES HQ</span>
              </div>
              <h3 className="font-display font-bold text-2xl text-white">
                Operated by IT Boffins Ltd
              </h3>
              <p className="text-sm text-boffin-muted leading-relaxed">
                AI Boffins is our dedicated AI division — focused exclusively on AI workflows, MCP connectors and team training. Need websites, bespoke apps, or everyday IT support? Our parent studio{' '}
                <a
                  href="https://itboffins.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline hover:text-boffin-tangerine"
                >
                  IT Boffins
                </a>{' '}
                handles the wider IT stack under the same roof.
              </p>

              <div className="bg-boffin-deep border border-white/15 p-4 font-mono text-xs space-y-1.5 text-boffin-muted">
                <div className="text-white font-bold">IT Boffins Ltd (Company No. 12408554)</div>
                <div>Unit 20, Tanners Drive, Blakelands, Milton Keynes, MK14 5BN</div>
                <div className="text-boffin-mint pt-1">Tel: 01908 410917 · Mon–Fri, 09:00–17:30</div>
                <div className="text-[11px] text-boffin-muted/75">Studio visits by appointment</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/15">
              <a
                href="https://registry.blockmarktech.com/certificates/6af5d61e-bbeb-4d89-8d04-b60654d9de5f/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] text-boffin-mint hover:text-white transition-colors"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>CYBER ESSENTIALS VERIFIED</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href="https://itboffins.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-boffin-tangerine hover:text-white inline-flex items-center gap-1 transition-colors"
              >
                <span>itboffins.com</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
