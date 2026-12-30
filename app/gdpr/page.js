import LegalPage from '@/components/LegalPage';

export const metadata = {
  title: 'Data Protection & AI Governance | AI Boffins',
  description:
    'How IT Boffins Ltd (trading as AI Boffins) designs private-by-design, human-reviewed, UK GDPR-aware AI workflows.',
  alternates: { canonical: '/gdpr' },
  openGraph: {
    title: 'Data Protection & AI Governance | AI Boffins',
    description:
      'How IT Boffins Ltd (trading as AI Boffins) designs private-by-design, human-reviewed, UK GDPR-aware AI workflows.',
    url: '/gdpr',
  },
};

const sections = [
  {
    heading: 'Our governance model: Private, Human-Reviewed & Traceable',
    content:
      'AI Boffins follows IT Boffins Ltd’s three core governance principles for every business AI deployment: (1) Private by design — commercial/enterprise APIs and scoped permissions so data is minimised and not used to train public models; (2) Your team approves — draft-first workflows and human-in-the-loop sign-off before emails go to clients or financial records change; and (3) Traceable activity — clear documentation and audit visibility for every connected tool or MCP connector.',
  },
  {
    heading: 'Written data-flow documentation before launch',
    content:
      'AI tools are not automatically UK GDPR compliant simply because they run on a paid plan. Before any live workflow launches, we document in writing: exactly what data is sent to each provider, how long it is retained, whether provider training opt-out applies, who on your team can access it, and where human review sits. Where IT Boffins Ltd acts as a data processor on your instructions, appropriate Data Processing terms are agreed upfront.',
  },
  {
    heading: 'Cyber Essentials security baseline',
    content:
      'IT Boffins Ltd (Company No. 12408554) holds whole-organisation Cyber Essentials certification under the IASME scheme (certified 19 December 2026, independently verifiable via BlockMark Registry). We apply least-privilege API credentials, encrypted server-side environment variables, and strong access hygiene across every build.',
  },
  {
    heading: 'Training inputs, human oversight and DPIAs',
    content:
      'During AI crash courses and workshops, we use anonymised or sample business material wherever possible and equip staff with a clear Red / Amber / Green data rulebook. Because AI models are probabilistic, human review remains essential for customer communications, HR, finance, and regulated decisions. Higher-risk processing activities may require a Data Protection Impact Assessment (DPIA) led by your organisation as Data Controller.',
  },
  {
    heading: 'Practical consultancy, not formal legal advice',
    content:
      'Our guidance reflects practical UK GDPR and Data Protection Act 2018 implementation experience for SMEs, but does not constitute formal legal advice or statutory compliance certification. For website enquiry data rights, see our Privacy Notice, email info@aiboffins.co.uk, or visit the ICO at ico.org.uk/make-a-complaint/.',
  },
];

export default function Page() {
  return (
    <LegalPage
      title="Data Protection & AI Governance"
      introduction="How IT Boffins Ltd (trading as AI Boffins) builds private-by-design, human-reviewed AI workflows under UK data protection principles."
      sections={sections}
    />
  );
}
