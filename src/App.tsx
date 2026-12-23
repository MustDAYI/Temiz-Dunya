import React, { useState } from 'react';
import { Header, PageTab } from './components/Header.tsx';
import { MoneyPage } from './components/MoneyPage.tsx';
import { EnvironmentalPage } from './components/EnvironmentalPage.tsx';
import { FieldWorkPage } from './components/FieldWorkPage.tsx';
import { SourcesAccordion } from './components/SourcesAccordion.tsx';
import { Footer } from './components/Footer.tsx';
import { CalculationPeriod } from './lib/calculations.ts';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<PageTab>('para');
  const [selectedPeriod, setSelectedPeriod] = useState<CalculationPeriod>('1day');

  const handleTabChange = (tab: PageTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="site-wrapper">
      {/* Top Header: Para, Çevre, Biz ne yaptık */}
      <Header
        activeTab={activeTab}
        onSelectTab={handleTabChange}
      />

      <main id="main-content">
        {activeTab === 'para' ? (
          <MoneyPage
            selectedPeriod={selectedPeriod}
            onPeriodChange={setSelectedPeriod}
            onSelectTab={handleTabChange}
          />
        ) : activeTab === 'cevre' ? (
          /* Page 2: Çevre */
          <EnvironmentalPage
            onBackToMoney={() => handleTabChange('para')}
            onGoToFieldWork={() => handleTabChange('biz')}
          />
        ) : (
          /* Page 3: Biz ne yaptık */
          <FieldWorkPage onGoToEnvironment={() => handleTabChange('cevre')} />
        )}

        {/* Veri Kaynakları ve Yöntem Açıklamaları (Tüm sayfalarda mevcut) */}
        <SourcesAccordion />
      </main>

      {/* Alt Bilgi */}
      <Footer />
    </div>
  );
};

export default App;
