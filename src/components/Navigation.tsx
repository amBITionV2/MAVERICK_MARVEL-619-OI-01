"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { 
  Home, 
  Stethoscope, 
  FileText, 
  TrendingUp, 
  Users,
  Languages,
  Cloud,
  Calendar,
  Heart,
  Droplets,
  ShieldCheck,
  Package
} from 'lucide-react';

export function Navigation() {
  const pathname = usePathname();
  const { language, toggleLanguage, t } = useLanguage();

  const navItems = [
    { href: '/', icon: Home, label: t('nav.dashboard') },
    { href: '/weather', icon: Cloud, label: t('nav.weather') },
    { href: '/crop-doctor', icon: Stethoscope, label: t('nav.cropDoctor') },
    { href: '/scheduler', icon: Calendar, label: t('nav.scheduler') },
    { href: '/livestock', icon: Heart, label: t('nav.livestock') },
    { href: '/irrigation', icon: Droplets, label: t('nav.irrigation') },
    { href: '/finance', icon: ShieldCheck, label: t('nav.finance') },
    { href: '/market', icon: TrendingUp, label: t('nav.market') },
    { href: '/sell-produce', icon: Package, label: t('nav.sellProduce') },
    { href: '/marketplace', icon: TrendingUp, label: t('nav.marketplace') },
    { href: '/scheme-mitra', icon: FileText, label: t('nav.schemeMitra') },
    { href: '/community', icon: Users, label: t('nav.community') },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-card border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">K</span>
              </div>
              <span className="font-bold text-lg hidden sm:inline">
                {t('dashboard.title')}
              </span>
            </Link>
          </div>

          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleLanguage}
              className="relative"
              aria-label="Toggle language"
            >
              <Languages className="h-5 w-5" />
              <span className="absolute -bottom-1 -right-1 text-[10px] font-bold bg-primary text-primary-foreground rounded px-1">
                {language.toUpperCase()}
              </span>
            </Button>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-2 sm:px-4">
          <div className="flex overflow-x-auto no-scrollbar space-x-1 py-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant={isActive ? "default" : "ghost"}
                    className="flex-shrink-0 flex items-center space-x-2 px-3 py-2"
                    size="sm"
                  >
                    <Icon className="h-4 w-4" />
                    <span className="text-sm font-medium whitespace-nowrap">
                      {item.label}
                    </span>
                  </Button>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}