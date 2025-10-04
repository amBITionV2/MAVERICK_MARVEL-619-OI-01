"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'kn';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<Language, string>> = {
  // Navigation
  'nav.dashboard': { en: 'Dashboard', kn: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್' },
  'nav.weather': { en: 'Weather', kn: 'ಹವಾಮಾನ' },
  'nav.cropDoctor': { en: 'Crop Doctor', kn: 'ಬೆಳೆ ವೈದ್ಯರು' },
  'nav.scheduler': { en: 'Scheduler', kn: 'ವೇಳಾಪಟ್ಟಿ' },
  'nav.livestock': { en: 'Livestock', kn: 'ಪಶುಪಾಲನೆ' },
  'nav.irrigation': { en: 'Irrigation', kn: 'ನೀರಾವರಿ' },
  'nav.finance': { en: 'Finance', kn: 'ಹಣಕಾಸು' },
  'nav.schemeMitra': { en: 'Schemes', kn: 'ಯೋಜನೆಗಳು' },
  'nav.market': { en: 'Market', kn: 'ಮಾರುಕಟ್ಟೆ' },
  'nav.sellProduce': { en: 'Sell Produce', kn: 'ಉತ್ಪನ್ನ ಮಾರಾಟ' },
  'nav.marketplace': { en: 'Marketplace', kn: 'ಮಾರುಕಟ್ಟೆ ಸ್ಥಳ' },
  'nav.community': { en: 'Community', kn: 'ಸಮುದಾಯ' },
  'nav.mandiOwner': { en: 'Mandi Owner', kn: 'ಮಂಡಿ ಮಾಲೀಕರು' },
  
  // Dashboard
  'dashboard.title': { en: 'Krishimitraa', kn: 'ಕೃಷಿಮಿತ್ರಾ' },
  'dashboard.subtitle': { en: 'Your Digital Farming Companion', kn: 'ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಕೃಷಿ ಸಹಾಯಕ' },
  'dashboard.weather': { en: 'Weather Forecast', kn: 'ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ' },
  'dashboard.marketPrices': { en: 'Market Prices Today', kn: 'ಇಂದಿನ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು' },
  'dashboard.quickAccess': { en: 'Quick Access', kn: 'ತ್ವರಿತ ಪ್ರವೇಶ' },
  'dashboard.planning': { en: 'Planning & Finance', kn: 'ಯೋಜನೆ ಮತ್ತು ಹಣಕಾಸು' },
  'dashboard.operations': { en: 'Farm Operations', kn: 'ಕೃಷಿ ಕಾರ್ಯಾಚರಣೆಗಳು' },
  'dashboard.marketing': { en: 'Marketing & Sales', kn: 'ಮಾರ್ಕೆಟಿಂಗ್ ಮತ್ತು ಮಾರಾಟ' },
  
  // Weather
  'weather.temperature': { en: 'Temperature', kn: 'ತಾಪಮಾನ' },
  'weather.humidity': { en: 'Humidity', kn: 'ಆರ್ದ್ರತೆ' },
  'weather.rainfall': { en: 'Rainfall', kn: 'ಮಳೆ' },
  'weather.wind': { en: 'Wind Speed', kn: 'ಗಾಳಿಯ ವೇಗ' },
  'weather.today': { en: 'Today', kn: 'ಇಂದು' },
  
  // Crop Doctor
  'cropDoctor.title': { en: 'AI Crop Doctor', kn: 'ಎಐ ಬೆಳೆ ವೈದ್ಯರು' },
  'cropDoctor.subtitle': { en: 'Instant Disease Diagnosis & Treatment', kn: 'ತ್ವರಿತ ರೋಗ ರೋಗನಿರ್ಣಯ ಮತ್ತು ಚಿಕಿತ್ಸೆ' },
  'cropDoctor.upload': { en: 'Upload or Capture Image', kn: 'ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ಸೆರೆಹಿಡಿಯಿರಿ' },
  'cropDoctor.analyzing': { en: 'Analyzing image...', kn: 'ಚಿತ್ರವನ್ನು ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...' },
  'cropDoctor.diagnosis': { en: 'Diagnosis', kn: 'ರೋಗನಿರ್ಣಯ' },
  'cropDoctor.treatment': { en: 'Treatment Recommendations', kn: 'ಚಿಕಿತ್ಸಾ ಶಿಫಾರಸುಗಳು' },
  'cropDoctor.confidence': { en: 'Confidence', kn: 'ವಿಶ್ವಾಸ' },
  
  // Scheme Mitra
  'scheme.title': { en: 'Scheme Mitra', kn: 'ಯೋಜನೆ ಮಿತ್ರ' },
  'scheme.subtitle': { en: 'Government Schemes & Subsidies', kn: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಮತ್ತು ಸಬ್ಸಿಡಿಗಳು' },
  'scheme.askQuestion': { en: 'Ask about schemes...', kn: 'ಯೋಜನೆಗಳ ಬಗ್ಗೆ ಕೇಳಿ...' },
  'scheme.send': { en: 'Send', kn: 'ಕಳುಹಿಸಿ' },
  
  // Market
  'market.title': { en: 'Market Dashboard', kn: 'ಮಾರುಕಟ್ಟೆ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್' },
  'market.prices': { en: 'Live Prices', kn: 'ನೇರ ಬೆಲೆಗಳು' },
  'market.equipment': { en: 'Equipment Rental', kn: 'ಉಪಕರಣ ಬಾಡಿಗೆ' },
  'market.viewAll': { en: 'View All', kn: 'ಎಲ್ಲವನ್ನೂ ವೀಕ್ಷಿಸಿ' },
  
  // Common
  'common.loading': { en: 'Loading...', kn: 'ಲೋಡ್ ಆಗುತ್ತಿದೆ...' },
  'common.error': { en: 'Error', kn: 'ದೋಷ' },
  'common.success': { en: 'Success', kn: 'ಯಶಸ್ಸು' },
  'common.close': { en: 'Close', kn: 'ಮುಚ್ಚಿ' },
  'common.submit': { en: 'Submit', kn: 'ಸಲ್ಲಿಸಿ' },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'kn' : 'en');
  };

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}