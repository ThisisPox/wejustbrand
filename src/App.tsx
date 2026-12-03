import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PortfolioWallSection } from './components/PortfolioWallSection';
import { MarqueeStrip } from './components/MarqueeStrip';
import { ServicesSlideshow } from './components/ServicesSlideshow';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { ClientsStage } from './components/ClientsStage';
import { TestimonialsCarousel } from './components/TestimonialsCarousel';
import { StartProjectSection } from './components/StartProjectSection';
import { TipsSection } from './components/TipsSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { OutroSection } from './components/OutroSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [introKey, setIntroKey] = useState(0);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  const handleExploreClick = useCallback(() => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setIntroDone(false);
    setIntroKey((k) => k + 1);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full bg-transparent text-white pointer-events-none">
        <Navbar visible={introDone} />

        <main className="wjb-passthrough relative z-10">
          <HeroSection
            introKey={introKey}
            onIntroComplete={handleIntroComplete}
            onExploreClick={handleExploreClick}
          />

          <PortfolioWallSection />

          <MarqueeStrip />

          <ServicesSlideshow />

          <SelectedWorkSection />

          <HowItWorksSection />

          <ClientsStage />

          <TestimonialsCarousel />

          <StartProjectSection />

          <TipsSection />

          <FaqSection />

          <ContactSection onReplayIntro={handleReplayIntro} />

          <OutroSection onReplayIntro={handleReplayIntro} />
        </main>

        <FloatingWhatsApp visible={introDone} />
      </div>
    </MotionConfig>
  );
}
