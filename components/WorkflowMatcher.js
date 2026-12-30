'use client';

import { useState } from 'react';
import {
  ArrowRight,
  Bot,
  BarChart3,
  FileText,
  GraduationCap,
  Layers,
  ShieldCheck,
  Sparkles,
  Terminal,
  Clock,
  CheckCircle2,
  Cpu,
} from 'lucide-react';

const presetPrompts = [
  {
    id: 'enquiries',
    tag: 'ENQUIRIES',
    prompt: 'Website and email enquiries pile up out of hours and we lose jobs to faster competitors.',
  },
  {
    id: 'quotes',
    tag: 'SALES & QUOTES',
    prompt: 'We send plenty of quotes every week, but the team forgets to chase warm leads consistently.',
  },
  {
    id: 'admin',
    tag: 'ADMIN & DOCS',
    prompt: 'Staff lose hours every week writing up meeting notes, job sheets, and supplier invoices.',
  },
  {
    id: 'training',
    tag: 'TEAM SKILLS',
    prompt: 'People are dabbling with ChatGPT on their own and we need safe UK GDPR rules and proper training.',
  },
];

const blueprints = {
  enquiries: {
    title: 'Customer Enquiry Assistant',
    serviceKey: 'customer-enquiry',
    icon: Bot,
    setupTime: '1–2 days',
    price: 'From £59/mo (+ £399 setup)',
    summary:
      'Deploy an AI-assisted web & email triage assistant trained strictly on your services, coverage area, and FAQs, with instant structured handoff to your team.',
    nodes: [
      { step: '01 TRIGGER', title: 'Web Chat / Contact Form', sub: '24/7 customer enquiry arrives' },
      { step: '02 AI LAYER', title: 'Scoped Knowledge Lookup', sub: 'Answers FAQs & captures quote specs' },
      { step: '03 HANDOFF', title: 'Clean Office Alert', sub: 'Structured lead lands in Outlook / CRM' },
    ],
    tools: ['Isolated LLM Endpoint', 'Website Widget / Form API', 'Plunk / Outlook / CRM Alerts'],
    gdpr: 'Configured on private commercial APIs so visitor messages are never used to train public models.',
  },
  quotes: {
    title: 'Lead & Quote Follow-Up',
    serviceKey: 'lead-follow-up',
    icon: BarChart3,
    setupTime: '2–5 days',
    price: 'From £79/mo (+ £499 setup)',
    summary:
      'Connect your quote pipeline to smart follow-up sequences and AI-drafted plain-English chasers so warm leads never go silent.',
    nodes: [
      { step: '01 TRIGGER', title: 'Quote Sent / Unopened', sub: 'Day +2 and Day +7 timer rules' },
      { step: '02 AI LAYER', title: 'Tailored Draft Engine', sub: 'Personalised UK tone from quote context' },
      { step: '03 HANDOFF', title: '1-Click Team Send', sub: 'Weekly missed-lead summary & CRM sync' },
    ],
    tools: ['CRM / Xero Quote Hooks', 'AI Draft Generator', 'Outlook / Microsoft 365'],
    gdpr: 'Uses least-privilege API keys stored encrypted; humans approve sensitive client replies.',
  },
  admin: {
    title: 'Admin & Document Assistant',
    serviceKey: 'admin-documents',
    icon: FileText,
    setupTime: '2–5 days',
    price: 'From £69/mo (+ £449 setup)',
    summary:
      'Turn rough meeting transcripts, field notes, forms, and supplier PDFs into structured action lists, draft emails, and clean spreadsheet entries.',
    nodes: [
      { step: '01 TRIGGER', title: 'Transcript / PDF / Note', sub: 'Dropped into private team folder' },
      { step: '02 AI LAYER', title: 'Structured Extraction', sub: 'Applies your house templates & rules' },
      { step: '03 HANDOFF', title: 'Ready-to-Review Output', sub: 'Action list, draft email & log populated' },
    ],
    tools: ['Microsoft 365 / Copilot', 'Google Workspace', 'Custom Prompt & Template Pack'],
    gdpr: 'Commercial data protection keeps client records strictly inside your business workspace.',
  },
  training: {
    title: 'AI Consultancy & Crash Course',
    serviceKey: 'ai-training',
    icon: GraduationCap,
    setupTime: '2 hours / half day',
    price: 'From £360 (no setup fee)',
    summary:
      'A practical, jargon-free workshop for up to 8–20 staff covering ChatGPT, Copilot, prompting for real daily tasks, and clear UK data-safety boundaries.',
    nodes: [
      { step: '01 AUDIT', title: 'Workflow & Risk Check', sub: 'Pinpoint top 3 quick-win tasks' },
      { step: '02 SESSION', title: 'Hands-On Team Training', sub: 'Live prompting on real SME jobs' },
      { step: '03 PLAYBOOK', title: '30-Day Action Plan', sub: 'Role prompt pack + safe-use policy' },
    ],
    tools: ['ChatGPT Business / Plus', 'Microsoft Copilot', 'Custom Role Prompt Pack'],
    gdpr: 'Staff learn a simple Red / Amber / Green rulebook for what can and cannot be pasted into AI.',
  },
  starter: {
    title: 'Managed AI Starter Package',
    serviceKey: 'starter-package',
    icon: Layers,
    setupTime: '1–2 weeks',
    price: '£249/mo (+ £995 setup)',
    summary:
      'Combines a team AI crash course, one complete enquiry or admin workflow build, and 90 days of hands-on Milton Keynes optimisation and support.',
    nodes: [
      { step: '01 TRAIN', title: 'Team Crash Course', sub: 'Align everyone on safe, practical use' },
      { step: '02 BUILD', title: 'Core Workflow Deployed', sub: 'Enquiry, follow-up or admin pipeline' },
      { step: '03 EVOLVE', title: '90-Day Optimisation', sub: 'Usage check-ins, tweaks & human support' },
    ],
    tools: ['ChatGPT / Copilot', 'Bespoke Workflow Glue', 'Dedicated UK Support'],
    gdpr: 'Full data-handling checklist agreed upfront with human oversight built into every step.',
  },
};

function matchBlueprint(text) {
  const q = text.toLowerCase();
  const scores = { enquiries: 0, quotes: 0, admin: 0, training: 0, starter: 0 };

  if (/(enquir|chat|website|lead capture|whatsapp|out of hours|faq|booking|phone|reply|customer)/.test(q)) {
    scores.enquiries += (q.match(/(enquir|chat|website|lead capture|whatsapp|out of hours|faq|booking|phone|reply|customer)/g) || []).length;
  }
  if (/(quote|chase|follow.?up|sales|crm|pipeline|proposal|cold lead|xero|convert)/.test(q)) {
    scores.quotes += (q.match(/(quote|chase|follow.?up|sales|crm|pipeline|proposal|cold lead|xero|convert)/g) || []).length;
  }
  if (/(admin|meeting|note|invoice|pdf|document|spreadsheet|report|paperwork|transcript|job sheet|form)/.test(q)) {
    scores.admin += (q.match(/(admin|meeting|note|invoice|pdf|document|spreadsheet|report|paperwork|transcript|job sheet|form)/g) || []).length;
  }
  if (/(train|course|workshop|chatgpt|copilot|gdpr|safe|policy|prompt|learn|consult)/.test(q)) {
    scores.training += (q.match(/(train|course|workshop|chatgpt|copilot|gdpr|safe|policy|prompt|learn|consult)/g) || []).length;
  }
  if (/(everything|both|full|package|multiple|all of|not sure|overview)/.test(q)) {
    scores.starter += 4;
  }

  const ranked = Object.entries(scores)
    .filter(([, v]) => v > 0)
    .sort((a, b) => b[1] - a[1]);

  if (ranked.length === 0) return blueprints.starter;
  if (ranked.length >= 2 && ranked[0][1] === ranked[1][1] && ranked[0][0] !== 'starter') {
    return blueprints.starter;
  }
  return blueprints[ranked[0][0]];
}

export default function WorkflowMatcher() {
  const [inputText, setInputText] = useState(presetPrompts[0].prompt);
  const [selectedId, setSelectedId] = useState('enquiries');
  const [result, setResult] = useState(blueprints.enquiries);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const runAnalysis = (text, presetKey = null) => {
    if (!text.trim()) return;
    setIsAnalyzing(true);
    setTimeout(() => {
      const matched = presetKey ? blueprints[presetKey] : matchBlueprint(text);
      setResult(matched);
      setIsAnalyzing(false);
    }, 320);
  };

  const handlePresetClick = (preset) => {
    setSelectedId(preset.id);
    setInputText(preset.prompt);
    runAnalysis(preset.prompt, preset.id);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSelectedId('custom');
    runAnalysis(inputText);
  };

  const handleSendToContact = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('aiboffins:prefill', {
          detail: {
            service: result.serviceKey,
            note: `Workflow Matcher Blueprint: ${result.title}\nChallenge: ${inputText}`,
          },
        })
      );
    }
  };

  const ResultIcon = result.icon;

  return (
    <section
      id="ai-lab"
      className="py-20 md:py-28 bg-boffin-harbour border-b border-white/10 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-tech-dots opacity-35 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7 space-y-4">
            <div className="eyebrow-mono inline-flex items-center gap-2">
              <Cpu className="h-3.5 w-3.5" />
              <span>INTERACTIVE AI LAB // WORKFLOW MATCHER</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-[-0.03em]">
              Not sure where to start<span className="text-boffin-tangerine">?</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-boffin-muted text-base sm:text-lg leading-relaxed">
              Pick a common SME headache below — or type your own — and our blueprint matcher will map out a practical, UK GDPR-aware starting workflow in seconds.
            </p>
          </div>
        </div>

        {/* Interactive Split Workbench */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Clickable Prompts + Custom Input */}
          <div className="lg:col-span-5 space-y-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-boffin-mint mb-2">
              01 // PICK A BOTTLENECK OR DESCRIBE YOUR OWN
            </div>

            <div className="space-y-2.5">
              {presetPrompts.map((item) => {
                const isActive = selectedId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handlePresetClick(item)}
                    className={`w-full text-left p-4 border transition-all duration-150 group ${
                      isActive
                        ? 'bg-boffin-sailor border-boffin-tangerine shadow-boffin-orange'
                        : 'bg-boffin-deep/90 border-white/15 hover:border-white/40 hover:bg-boffin-sailor/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.16em] font-bold ${
                          isActive ? 'text-boffin-tangerine' : 'text-boffin-mint'
                        }`}
                      >
                        {item.tag}
                      </span>
                      <span className="font-mono text-[11px] text-white/70 group-hover:text-boffin-tangerine inline-flex items-center gap-1">
                        ASK <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                    <p className="text-sm text-white/95 leading-snug">{item.prompt}</p>
                  </button>
                );
              })}
            </div>

            {/* Custom Terminal Prompt Box */}
            <form
              onSubmit={handleSubmit}
              className="bg-boffin-void border border-white/20 p-4 space-y-3 mt-4"
            >
              <label
                htmlFor="workflow-matcher-input"
                className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-boffin-muted"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Terminal className="h-3.5 w-3.5 text-boffin-tangerine" />
                  OR TYPE YOUR OWN WORKFLOW PROBLEM
                </span>
                <span className="text-boffin-mint">RUNS LOCALLY</span>
              </label>
              <textarea
                id="workflow-matcher-input"
                rows={3}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="e.g. Our engineers send messy WhatsApp job notes and the office spends 2 hours retyping them into Xero..."
                className="w-full bg-boffin-deep border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-boffin-muted/50 focus:outline-none focus:border-boffin-mint resize-none"
              />
              <button type="submit" className="btn-boffin-primary w-full text-sm py-3">
                <Sparkles className="h-4 w-4" />
                <span>Generate Workflow Blueprint</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>

          {/* Right Column: Live Blueprint Output Plate */}
          <div className="lg:col-span-7">
            <div className="hud-corners bg-boffin-deep border border-white/20 shadow-boffin-mint-lg">
              {/* Plate Header */}
              <div className="px-6 py-4 bg-boffin-void border-b border-white/15 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-boffin-mint/15 border border-boffin-mint/40 flex items-center justify-center">
                    <ResultIcon className="h-5 w-5 text-boffin-mint" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-boffin-tangerine">
                      RECOMMENDED STARTING BLUEPRINT
                    </div>
                    <h3 className="font-display font-bold text-xl text-white">
                      {result.title}
                    </h3>
                  </div>
                </div>
                <div className="text-right font-mono">
                  <div className="text-sm font-bold text-boffin-mint">{result.price}</div>
                  <div className="text-[11px] text-boffin-muted inline-flex items-center gap-1">
                    <Clock className="h-3 w-3 text-boffin-tangerine" />
                    Setup: {result.setupTime}
                  </div>
                </div>
              </div>

              {/* Plate Content */}
              <div
                className={`p-6 space-y-6 transition-opacity duration-200 ${
                  isAnalyzing ? 'opacity-40' : 'opacity-100'
                }`}
              >
                <p className="text-boffin-muted text-base leading-relaxed">{result.summary}</p>

                {/* 3-Step Visual System Architecture Flow */}
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-boffin-muted/80 mb-3">
                    SYSTEM ARCHITECTURE FLOW
                  </div>
                  <div className="grid sm:grid-cols-3 gap-3">
                    {result.nodes.map((node, idx) => (
                      <div
                        key={node.step}
                        className="relative bg-boffin-harbour/90 border border-white/15 p-4"
                      >
                        <div className="font-mono text-[10px] text-boffin-tangerine font-bold mb-1">
                          {node.step}
                        </div>
                        <div className="text-sm font-bold text-white mb-1">{node.title}</div>
                        <div className="text-xs text-boffin-muted leading-snug">{node.sub}</div>
                        {idx < 2 && (
                          <div
                            aria-hidden="true"
                            className="hidden sm:flex absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 w-5 h-5 bg-boffin-void border border-boffin-mint/50 items-center justify-center text-boffin-mint font-mono text-[10px]"
                          >
                            →
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stack + UK GDPR Guardrail */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-boffin-void/80 border border-white/12 p-4">
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-boffin-cyan mb-2.5">
                      TYPICAL TOOLS INVOLVED
                    </div>
                    <ul className="space-y-2">
                      {result.tools.map((tool) => (
                        <li key={tool} className="flex items-center gap-2 text-xs text-white/90">
                          <CheckCircle2 className="h-3.5 w-3.5 text-boffin-mint flex-shrink-0" />
                          <span>{tool}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-boffin-mint/[0.06] border border-boffin-mint/30 p-4">
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-boffin-mint inline-flex items-center gap-1.5 mb-2">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      UK GDPR &amp; SAFETY GUARDRAIL
                    </div>
                    <p className="text-xs text-boffin-muted leading-relaxed">{result.gdpr}</p>
                  </div>
                </div>

                {/* Action Bar */}
                <div className="pt-4 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <span className="font-mono text-[11px] text-boffin-muted">
                    Want us to scope this for your exact tools?
                  </span>
                  <a
                    href="/#contact"
                    onClick={handleSendToContact}
                    className="btn-boffin-mint text-sm py-3 px-5 whitespace-nowrap"
                  >
                    <span>Send Blueprint for Free Review</span>
                    <ArrowRight className="h-4 w-4" />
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
