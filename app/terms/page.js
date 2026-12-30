import LegalPage from '@/components/LegalPage';

export const metadata = {
  title: 'Website & Service Terms | AI Boffins',
  description:
    'Terms of service for IT Boffins Ltd (trading as AI Boffins) covering quotations, VAT, AI solutions, IP, and governing law.',
  alternates: { canonical: '/terms' },
  openGraph: {
    title: 'Website & Service Terms | AI Boffins',
    description:
      'Terms of service for IT Boffins Ltd (trading as AI Boffins) covering quotations, VAT, AI solutions, IP, and governing law.',
    url: '/terms',
  },
};

const sections = [
  {
    heading: 'Company information and enquiries',
    content:
      'This website is operated by IT Boffins Ltd (Company No. 12408554, registered in England and Wales; registered office: Unit 20, Tanners Drive, Blakelands, Milton Keynes, MK14 5BN), trading as AI Boffins. Submitting an enquiry, using our interactive tools, or booking a free AI review does not create a binding paid contract. Paid work begins only once a written proposal or quotation is accepted and any agreed deposit is paid.',
  },
  {
    heading: 'Quotations, pricing and VAT',
    content:
      'Published website prices are indicative starting prices in pounds sterling (GBP) and are exclusive of VAT unless stated otherwise. Written proposals and estimates are valid for 30 days from issue and confirm the exact scope, build fee, any applicable VAT, ongoing support fee, third-party API or licence charges, and travel costs before you commit. Setup projects typically require a 50% deposit upon acceptance, with the balance due on agreed completion milestones.',
  },
  {
    heading: 'Scope, timelines and support',
    content:
      'Your written proposal specifies deliverables, dependencies, approvals, support hours (normally Mon–Fri, 09:00–17:30 UK time), and any minimum term (such as the 3-month minimum term on our Managed AI Starter Package). Ongoing monthly support plans otherwise operate on a monthly rolling basis with 30 days’ written notice to cancel. Delivery timelines depend on timely access to systems, source material, and sign-off. Indicative time-saved or ROI figures shown on this website are illustrations only and not guaranteed financial results.',
  },
  {
    heading: 'AI consultancy, automation and probabilistic outputs',
    content:
      'AI models and automated workflows are probabilistic by nature. In line with IT Boffins Ltd’s standard terms, we do not guarantee 100% accuracy of AI-generated outputs (including enquiry drafts, summaries, or document extractions). Outputs should be checked by a human before sending to customers or relying on them for commercial, legal, financial, medical, or regulated decisions. You remain responsible for ensuring your organisation’s operational use of AI tools complies with UK GDPR, industry regulations, and applicable law.',
  },
  {
    heading: 'Intellectual property and client material',
    content:
      'You warrant that you have permission to provide any documents, data, or brand assets supplied for a project, and you retain all rights in your material. Upon full payment, you own the bespoke deliverables and unique content created specifically for you. IT Boffins Ltd retains ownership of its underlying libraries, reusable workflow patterns, frameworks, and starter kits, granting you a perpetual, non-exclusive licence to use them within your delivered solution.',
  },
  {
    heading: 'Third-party infrastructure and licences',
    content:
      'AI workflows may rely on third-party infrastructure and AI providers (such as Microsoft 365, OpenAI, Vercel, Plunk, AWS, Azure, Xero, or CRM platforms) governed by those providers’ own terms and availability. While we architect workflows cleanly and monitor agreed support plans, we cannot guarantee uninterrupted uptime of third-party cloud platforms.',
  },
  {
    heading: 'Cancellation, refunds and consumer rights',
    content:
      'Deposit terms, milestone payments, notice periods, and refund rules are confirmed in your written proposal before work starts. Where mandatory statutory consumer rights apply under UK law (including the Consumer Rights Act 2015), nothing in these terms limits or excludes those rights.',
  },
  {
    heading: 'Limitation of liability',
    content:
      'To the fullest extent permitted by law, IT Boffins Ltd’s total aggregate liability under any paid service agreement is limited to the fees paid by you for the specific service giving rise to the claim, and excludes indirect or consequential loss such as loss of profit or revenue. Nothing in these terms excludes or limits liability for death or personal injury caused by negligence, fraud, fraudulent misrepresentation, or any liability that cannot lawfully be excluded.',
  },
  {
    heading: 'Governing law and contact',
    content:
      'These terms and any dispute arising out of or in connection with them are governed by the laws of England and Wales, and the courts of England and Wales have exclusive jurisdiction. For questions or notices, contact info@aiboffins.co.uk or call 01908 410917.',
  },
];

export default function Page() {
  return (
    <LegalPage
      title="Website & Service Terms"
      introduction="How enquiries, fixed quotations, AI deliverables, and paid agreements work with IT Boffins Ltd (trading as AI Boffins)."
      sections={sections}
    />
  );
}
