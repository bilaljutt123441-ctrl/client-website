import {useState} from 'react';
import {MotionConfig} from 'motion/react';
import {AboutSection} from './components/AboutSection';
import {ContactSection} from './components/ContactSection';
import {CtaBanner} from './components/CtaBanner';
import {FloatingWhatsApp} from './components/FloatingWhatsApp';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {HighlightsBar} from './components/HighlightsBar';
import {InspirationSection} from './components/InspirationSection';
import {PortfolioSection} from './components/PortfolioSection';
import {ServicesSection} from './components/ServicesSection';
import {SERVICES} from './data/businessData';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].title);

  const navigateToContactWithService = (serviceTitle?: string) => {
    if (serviceTitle) {
      setSelectedService(serviceTitle);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F2EC] text-[#25211D]">
        <Header onQuoteClick={() => navigateToContactWithService()} />

        <main>
          <Hero />
          <HighlightsBar />
          <ServicesSection onSelectService={navigateToContactWithService} />
          <AboutSection />
          <PortfolioSection onDiscussProject={navigateToContactWithService} />
          <InspirationSection onSelectInspiration={navigateToContactWithService} />
          <CtaBanner />
          <ContactSection
            selectedService={selectedService}
            onServiceChange={setSelectedService}
          />
        </main>

        <Footer onSelectService={navigateToContactWithService} />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
