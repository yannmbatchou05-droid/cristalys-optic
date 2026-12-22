/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TargetAudienceSection } from './components/TargetAudienceSection';
import { MockupShowcaseSection } from './components/MockupShowcaseSection';
import { AccueilStorySection } from './components/AccueilStorySection';
import { CatalogSection } from './components/CatalogSection';
import { EyewearQuizSection } from './components/EyewearQuizSection';
import { BrandsSection } from './components/BrandsSection';
import { ServicesSection } from './components/ServicesSection';
import { InsuranceSection } from './components/InsuranceSection';
import { AgenciesSection } from './components/AgenciesSection';
import { AppointmentSection } from './components/AppointmentSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { SubtleChristmasOverlay } from './components/SubtleChristmasOverlay';
import { WavingSanta } from './components/WavingSanta';
import type { FrameCategory } from './data/siteData';

export default function App() {
  const [selectedModel, setSelectedModel] = useState('');
  const [catalogCategory, setCatalogCategory] = useState<FrameCategory>('Toutes');
  const [catalogSearch, setCatalogSearch] = useState('');
  const [santaTrigger, setSantaTrigger] = useState(0);

  useEffect(() => {
    const handleNavClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]');
      if (anchor) {
        setSantaTrigger((prev) => prev + 1);
      }
    };
    document.addEventListener('click', handleNavClick);
    return () => document.removeEventListener('click', handleNavClick);
  }, []);

  const handleSelectBrandFilter = (query: string, category: FrameCategory = 'Toutes') => {
    setCatalogCategory(category);
    setCatalogSearch(query);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0D0D10] relative">
      <SubtleChristmasOverlay />
      <Header />
      <main className="flex-1">
        <HeroSection />
        <TargetAudienceSection
          onSelectCategory={(cat) => {
            setCatalogSearch('');
            setCatalogCategory(cat);
          }}
        />
        <CatalogSection
          externalCategory={catalogCategory}
          externalSearch={catalogSearch}
          onCategoryChange={setCatalogCategory}
          onSelectForBooking={setSelectedModel}
        />
        <MockupShowcaseSection />
        <EyewearQuizSection onBookWithModel={setSelectedModel} />
        <BrandsSection onSelectBrandFilter={handleSelectBrandFilter} />
        <AccueilStorySection />
        <ServicesSection />
        <InsuranceSection />
        <AgenciesSection />
        <AppointmentSection selectedModel={selectedModel} />
      </main>
      <Footer />
      <WavingSanta triggerKey={santaTrigger} />
      <FloatingWhatsApp />
    </div>
  );
}
