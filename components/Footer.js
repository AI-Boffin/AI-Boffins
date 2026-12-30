'use client';

import { useState, useEffect } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Facebook,
  ArrowUp,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';
import Link from 'next/link';
import BoffinLogo from '@/components/BoffinLogo';

export default function Footer() {
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-boffin-void text-white border-t border-white/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a href="/" aria-label="AI Boffins home" className="inline-block">
              <BoffinLogo compact showSub={false} />
            </a>

            <p className="text-boffin-muted text-sm leading-relaxed">
              Practical AI workflows, ChatGPT &amp; Copilot crash courses, and permission-scoped MCP automations for UK SMEs. Dedicated AI division of{' '}
              <a
                href="https://itboffins.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline hover:text-boffin-tangerine transition-colors"
              >
                IT Boffins Ltd
              </a>
              .
            </p>

            <div className="flex flex-wrap gap-2 font-mono text-[10px] uppercase tracking-wider">
              <a
                href="https://registry.blockmarktech.com/certificates/6af5d61e-bbeb-4d89-8d04-b60654d9de5f/"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-boffin-mint/40 bg-boffin-mint/10 text-boffin-mint hover:bg-boffin-mint/20 px-2.5 py-1 inline-flex items-center gap-1 transition-colors"
              >
                <ShieldCheck className="h-3 w-3" />
                Cyber Essentials
              </a>
              <span className="border border-white/20 text-boffin-muted px-2.5 py-1">
                UK GDPR-Aware
              </span>
              <span className="border border-boffin-tangerine/40 text-boffin-tangerine px-2.5 py-1">
                Fixed Quotes
              </span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-boffin-tangerine mb-5">
              Explore
            </h3>
            <ul className="space-y-3 text-sm text-boffin-muted">
              <li>
                <a href="/#solutions" className="hover:text-white transition-colors">
                  AI Services
                </a>
              </li>
              <li>
                <a href="/#ai-lab" className="hover:text-white transition-colors">
                  Workflow Matcher
                </a>
              </li>
              <li>
                <a href="/#roi-calculator" className="hover:text-white transition-colors">
                  ROI Estimator
                </a>
              </li>
              <li>
                <a href="/#pricing" className="hover:text-white transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="/#case-studies" className="hover:text-white transition-colors">
                  Scenarios
                </a>
              </li>
              <li>
                <a href="/#faq" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Services & Sister Studio */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-boffin-tangerine mb-5">
              Capabilities
            </h3>
            <ul className="space-y-3 text-sm text-boffin-muted">
              <li>Customer Enquiry Assistant</li>
              <li>Lead &amp; Quote Follow-Up</li>
              <li>Admin &amp; Document Assistant</li>
              <li>AI Consultancy &amp; Crash Course</li>
              <li>Managed AI Starter Package</li>
              <li className="pt-1">
                <a
                  href="https://itboffins.com/free-tools/website-analyser"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-boffin-mint hover:text-white transition-colors font-mono text-xs"
                >
                  <span>Free Website Analyser</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-boffin-tangerine mb-5">
              Studio Contact
            </h3>

            <div className="space-y-3.5 text-sm">
              <div className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-boffin-tangerine mt-1 flex-shrink-0" />
                <div>
                  <a
                    href="tel:01908410917"
                    className="text-white hover:text-boffin-tangerine transition-colors font-mono"
                  >
                    01908 410917
                  </a>
                  <p className="text-boffin-muted/75 text-xs">Mon–Fri, 09:00–17:30 UK</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-boffin-mint mt-1 flex-shrink-0" />
                <div>
                  <a
                    href="mailto:info@aiboffins.co.uk"
                    className="text-white hover:text-boffin-mint transition-colors font-mono text-xs"
                  >
                    info@aiboffins.co.uk
                  </a>
                  <p className="text-boffin-muted/75 text-xs">Usually replies within 1 working day</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-boffin-cyan mt-1 flex-shrink-0" />
                <div className="text-boffin-muted text-xs leading-relaxed">
                  Unit 20, Tanners Drive, Blakelands,
                  <br />
                  Milton Keynes, MK14 5BN
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              <a
                href="https://linkedin.com/company/aiboffins"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="AI Boffins on LinkedIn"
                className="w-9 h-9 border border-white/20 flex items-center justify-center text-boffin-muted hover:border-boffin-tangerine hover:text-boffin-tangerine transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://www.facebook.com/aiboffins"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="AI Boffins on Facebook"
                className="w-9 h-9 border border-white/20 flex items-center justify-center text-boffin-muted hover:border-boffin-tangerine hover:text-boffin-tangerine transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-boffin-void">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 font-mono text-[11px] text-boffin-muted/80">
            <p>
              &copy; {currentYear} IT Boffins Ltd (trading as AI Boffins) · Co. No. 12408554 (England &amp; Wales)
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/privacy" className="hover:text-boffin-tangerine transition-colors">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-boffin-tangerine transition-colors">
                Terms
              </Link>
              <Link href="/cookies" className="hover:text-boffin-tangerine transition-colors">
                Cookies
              </Link>
              <Link href="/gdpr" className="hover:text-boffin-tangerine transition-colors">
                GDPR
              </Link>
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 border border-white/20 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-boffin-muted hover:border-boffin-mint hover:text-boffin-mint transition-colors"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
