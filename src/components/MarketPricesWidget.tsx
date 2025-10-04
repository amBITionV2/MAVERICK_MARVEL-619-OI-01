"use client";

import { Card } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import { TrendingUp, TrendingDown } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface CommodityPrice {
  name: string;
  nameKn: string;
  price: number;
  unit: string;
  change: number;
  market: string;
}

export function MarketPricesWidget() {
  const { t, language } = useLanguage();

  // Mock market data
  const commodities: CommodityPrice[] = [
    { name: 'Ragi', nameKn: 'ರಾಗಿ', price: 3200, unit: 'quintal', change: 5.2, market: 'Mandya APMC' },
    { name: 'Groundnut', nameKn: 'ಕಡಲೆಕಾಯಿ', price: 6500, unit: 'quintal', change: -2.1, market: 'Bangalore APMC' },
    { name: 'Onion', nameKn: 'ಈರುಳ್ಳಿ', price: 2800, unit: 'quintal', change: 8.5, market: 'Tumkur APMC' },
    { name: 'Tomato', nameKn: 'ಟೊಮೇಟೊ', price: 1500, unit: 'quintal', change: -5.3, market: 'Kolar APMC' },
  ];

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-lg">{t('dashboard.marketPrices')}</h3>
        <Link href="/market">
          <Button variant="ghost" size="sm">
            {t('market.viewAll')}
          </Button>
        </Link>
      </div>

      <div className="space-y-3">
        {commodities.map((commodity, index) => (
          <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <div className="flex-1">
              <p className="font-semibold">
                {language === 'kn' ? commodity.nameKn : commodity.name}
              </p>
              <p className="text-xs text-muted-foreground">{commodity.market}</p>
            </div>
            <div className="text-right">
              <p className="font-bold">₹{commodity.price}</p>
              <div className="flex items-center justify-end space-x-1">
                {commodity.change > 0 ? (
                  <>
                    <TrendingUp className="h-3 w-3 text-green-600" />
                    <span className="text-xs text-green-600">+{commodity.change}%</span>
                  </>
                ) : (
                  <>
                    <TrendingDown className="h-3 w-3 text-red-600" />
                    <span className="text-xs text-red-600">{commodity.change}%</span>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}