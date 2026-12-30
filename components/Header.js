'use client';

import { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, ArrowRight, ExternalLink, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import BoffinLogo from '@/components/BoffinLogo';

const navLinks = [
  { label: 'Services', href: '/#solutions' },
  { label: 'AI Lab', href: '/#ai-lab' },
  { label: 'ROI Estimator', href: '/#roi-calculator' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'Work', href: '/#case-studies' },
  { label: 'FAQ', href: '/#faq' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Studio Telemetry Bar */}
      <div className="bg-boffin-void border-b border-white/10 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[11px] text-boffin-muted">
            <a
              href="tel:01908410917"
              className="inline-flex items-center gap-1.5 hover:text-boffin-tangerine transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-boffin-tangerine" />
              <span>01908 410917</span>
            </a>
            <a
              href="mailto:info@aiboffins.co.uk"
              className="inline-flex items-center gap-1.5 hover:text-boffin-mint transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-boffin-mint" />
              <span>info@aiboffins.co.uk</span>
            </a>
          </div>

          <div className="hidden md:flex items-center gap-4 font-mono text-[11px]">
            <span className="inline-flex items-center gap-2 text-boffin-muted">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-boffin-mint opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-boffin-mint"></span>
              </span>
              MILTON KEYNES, UK // PRACTICAL AI STUDIO
            </span>
            <span className="text-white/20">|</span>
            <a
              href="https://itboffins.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-boffin-tangerine hover:text-boffin-tangerine-hover transition-colors"
            >
              <span>ITBOFFINS.COM</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Architectural Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-boffin-harbour/95 backdrop-blur-md border-b border-white/15 shadow-2xl shadow-black/30'
            : 'bg-boffin-deep/90 backdrop-blur-sm border-b border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Brand Wordmark */}
            <a
              href="/"
              aria-label="AI Boffins home"
              onClick={() => setIsMenuOpen(false)}
              className="flex-shrink-0"
            >
              <BoffinLogo />
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-boffin-muted hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-boffin-tangerine hover:after:w-full after:transition-all after:duration-200"
                >
                  {link.label}
                </a>
              ))}

              {/* Legal dropdown */}
              <div className="relative group">
                <button
                  type="button"
                  className="inline-flex items-center gap-1 text-sm font-medium text-boffin-muted hover:text-white transition-colors py-1"
                >
                  <span>Legal</span>
                  <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
                </button>
                <div className="absolute top-full right-0 pt-2 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="bg-boffin-harbour border border-white/20 shadow-boffin-orange py-1">
                    <Link
                      href="/privacy"
                      className="block px-4 py-2.5 font-mono text-xs text-boffin-muted hover:bg-boffin-sailor hover:text-white transition-colors"
                    >
                      Privacy Notice
                    </Link>
                    <Link
                      href="/terms"
                      className="block px-4 py-2.5 font-mono text-xs text-boffin-muted hover:bg-boffin-sailor hover:text-white transition-colors"
                    >
                      Service Terms
                    </Link>
                    <Link
                      href="/cookies"
                      className="block px-4 py-2.5 font-mono text-xs text-boffin-muted hover:bg-boffin-sailor hover:text-white transition-colors"
                    >
                      Cookie Notice
                    </Link>
                    <Link
                      href="/gdpr"
                      className="block px-4 py-2.5 font-mono text-xs text-boffin-muted hover:bg-boffin-sailor hover:text-white transition-colors"
                    >
                      Data Protection
                    </Link>
                  </div>
                </div>
              </div>
            </nav>

            {/* Right Actions */}
            <div className="hidden lg:flex items-center gap-5">
              <div className="h-6 w-px bg-white/15" />
              <a
                href="/#contact"
                className="btn-boffin-primary text-sm px-5 py-2.5"
              >
                <span>Free AI Review</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <button
                type="button"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label={isMenuOpen ? 'Close navigation' : 'Open navigation'}
                aria-expanded={isMenuOpen}
                className="inline-flex items-center gap-2 border border-white/25 px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-white hover:border-boffin-tangerine hover:text-boffin-tangerine transition-colors"
              >
                <span>{isMenuOpen ? 'Close' : 'Menu'}</span>
                {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isMenuOpen && (
          <div className="lg:hidden bg-boffin-void border-t border-white/15 shadow-2xl">
            <div className="px-4 sm:px-6 py-6 space-y-2">
              {navLinks.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-between py-3 border-b border-white/10 text-base font-medium text-white hover:text-boffin-tangerine transition-colors"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-boffin-mint">0{idx + 1}</span>
                </a>
              ))}

              <div className="pt-4 pb-2">
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-boffin-muted/70 mb-2">
                  Legal & Compliance
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/privacy"
                    onClick={() => setIsMenuOpen(false)}
                    className="font-mono text-xs text-boffin-muted hover:text-white py-1.5"
                  >
                    Privacy Notice
                  </Link>
                  <Link
                    href="/terms"
                    onClick={() => setIsMenuOpen(false)}
                    className="font-mono text-xs text-boffin-muted hover:text-white py-1.5"
                  >
                    Service Terms
                  </Link>
                  <Link
                    href="/cookies"
                    onClick={() => setIsMenuOpen(false)}
                    className="font-mono text-xs text-boffin-muted hover:text-white py-1.5"
                  >
                    Cookie Notice
                  </Link>
                  <Link
                    href="/gdpr"
                    onClick={() => setIsMenuOpen(false)}
                    className="font-mono text-xs text-boffin-muted hover:text-white py-1.5"
                  >
                    Data Protection
                  </Link>
                </div>
              </div>

              <div className="pt-4 flex flex-col gap-3">
                <a
                  href="/#contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="btn-boffin-primary w-full justify-center"
                >
                  <span>Book Free AI Review</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="https://itboffins.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-boffin-outline w-full justify-center font-mono text-xs"
                >
                  <span>VISIT SISTER STUDIO: ITBOFFINS.COM</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
