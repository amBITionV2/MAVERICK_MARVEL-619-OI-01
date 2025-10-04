"use client";

import { Navigation } from '@/components/Navigation';
import { WeatherWidget } from '@/components/WeatherWidget';
import { MarketPricesWidget } from '@/components/MarketPricesWidget';
import { QuickAccessCard } from '@/components/QuickAccessCard';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import {
  Stethoscope,
  FileText,
  Tractor,
  Users,
  Sprout,
  Coins,
  ShieldCheck,
  Award,
  Cloud,
  Calendar,
  Heart,
  Droplets,
  Package,
  TrendingUp,
  Wheat,
  Home as HomeIcon
 } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const { t, language } = useLanguage();

  // Planning & Finance (Pre-Cultivation)
  const planningItems = [
    {
      title: language === 'kn' ? 'ಯೋಜನೆ ಮಿತ್ರ' : 'Scheme Mitra',
      description: language === 'kn' 
        ? 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಮತ್ತು ಸಬ್ಸಿಡಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ'
        : 'Explore government schemes & subsidies',
      icon: FileText,
      href: '/scheme-mitra',
      color: 'bg-blue-600'
    },
    {
      title: language === 'kn' ? 'ಸಾಲ ಮತ್ತು ವಿಮೆ' : 'Loans & Insurance',
      description: language === 'kn'
        ? 'ಸಾಲಗಳು ಮತ್ತು ಬೆಳೆ ವಿಮೆಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ'
        : 'Apply for microloans & crop insurance',
      icon: ShieldCheck,
      href: '/finance',
      color: 'bg-cyan-600'
    },
    {
      title: language === 'kn' ? 'ಕೃಷಿ ಮಾರುಕಟ್ಟೆ' : 'Agri Marketplace',
      description: language === 'kn'
        ? 'ಬೀಜಗಳು, ಗೊಬ್ಬರಗಳು ಮತ್ತು ಉತ್ಪನ್ನಗಳನ್ನು ಖರೀದಿಸಿ'
        : 'Buy seeds, fertilizers & inputs',
      icon: Coins,
      href: '/marketplace',
      color: 'bg-emerald-600'
    }
  ];

  // Farm Operations (Cultivation)
  const operationsItems = [
    {
      title: language === 'kn' ? 'ಹವಾಮಾನ ಮತ್ತು ಸಲಹೆ' : 'Weather & Advisory',
      description: language === 'kn'
        ? 'ಮುನ್ಸೂಚನೆ ಮತ್ತು ಬೆಳೆ ಸಲಹೆಗಳನ್ನು ಪಡೆಯಿರಿ'
        : 'Get forecasts and crop advisories',
      icon: Cloud,
      href: '/weather',
      color: 'bg-sky-600'
    },
    {
      title: language === 'kn' ? 'ಎಐ ಬೆಳೆ ವೈದ್ಯರು' : 'AI Crop Doctor',
      description: language === 'kn' 
        ? 'ರೋಗಗಳನ್ನು ತ್ವರಿತವಾಗಿ ಗುರುತಿಸಿ ಮತ್ತು ಚಿಕಿತ್ಸೆಯನ್ನು ಪಡೆಯಿರಿ' 
        : 'Instant disease diagnosis & treatment',
      icon: Stethoscope,
      href: '/crop-doctor',
      color: 'bg-green-600'
    },
    {
      title: language === 'kn' ? 'ಕೃಷಿ ವೇಳಾಪಟ್ಟಿ' : 'Farm Scheduler',
      description: language === 'kn'
        ? 'ಕಾರ್ಯಗಳನ್ನು ಯೋಜಿಸಿ ಮತ್ತು ಜ್ಞಾಪನೆಗಳನ್ನು ಪಡೆಯಿರಿ'
        : 'Plan tasks and get reminders',
      icon: Calendar,
      href: '/scheduler',
      color: 'bg-purple-600'
    },
    {
      title: language === 'kn' ? 'ನೀರಾವರಿ ನಿರ್ವಹಣೆ' : 'Irrigation Management',
      description: language === 'kn'
        ? 'ನೀರಿನ ಬಳಕೆಯನ್ನು ಆಪ್ಟಿಮೈಸ್ ಮಾಡಿ'
        : 'Optimize water usage',
      icon: Droplets,
      href: '/irrigation',
      color: 'bg-blue-500'
    },
    {
      title: language === 'kn' ? 'ಮಣ್ಣಿನ ಆರೋಗ್ಯ' : 'Soil Health',
      description: language === 'kn'
        ? 'ಮಣ್ಣಿನ ಆರೋಗ್ಯ ವರದಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ನಿರ್ವಹಿಸಿ'
        : 'Check & manage soil health reports',
      icon: Sprout,
      href: '/soil-health',
      color: 'bg-amber-600'
    },
    {
      title: language === 'kn' ? 'ಪಶುಪಾಲನೆ ಆರೈಕೆ' : 'Livestock Care',
      description: language === 'kn'
        ? 'ಪಶುಗಳ ಆರೋಗ್ಯ ಮತ್ತು ಲಸಿಕೆ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ'
        : 'Track animal health & vaccinations',
      icon: Heart,
      href: '/livestock',
      color: 'bg-orange-600'
    }
  ];

  // Marketing & Sales (Harvest & Post-Harvest)
  const marketingItems = [
    {
      title: language === 'kn' ? 'ಮಂಡಿ ಬೆಲೆಗಳು' : 'Mandi Prices',
      description: language === 'kn'
        ? 'ನೇರ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು ಮತ್ತು ಪ್ರವೃತ್ತಿಗಳು'
        : 'Live market prices & trends',
      icon: TrendingUp,
      href: '/market',
      color: 'bg-green-600'
    },
    {
      title: language === 'kn' ? 'ನೇರ ಮಾರಾಟ' : 'Direct Sales',
      description: language === 'kn'
        ? 'ನಿಮ್ಮ ಉತ್ಪನ್ನವನ್ನು ನೇರವಾಗಿ ಖರೀದಿದಾರರಿಗೆ ಮಾರಾಟ ಮಾಡಿ'
        : 'Sell your produce directly to buyers',
      icon: Package,
      href: '/sell-produce',
      color: 'bg-indigo-600'
    },
    {
      title: language === 'kn' ? 'ಉಪಕರಣ ಬಾಡಿಗೆ' : 'Equipment Rental',
      description: language === 'kn'
        ? 'ಟ್ರಾಕ್ಟರ್ ಮತ್ತು ಯಂತ್ರೋಪಕರಣಗಳನ್ನು ಬುಕ್ ಮಾಡಿ'
        : 'Book tractors & farm machinery',
      icon: Tractor,
      href: '/market',
      color: 'bg-orange-600'
    }
  ];

  // Community & Sustainability
  const communityItems = [
    {
      title: language === 'kn' ? 'ಸಮುದಾಯ ವೇದಿಕೆ' : 'Community Forum',
      description: language === 'kn'
        ? 'ರೈತರೊಂದಿಗೆ ಸಂಪರ್ಕ ಸಾಧಿಸಿ ಮತ್ತು ಜ್ಞಾನವನ್ನು ಹಂಚಿಕೊಳ್ಳಿ'
        : 'Connect with farmers & share knowledge',
      icon: Users,
      href: '/community',
      color: 'bg-purple-600'
    },
    {
      title: language === 'kn' ? 'ಸುಸ್ಥಿರತೆ ಬಹುಮಾನಗಳು' : 'Sustainability Rewards',
      description: language === 'kn'
        ? 'ಪರಿಸರ ಸ್ನೇಹಿ ಕೃಷಿಗಾಗಿ ಅಂಕಗಳನ್ನು ಗಳಿಸಿ'
        : 'Earn points for eco-friendly farming',
      icon: Award,
      href: '/rewards',
      color: 'bg-lime-600'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Hero Section */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
              <Wheat className="h-7 w-7 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold">
                {t('dashboard.title')}
              </h1>
              <p className="text-muted-foreground text-lg">
                {t('dashboard.subtitle')}
              </p>
            </div>
          </div>
          <Card className="p-4 bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
            <p className="text-sm">
              {language === 'kn' 
                ? '🌾 ರೈತರ ಸಂಪೂರ್ಣ ಜೀವನ ಚಕ್ರವನ್ನು ಬೆಂಬಲಿಸುವ ಸಂಪೂರ್ಣ ವೇದಿಕೆ - ಯೋಜನೆಯಿಂದ ಕೊಯ್ಲು ಮತ್ತು ಮಾರಾಟದವರೆಗೆ'
                : '🌾 Complete platform supporting the entire farmer lifecycle - from planning to harvest and sales'
              }
            </p>
          </Card>
        </div>

        {/* Easy Navigation (Quick Links) */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            <Link href="/" aria-label={t('nav.dashboard')} className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              <HomeIcon className="h-4 w-4" />
              <span className="font-medium">{t('nav.dashboard')}</span>
            </Link>
            <Link href="/weather" aria-label={t('nav.weather')} className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              <Cloud className="h-4 w-4" />
              <span className="font-medium">{t('nav.weather')}</span>
            </Link>
            <Link href="/market" aria-label={t('nav.market')} className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              <TrendingUp className="h-4 w-4" />
              <span className="font-medium">{t('nav.market')}</span>
            </Link>
            <Link href="/aetherfolio" aria-label="Portfolio" className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              <Coins className="h-4 w-4" />
              <span className="font-medium">{language === 'kn' ? 'ಪೋರ್ಟ್‌ಫೋಲಿಯೊ' : 'Portfolio'}</span>
            </Link>
          </div>
        </div>

        {/* Weather & Market Prices Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <WeatherWidget />
          <MarketPricesWidget />
        </div>

        {/* Planning & Finance Section */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
              <FileText className="h-5 w-5 text-blue-600" />
            </div>
            <h2 className="text-2xl font-semibold">{t('dashboard.planning')}</h2>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            {language === 'kn' 
              ? 'ಋತು ಪ್ರಾರಂಭಕ್ಕೆ ಮೊದಲು ಹಣಕಾಸು ಸಂಪನ್ಮೂಲಗಳು ಮತ್ತು ಜ್ಞಾನ'
              : 'Financial resources and knowledge before the season begins'
            }
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {planningItems.map((item, index) => (
              <QuickAccessCard key={index} {...item} />
            ))}
          </div>
        </div>

        {/* Farm Operations Section */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
              <Sprout className="h-5 w-5 text-green-600" />
            </div>
            <h2 className="text-2xl font-semibold">{t('dashboard.operations')}</h2>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            {language === 'kn'
              ? 'ದಿನನಿತ್ಯದ ಕೃಷಿ ಕಾರ್ಯಾಚರಣೆಗಳಿಗಾಗಿ ನೈಜ ಸಮಯದ ಬುದ್ಧಿಮತ್ತೆ ಮತ್ತು ಸಾಧನಗಳು'
              : 'Real-time intelligence and tools for day-to-day farm operations'
            }
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {operationsItems.map((item, index) => (
              <QuickAccessCard key={index} {...item} />
            ))}
          </div>
        </div>

        {/* Marketing & Sales Section */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-indigo-100 dark:bg-indigo-900/20 rounded-lg flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-indigo-600" />
            </div>
            <h2 className="text-2xl font-semibold">{t('dashboard.marketing')}</h2>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            {language === 'kn'
              ? 'ಕೊಯ್ಲು ಮತ್ತು ಮಾರಾಟಕ್ಕಾಗಿ ಮಾರುಕಟ್ಟೆಗೆ ನೇರ ಸಂಪರ್ಕ'
              : 'Direct market linkage for harvest and sales'
            }
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {marketingItems.map((item, index) => (
              <QuickAccessCard key={index} {...item} />
            ))}
          </div>
        </div>

        {/* Community & Sustainability Section */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
              <Users className="h-5 w-5 text-purple-600" />
            </div>
            <h2 className="text-2xl font-semibold">
              {language === 'kn' ? 'ಸಮುದಾಯ ಮತ್ತು ಸುಸ್ಥಿರತೆ' : 'Community & Sustainability'}
            </h2>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            {language === 'kn'
              ? 'ವರ್ಷಪೂರ್ತಿ ಬೆಂಬಲ ಮತ್ತು ಪರಿಸರ ಸ್ನೇಹಿ ಅಭ್ಯಾಸಗಳು'
              : 'Year-round support and eco-friendly practices'
            }
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {communityItems.map((item, index) => (
              <QuickAccessCard key={index} {...item} />
            ))}
          </div>
        </div>

        {/* AI Features Highlight */}
        <Card className="p-6 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
          <div className="flex items-start space-x-4">
            <div className="bg-white/20 p-3 rounded-lg">
              <Stethoscope className="h-8 w-8" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-2">
                {language === 'kn' 
                  ? 'AI-ಚಾಲಿತ ಕೃಷಿ ಸಹಾಯಕ'
                  : 'AI-Powered Farming Assistant'
                }
              </h3>
              <p className="opacity-90 mb-4">
                {language === 'kn'
                  ? 'ಗೂಗಲ್ ಜೆಮಿನಿ AI ನಿಂದ ಚಾಲಿತ - ರೋಗ ರೋಗನಿರ್ಣಯ, ಬೆಳೆ ಸಲಹೆ, ಬೆಲೆ ಮುನ್ಸೂಚನೆ, ಮತ್ತು ವೈಯಕ್ತಿಕಗೊಳಿಸಿದ ಶಿಫಾರಸುಗಳು'
                  : 'Powered by Google Gemini AI - disease diagnosis, crop advisory, price forecasting, and personalized recommendations'
                }
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm">
                  {language === 'kn' ? '🔬 ರೋಗ ಪತ್ತೆ' : '🔬 Disease Detection'}
                </span>
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm">
                  {language === 'kn' ? '📊 ಬೆಲೆ ಮುನ್ಸೂಚನೆ' : '📊 Price Forecasting'}
                </span>
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm">
                  {language === 'kn' ? '💳 ಕ್ರೆಡಿಟ್ ಸ್ಕೋರಿಂಗ್' : '💳 Credit Scoring'}
                </span>
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm">
                  {language === 'kn' ? '🌦️ ಹವಾಮಾನ ಸಲಹೆ' : '🌦️ Weather Advisory'}
                </span>
              </div>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}