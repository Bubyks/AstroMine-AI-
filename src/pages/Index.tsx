import StarBackground from "@/components/StarBackground";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import IdeaSection from "@/components/sections/IdeaSection";
import EcoCounterSection from "@/components/sections/EcoCounterSection";

import AsteroidsSection from "@/components/sections/AsteroidsSection";
import NewsSection from "@/components/sections/NewsSection";
import SolarSystemSection from "@/components/sections/SolarSystemSection";
import PricingSection from "@/components/sections/PricingSection";
import ContactSection from "@/components/sections/ContactSection";
import AIChatPanel from "@/components/AIChatPanel";
import { LanguageProvider } from "@/i18n/LanguageContext";

const Index = () => (
  <LanguageProvider>
    <div className="relative min-h-screen">
      <StarBackground />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <IdeaSection />
        <EcoCounterSection />
        
        <AsteroidsSection />
        <NewsSection />
        <SolarSystemSection />
        <PricingSection />
        <ContactSection />
      </main>
      <AIChatPanel />
    </div>
  </LanguageProvider>
);

export default Index;
