import LegalPage from '@/components/LegalPage';

export const metadata = {
  title: 'Privacy Notice | AI Boffins',
  description:
    'How IT Boffins Ltd (trading as AI Boffins) handles website enquiries, personal data, and UK GDPR rights.',
  alternates: { canonical: '/privacy' },
  openGraph: {
    title: 'Privacy Notice | AI Boffins',
    description:
      'How IT Boffins Ltd (trading as AI Boffins) handles website enquiries, personal data, and UK GDPR rights.',
    url: '/privacy',
  },
};

const sections = [
  {
    heading: 'Who we are (Data Controller)',
    content:
      'AI Boffins is a trading name and dedicated AI division of IT Boffins Ltd, a company registered in England and Wales (Company No. 12408554). Registered office: Unit 20, Tanners Drive, Blakelands, Milton Keynes, MK14 5BN. For any questions about personal data or to exercise your rights, contact info@aiboffins.co.uk (or hello@itboffins.com) or call 01908 410917 (Mon–Fri, 09:00–17:30).',
  },
  {
    heading: 'Information you provide',
    content:
      'When you submit our enquiry form, we collect your name, email address, company name, optional phone number, service interest, and message so we can respond and discuss your requirements. You are not obliged to submit an enquiry, though without contact details we cannot reply. Please do not enter passwords, payment card details, special-category personal data, or confidential client files into the website enquiry form. Our interactive Workflow Matcher and ROI Estimator run entirely in your browser and do not send your inputs to any third-party AI provider.',
  },
  {
    heading: 'Lawful bases for processing',
    content:
      'Under UK GDPR and the Data Protection Act 2018, we rely on our legitimate interests in responding to business enquiries, preparing quotations, securing our website, and preventing spam or abuse. Where you ask us to prepare or enter into a service agreement, we rely on pre-contractual steps or performance of a contract. Accounting, tax, and statutory records are retained to meet UK legal obligations. Submitting an enquiry does not subscribe you to marketing emails; where consent is required for marketing, it is obtained separately.',
  },
  {
    heading: 'Service providers and data sharing',
    content:
      'We do not sell your personal information. To operate this website and answer enquiries, we use Vercel (website hosting and serverless request delivery), Plunk (transactional email delivery for enquiry form submissions), and Microsoft 365 (business email hosting for info@aiboffins.co.uk). Technical server logs (such as IP addresses for rate-limiting and abuse protection) are processed strictly to keep the site secure. For paid AI consultancy or automation projects, every AI and software provider involved is documented and agreed in writing before launch.',
  },
  {
    heading: 'Storage and international transfers',
    content:
      'Infrastructure locations depend on the hosting and email providers used; UK-only storage is not promised by default unless specifically configured for a paid project. Where personal data is transferred outside the UK, we ensure applicable UK transfer safeguards are in place (such as UK adequacy regulations, the UK International Data Transfer Agreement, or approved standard contractual clauses).',
  },
  {
    heading: 'Data retention',
    content:
      'We retain enquiry and client records only for as long as needed to answer your enquiry, deliver agreed services, resolve disputes, and meet UK statutory or accounting obligations (typically up to 6 years for financial and contract records). Unconverted enquiries are reviewed periodically and deleted when no longer required.',
  },
  {
    heading: 'Your UK GDPR rights and complaints',
    content:
      'Depending on the lawful basis, you have the right to request access to your personal data, correction of inaccurate data, erasure, restriction of processing, data portability, or to object to processing based on legitimate interests. You have an absolute right to object to direct marketing at any time. To exercise any right, email info@aiboffins.co.uk; we respond within one calendar month (subject to identity verification where necessary). You also have the right to lodge a complaint with the Information Commissioner’s Office (ICO) at ico.org.uk/make-a-complaint/.',
  },
  {
    heading: 'Cookies, automated decisions and updates',
    content:
      'This website does not set analytics, advertising, or marketing cookies — see our Cookie Notice for full details. We do not use the enquiry form to make solely automated decisions with legal or similarly significant effects. We keep this notice under review and update it when our services or processing practices change.',
  },
];

export default function Page() {
  return (
    <LegalPage
      title="Privacy Notice"
      introduction="How IT Boffins Ltd (trading as AI Boffins) handles enquiries, personal information, and your rights under UK GDPR."
      sections={sections}
    />
  );
}
