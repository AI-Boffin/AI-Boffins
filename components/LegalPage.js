import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function LegalPage({ title, introduction, sections }) {
  return (
    <main className="min-h-screen bg-boffin-deep text-white">
      <Header />
      <section className="bg-boffin-void border-b border-white/15 py-16 md:py-20 bg-tech-grid">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="eyebrow-mono mb-3">LEGAL &amp; COMPLIANCE</div>
          <h1 className="font-display font-bold text-4xl md:text-5xl text-white tracking-[-0.03em] mb-4">
            {title}
            <span className="text-boffin-tangerine">.</span>
          </h1>
          <p className="text-lg text-boffin-muted max-w-2xl">{introduction}</p>
          <p className="mt-6 font-mono text-xs text-boffin-mint">
            Last updated: 30 December 2026 · Operated by IT Boffins Ltd (Company No. 12408554)
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {sections.map(({ heading, content }, idx) => (
            <section
              key={heading}
              className="bg-boffin-harbour/70 border border-white/15 p-6 sm:p-8"
            >
              <div className="font-mono text-[10px] text-boffin-tangerine uppercase tracking-[0.16em] mb-1">
                SECTION 0{idx + 1}
              </div>
              <h2 className="font-display font-bold text-2xl text-white mb-4">{heading}</h2>
              <div className="text-boffin-muted leading-relaxed space-y-4 text-sm sm:text-base">
                {content}
              </div>
            </section>
          ))}

          <nav
            aria-label="Related legal information"
            className="flex flex-wrap gap-4 pt-4 border-t border-white/15 font-mono text-xs"
          >
            <Link href="/privacy" className="text-boffin-mint hover:text-boffin-tangerine underline">
              Privacy notice
            </Link>
            <Link href="/cookies" className="text-boffin-mint hover:text-boffin-tangerine underline">
              Cookie notice
            </Link>
            <Link href="/terms" className="text-boffin-mint hover:text-boffin-tangerine underline">
              Service terms
            </Link>
            <Link href="/gdpr" className="text-boffin-mint hover:text-boffin-tangerine underline">
              Data protection
            </Link>
            <a
              href="https://ico.org.uk/make-a-complaint/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-boffin-tangerine hover:text-white underline"
            >
              Contact the ICO
            </a>
            <a
              href="mailto:info@aiboffins.co.uk"
              className="text-boffin-tangerine hover:text-white underline"
            >
              Contact AI Boffins
            </a>
          </nav>
        </div>
      </section>
      <Footer />
    </main>
  );
}
