import LegalPage from '@/components/LegalPage';

export const metadata = {
  title: 'Cookie Notice | AI Boffins',
  description:
    'How aiboffins.co.uk handles cookies, browser storage, PECR compliance, and external links.',
  alternates: { canonical: '/cookies' },
  openGraph: {
    title: 'Cookie Notice | AI Boffins',
    description:
      'How aiboffins.co.uk handles cookies, browser storage, PECR compliance, and external links.',
    url: '/cookies',
  },
};

const sections = [
  {
    heading: 'No optional tracking cookies on this site',
    content:
      'This website (aiboffins.co.uk), operated by IT Boffins Ltd, does not set analytics, advertising, or marketing cookies. It does not load Google Analytics, Google Ads, Meta Pixel, or third-party ad trackers, which is why no intrusive cookie consent banner is required. Our interactive Workflow Matcher and ROI Estimator store your inputs only in temporary in-memory page state and clear automatically when you leave or refresh the page.',
  },
  {
    heading: 'UK PECR and future consent standards',
    content:
      'Under the UK Privacy and Electronic Communications Regulations (PECR) and UK GDPR, optional cookies or similar browser storage require clear prior consent. Visiting this website is never treated as implied consent. In line with IT Boffins Ltd’s privacy-first standard on itboffins.com, if optional analytics or marketing tools are ever introduced on aiboffins.co.uk, they will remain denied by default until you actively opt in via a dedicated cookie preferences control.',
  },
  {
    heading: 'Strictly necessary hosting & security',
    content:
      'Our hosting provider (Vercel) processes standard technical HTTP requests and network-level security signals strictly necessary to serve pages safely over HTTPS and prevent abuse. No advertising profiles are built from these technical requests.',
  },
  {
    heading: 'External links',
    content:
      'Links to our sister website (itboffins.com, including the Free Website Analyser), our BlockMark Cyber Essentials certificate, LinkedIn, Facebook, or the ICO open external websites governed by their own cookie and privacy policies. Linking to those sites does not place their cookies on aiboffins.co.uk.',
  },
  {
    heading: 'Browser controls and questions',
    content:
      'You can inspect, block, or clear cookies and site data at any time through your browser settings. For questions about this notice, contact info@aiboffins.co.uk or read the ICO’s public guidance at ico.org.uk/for-the-public/online/cookies/.',
  },
];

export default function Page() {
  return (
    <LegalPage
      title="Cookie Notice"
      introduction="Plain-English overview of cookies, browser storage, PECR compliance, and external links on aiboffins.co.uk."
      sections={sections}
    />
  );
}
