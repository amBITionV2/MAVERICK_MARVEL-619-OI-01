"use client";

import { Navigation } from '@/components/Navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ShoppingCart, Package, Leaf, Star } from 'lucide-react';

export default function MarketplacePage() {
  const { language } = useLanguage();

  const products = [
    {
      nameEn: 'Hybrid Tomato Seeds',
      nameKn: 'ಸಂಕರ ಟೊಮೇಟೊ ಬೀಜಗಳು',
      category: 'seeds',
      price: 450,
      unit: '100g',
      rating: 4.5,
      verified: true,
      organic: false
    },
    {
      nameEn: 'Organic Neem Pesticide',
      nameKn: 'ಸಾವಯವ ಬೇವಿನ ಕೀಟನಾಶಕ',
      category: 'pesticides',
      price: 280,
      unit: '1L',
      rating: 4.8,
      verified: true,
      organic: true
    },
    {
      nameEn: 'NPK Fertilizer 19:19:19',
      nameKn: 'NPK ಗೊಬ್ಬರ 19:19:19',
      category: 'fertilizers',
      price: 850,
      unit: '50kg',
      rating: 4.3,
      verified: true,
      organic: false
    },
    {
      nameEn: 'Vermicompost',
      nameKn: 'ಹುಳು ಗೊಬ್ಬರ',
      category: 'fertilizers',
      price: 400,
      unit: '50kg',
      rating: 4.7,
      verified: true,
      organic: true
    },
    {
      nameEn: 'Ragi Seeds - Traditional',
      nameKn: 'ರಾಗಿ ಬೀಜಗಳು - ಸಾಂಪ್ರದಾಯಿಕ',
      category: 'seeds',
      price: 120,
      unit: '1kg',
      rating: 4.6,
      verified: true,
      organic: true
    },
    {
      nameEn: 'Bio-Fungicide',
      nameKn: 'ಜೈವಿಕ ಶಿಲೀಂಧ್ರನಾಶಕ',
      category: 'pesticides',
      price: 320,
      unit: '500ml',
      rating: 4.4,
      verified: true,
      organic: true
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">
            {language === 'kn' ? 'ಕೃಷಿ ಮಾರುಕಟ್ಟೆ' : 'Agri Marketplace'}
          </h1>
          <p className="text-muted-foreground">
            {language === 'kn' 
              ? 'ಗುಣಮಟ್ಟದ ಬೀಜಗಳು, ಗೊಬ್ಬರಗಳು ಮತ್ತು ಕೀಟನಾಶಕಗಳನ್ನು ಖರೀದಿಸಿ'
              : 'Buy quality seeds, fertilizers, and pesticides'
            }
          </p>
        </div>

        <Tabs defaultValue="all" className="mb-6">
          <TabsList>
            <TabsTrigger value="all">
              {language === 'kn' ? 'ಎಲ್ಲಾ ಉತ್ಪನ್ನಗಳು' : 'All Products'}
            </TabsTrigger>
            <TabsTrigger value="seeds">
              {language === 'kn' ? 'ಬೀಜಗಳು' : 'Seeds'}
            </TabsTrigger>
            <TabsTrigger value="fertilizers">
              {language === 'kn' ? 'ಗೊಬ್ಬರಗಳು' : 'Fertilizers'}
            </TabsTrigger>
            <TabsTrigger value="pesticides">
              {language === 'kn' ? 'ಕೀಟನಾಶಕಗಳು' : 'Pesticides'}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {products.map((product, index) => (
                <Card key={index} className="p-4">
                  <div className="aspect-square bg-muted rounded-lg mb-3 flex items-center justify-center">
                    <Package className="h-16 w-16 text-muted-foreground" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-start justify-between">
                      <h3 className="font-semibold">
                        {language === 'kn' ? product.nameKn : product.nameEn}
                      </h3>
                      {product.organic && (
                        <Badge variant="outline" className="ml-2 flex-shrink-0">
                          <Leaf className="h-3 w-3 mr-1" />
                          {language === 'kn' ? 'ಸಾವಯವ' : 'Organic'}
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center text-sm">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                      <span className="font-semibold">{product.rating}</span>
                      {product.verified && (
                        <Badge variant="secondary" className="ml-2 text-xs">
                          {language === 'kn' ? 'ಪರಿಶೀಲಿಸಲಾಗಿದೆ' : 'Verified'}
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-baseline justify-between pt-2">
                      <div>
                        <span className="text-2xl font-bold text-primary">₹{product.price}</span>
                        <span className="text-sm text-muted-foreground ml-1">/ {product.unit}</span>
                      </div>
                    </div>

                    <Button className="w-full mt-3">
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      {language === 'kn' ? 'ಕಾರ್ಟ್‌ಗೆ ಸೇರಿಸಿ' : 'Add to Cart'}
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="seeds">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {products.filter(p => p.category === 'seeds').map((product, index) => (
                <Card key={index} className="p-4">
                  <p className="text-sm text-muted-foreground">
                    {language === 'kn' ? product.nameKn : product.nameEn}
                  </p>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <Card className="p-6 bg-gradient-to-r from-primary/10 to-primary/5">
          <h3 className="text-xl font-semibold mb-2">
            {language === 'kn' ? 'ಭರವಸೆ' : 'Our Promise'}
          </h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>✓ {language === 'kn' ? 'ಎಲ್ಲಾ ಉತ್ಪನ್ನಗಳು ಪರಿಶೀಲಿಸಲ್ಪಟ್ಟಿವೆ' : 'All products verified and genuine'}</li>
            <li>✓ {language === 'kn' ? 'ತ್ವರಿತ ವಿತರಣೆ' : 'Fast delivery to your doorstep'}</li>
            <li>✓ {language === 'kn' ? 'ಸುರಕ್ಷಿತ ಪಾವತಿಗಳು' : 'Secure payments'}</li>
            <li>✓ {language === 'kn' ? '7 ದಿನಗಳ ರಿಟರ್ನ್ ನೀತಿ' : '7-day return policy'}</li>
          </ul>
        </Card>
      </main>
    </div>
  );
}