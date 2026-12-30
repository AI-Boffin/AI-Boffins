import Header from '@/components/Header';
import Hero from '@/components/Hero';
import WorkflowMatcher from '@/components/WorkflowMatcher';
import Solutions from '@/components/Solutions';
import RoiCalculator from '@/components/RoiCalculator';
import HowItWorks from '@/components/HowItWorks';
import Pricing from '@/components/Pricing';
import CaseStudies from '@/components/CaseStudies';
import Trust from '@/components/Trust';
import Faq from '@/components/Faq';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-boffin-deep text-white">
      <Header />
      <Hero />
      <WorkflowMatcher />
      <Solutions />
      <RoiCalculator />
      <HowItWorks />
      <Pricing />
      <CaseStudies />
      <Trust />
      <Faq />
      <Contact />
      <Footer />
    </main>
  );
}
