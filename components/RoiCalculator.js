'use client';

import { useState, useMemo } from 'react';
import { ArrowRight, Calculator, Clock, PoundSterling, Sparkles, Sliders } from 'lucide-react';

const bottleneckOptions = [
  { id: 'customer-enquiry', label: 'Missed / Slow Enquiries' },
  { id: 'lead-follow-up', label: 'Unchased Quotes & Leads' },
  { id: 'admin-documents', label: 'Meeting Notes & Paperwork' },
  { id: 'ai-training', label: 'Safe Team AI Adoption' },
];

export default function RoiCalculator() {
  const [teamSize, setTeamSize] = useState(8);
  const [weeklyAdminHours, setWeeklyAdminHours] = useState(4);
  const [hourlyRate, setHourlyRate] = useState(28);
  const [selectedFocus, setSelectedFocus] = useState(['customer-enquiry', 'admin-documents']);

  const toggleFocus = (id) => {
    setSelectedFocus((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  };

  const metrics = useMemo(() => {
    // Realistic conservative 40% reduction on repetitive tasks
    const totalWeeklyHours = teamSize * weeklyAdminHours;
    const savedWeeklyHours = Math.round(totalWeeklyHours * 0.4);
    const savedMonthlyHours = Math.round(savedWeeklyHours * 4.33);
    const savedAnnualHours = savedWeeklyHours * 48; // 48 working weeks
    const annualValue = savedAnnualHours * hourlyRate;

    let recommendedName = 'AI Consultancy & Crash Course';
    let recommendedPrice = '£360 one-off';
    let recommendedServiceKey = 'ai-training';

    if (selectedFocus.length >= 2 || teamSize >= 10) {
      recommendedName = 'Managed AI Starter Package';
      recommendedPrice = '£249/mo (+ £995 setup)';
      recommendedServiceKey = 'starter-package';
    } else if (selectedFocus[0] === 'customer-enquiry') {
      recommendedName = 'Customer Enquiry Assistant';
      recommendedPrice = 'From £59/mo (+ £399 setup)';
      recommendedServiceKey = 'customer-enquiry';
    } else if (selectedFocus[0] === 'lead-follow-up') {
      recommendedName = 'Lead & Quote Follow-Up';
      recommendedPrice = 'From £79/mo (+ £499 setup)';
      recommendedServiceKey = 'lead-follow-up';
    } else if (selectedFocus[0] === 'admin-documents') {
      recommendedName = 'Admin & Document Assistant';
      recommendedPrice = 'From £69/mo (+ £449 setup)';
      recommendedServiceKey = 'admin-documents';
    }

    return {
      savedWeeklyHours,
      savedMonthlyHours,
      savedAnnualHours,
      annualValue,
      recommendedName,
      recommendedPrice,
      recommendedServiceKey,
    };
  }, [teamSize, weeklyAdminHours, hourlyRate, selectedFocus]);

  const handleApplyToContact = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('aiboffins:prefill', {
          detail: {
            service: metrics.recommendedServiceKey,
            note: `ROI Estimate: Team of ${teamSize}, ~${weeklyAdminHours} hrs/person/week repetitive admin (est. ${metrics.savedMonthlyHours} hrs/mo reclaimable). Interested in ${metrics.recommendedName}.`,
          },
        })
      );
    }
  };

  return (
    <section
      id="roi-calculator"
      className="py-20 md:py-28 bg-boffin-sailor border-b border-white/10 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-tech-grid opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-4 max-w-2xl">
            <div className="eyebrow-mono inline-flex items-center gap-2">
              <Calculator className="h-3.5 w-3.5" />
              <span>INTERACTIVE DIAGNOSTIC // ROI ESTIMATOR</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-[-0.03em]">
              See what practical AI could give back to your team
              <span className="text-boffin-tangerine">.</span>
            </h2>
          </div>
          <p className="text-boffin-muted max-w-md text-base leading-relaxed">
            Adjust the sliders to model a conservative 40% reduction in repetitive admin, enquiry triage, and follow-up work.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Controls Panel */}
          <div className="lg:col-span-7 bg-boffin-deep border border-white/20 p-6 sm:p-8 space-y-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-boffin-mint inline-flex items-center gap-2">
                <Sliders className="h-4 w-4" />
                CONFIGURE TEAM PARAMETERS
              </span>
              <span className="font-mono text-[11px] text-boffin-muted">LIVE CALCULATION</span>
            </div>

            {/* Slider 1: Team size */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label htmlFor="roi-team-size" className="text-sm font-semibold text-white">
                  People handling enquiries, quotes or admin
                </label>
                <span className="font-mono text-lg font-bold text-boffin-tangerine">
                  {teamSize} {teamSize === 1 ? 'person' : 'people'}
                </span>
              </div>
              <input
                id="roi-team-size"
                type="range"
                min={1}
                max={40}
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                className="boffin-slider"
              />
              <div className="flex justify-between font-mono text-[10px] text-boffin-muted/70">
                <span>1</span>
                <span>10</span>
                <span>20</span>
                <span>30</span>
                <span>40</span>
              </div>
            </div>

            {/* Slider 2: Weekly repetitive hours */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label htmlFor="roi-hours" className="text-sm font-semibold text-white">
                  Repetitive admin &amp; follow-up hours / person / week
                </label>
                <span className="font-mono text-lg font-bold text-boffin-mint">
                  {weeklyAdminHours} hrs/wk
                </span>
              </div>
              <input
                id="roi-hours"
                type="range"
                min={1}
                max={15}
                value={weeklyAdminHours}
                onChange={(e) => setWeeklyAdminHours(Number(e.target.value))}
                className="boffin-slider"
              />
              <div className="flex justify-between font-mono text-[10px] text-boffin-muted/70">
                <span>1 hr</span>
                <span>5 hrs</span>
                <span>10 hrs</span>
                <span>15 hrs</span>
              </div>
            </div>

            {/* Slider 3: Blended hourly cost */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label htmlFor="roi-rate" className="text-sm font-semibold text-white">
                  Average blended staff time value (£/hour)
                </label>
                <span className="font-mono text-lg font-bold text-boffin-cyan">
                  £{hourlyRate}/hr
                </span>
              </div>
              <input
                id="roi-rate"
                type="range"
                min={15}
                max={65}
                step={1}
                value={hourlyRate}
                onChange={(e) => setHourlyRate(Number(e.target.value))}
                className="boffin-slider"
              />
              <div className="flex justify-between font-mono text-[10px] text-boffin-muted/70">
                <span>£15/hr</span>
                <span>£30/hr</span>
                <span>£45/hr</span>
                <span>£65/hr</span>
              </div>
            </div>

            {/* Focus Area Checkboxes */}
            <div className="space-y-3 pt-2">
              <div className="text-sm font-semibold text-white">
                Where does work slow down most?
              </div>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {bottleneckOptions.map((opt) => {
                  const active = selectedFocus.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => toggleFocus(opt.id)}
                      className={`px-3.5 py-2.5 text-left text-xs font-mono uppercase tracking-wider border transition-all ${
                        active
                          ? 'bg-boffin-tangerine text-boffin-tangerine-ink border-boffin-tangerine font-bold'
                          : 'bg-boffin-void/60 text-boffin-muted border-white/15 hover:border-white/40'
                      }`}
                    >
                      {active ? '[✓] ' : '[ ] '}
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live HUD Readout Column */}
          <div className="lg:col-span-5 hud-corners bg-boffin-void border border-white/25 shadow-boffin-orange-lg p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-boffin-tangerine">
                  ESTIMATED IMPACT READOUT
                </span>
                <Sparkles className="h-4 w-4 text-boffin-mint" />
              </div>

              {/* Primary Stat Cards */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-boffin-deep border border-white/15 p-4">
                  <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-boffin-muted mb-2">
                    <Clock className="h-3.5 w-3.5 text-boffin-mint" />
                    HOURS / MONTH
                  </div>
                  <div className="font-display text-3xl sm:text-4xl font-bold text-boffin-mint">
                    {metrics.savedMonthlyHours}
                  </div>
                  <div className="font-mono text-[10px] text-boffin-muted/80 mt-1">
                    ~{metrics.savedWeeklyHours} hrs / week
                  </div>
                </div>

                <div className="bg-boffin-deep border border-white/15 p-4">
                  <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-boffin-muted mb-2">
                    <PoundSterling className="h-3.5 w-3.5 text-boffin-tangerine" />
                    ANNUAL VALUE
                  </div>
                  <div className="font-display text-3xl sm:text-4xl font-bold text-white">
                    £{metrics.annualValue.toLocaleString('en-GB')}
                  </div>
                  <div className="font-mono text-[10px] text-boffin-muted/80 mt-1">
                    {metrics.savedAnnualHours.toLocaleString('en-GB')} hrs / year
                  </div>
                </div>
              </div>

              {/* Recommended Starting Stack */}
              <div className="bg-boffin-harbour border border-boffin-mint/40 p-5 space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-boffin-mint">
                  RECOMMENDED STARTING POINT
                </div>
                <div className="font-display font-bold text-xl text-white">
                  {metrics.recommendedName}
                </div>
                <div className="font-mono text-sm text-boffin-tangerine font-bold">
                  {metrics.recommendedPrice}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <a
                href="/#contact"
                onClick={handleApplyToContact}
                className="btn-boffin-primary w-full justify-center py-4 text-sm"
              >
                <span>Pre-Fill This In My Free AI Review</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <p className="font-mono text-[10px] text-boffin-muted/75 leading-relaxed">
                * Indicative illustration assuming a conservative 40% efficiency saving across 48 working weeks. Runs locally in your browser (no data sent externally). Prices shown exclude VAT; exact scope and net time savings are confirmed during your free AI review.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
