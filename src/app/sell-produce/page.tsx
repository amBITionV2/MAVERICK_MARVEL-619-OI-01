"use client";

import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Plus, TrendingUp, Package, IndianRupee, Users, 
  Phone, MapPin, Star, CheckCircle, Clock
} from 'lucide-react';

interface Listing {
  id: number;
  crop: string;
  crop_kn: string;
  quantity: number;
  unit: string;
  asking_price: number;
  quality: string;
  harvest_date: string;
  location: string;
  location_kn: string;
  status: 'active' | 'sold' | 'expired';
  bids: number;
}

interface Buyer {
  id: number;
  name: string;
  name_kn: string;
  type: string;
  type_kn: string;
  location: string;
  location_kn: string;
  rating: number;
  phone: string;
  verified: boolean;
  buying: string[];
}

export default function SellProducePage() {
  const { language } = useLanguage();
  const [showAddListing, setShowAddListing] = useState(false);

  const myListings: Listing[] = [
    {
      id: 1,
      crop: 'Rice (BPT 5204)',
      crop_kn: 'ಭತ್ತ (BPT 5204)',
      quantity: 5000,
      unit: 'kg',
      asking_price: 2800,
      quality: 'Grade A',
      harvest_date: '2025-01-10',
      location: 'Mandya',
      location_kn: 'ಮಂಡ್ಯ',
      status: 'active',
      bids: 3
    },
    {
      id: 2,
      crop: 'Tomato',
      crop_kn: 'ಟೊಮೇಟೊ',
      quantity: 500,
      unit: 'kg',
      asking_price: 25,
      quality: 'Premium',
      harvest_date: '2025-01-14',
      location: 'Mandya',
      location_kn: 'ಮಂಡ್ಯ',
      status: 'active',
      bids: 1
    },
    {
      id: 3,
      crop: 'Groundnut',
      crop_kn: 'ಕಡಲೆಕಾಯಿ',
      quantity: 2000,
      unit: 'kg',
      asking_price: 6500,
      quality: 'Grade A',
      harvest_date: '2024-12-28',
      location: 'Mandya',
      location_kn: 'ಮಂಡ್ಯ',
      status: 'sold',
      bids: 5
    }
  ];

  const interestedBuyers: Buyer[] = [
    {
      id: 1,
      name: 'Karnataka Agro Exports',
      name_kn: 'ಕರ್ನಾಟಕ ಅಗ್ರೋ ಎಕ್ಸ್‌ಪೋರ್ಟ್ಸ್',
      type: 'Exporter',
      type_kn: 'ರಫ್ತುದಾರ',
      location: 'Bangalore',
      location_kn: 'ಬೆಂಗಳೂರು',
      rating: 4.5,
      phone: '+91 98765 11111',
      verified: true,
      buying: ['Rice', 'Wheat', 'Pulses']
    },
    {
      id: 2,
      name: 'Fresh Harvest Retailers',
      name_kn: 'ಫ್ರೆಶ್ ಹಾರ್ವೆಸ್ಟ್ ರಿಟೇಲರ್ಸ್',
      type: 'Retail Chain',
      type_kn: 'ಚಿಲ್ಲರೆ ಸರಪಳಿ',
      location: 'Mysore',
      location_kn: 'ಮೈಸೂರು',
      rating: 4.8,
      phone: '+91 98765 22222',
      verified: true,
      buying: ['Vegetables', 'Fruits']
    },
    {
      id: 3,
      name: 'Mandya Food Processing',
      name_kn: 'ಮಂಡ್ಯ ಆಹಾರ ಸಂಸ್ಕರಣೆ',
      type: 'Processor',
      type_kn: 'ಸಂಸ್ಕಾರಕ',
      location: 'Mandya',
      location_kn: 'ಮಂಡ್ಯ',
      rating: 4.2,
      phone: '+91 98765 33333',
      verified: true,
      buying: ['Tomato', 'Chili', 'Turmeric']
    }
  ];

  const marketPriceTrends = [
    {
      crop: 'Rice',
      crop_kn: 'ಭತ್ತ',
      current_price: 2850,
      trend: 'up',
      change: '+3.5%',
      recommendation: 'Good time to sell'
    },
    {
      crop: 'Tomato',
      crop_kn: 'ಟೊಮೇಟೊ',
      current_price: 28,
      trend: 'up',
      change: '+12%',
      recommendation: 'Prices rising, wait a few days'
    },
    {
      crop: 'Groundnut',
      crop_kn: 'ಕಡಲೆಕಾಯಿ',
      current_price: 6300,
      trend: 'down',
      change: '-2%',
      recommendation: 'Sell soon before prices drop further'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              {language === 'kn' ? 'ನೇರ ಮಾರುಕಟ್ಟೆ ಸಂಪರ್ಕ' : 'Direct Market Linkage'}
            </h1>
            <p className="text-muted-foreground">
              {language === 'kn' 
                ? 'ನಿಮ್ಮ ಉತ್ಪನ್ನವನ್ನು ನೇರವಾಗಿ ಖರೀದಿದಾರರಿಗೆ ಮಾರಾಟ ಮಾಡಿ'
                : 'Sell your produce directly to buyers'
              }
            </p>
          </div>
          <Button onClick={() => setShowAddListing(!showAddListing)}>
            <Plus className="h-4 w-4 mr-2" />
            {language === 'kn' ? 'ಪಟ್ಟಿ ಸೇರಿಸಿ' : 'Add Listing'}
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  {language === 'kn' ? 'ಸಕ್ರಿಯ ಪಟ್ಟಿಗಳು' : 'Active Listings'}
                </p>
                <p className="text-2xl font-bold">{myListings.filter(l => l.status === 'active').length}</p>
              </div>
              <Package className="h-8 w-8 text-primary" />
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  {language === 'kn' ? 'ಒಟ್ಟು ಬಿಡ್‌ಗಳು' : 'Total Bids'}
                </p>
                <p className="text-2xl font-bold">
                  {myListings.reduce((sum, l) => sum + l.bids, 0)}
                </p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  {language === 'kn' ? 'ಮಾರಾಟವಾಗಿದೆ' : 'Sold'}
                </p>
                <p className="text-2xl font-bold">{myListings.filter(l => l.status === 'sold').length}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  {language === 'kn' ? 'ಒಟ್ಟು ಮೌಲ್ಯ' : 'Total Value'}
                </p>
                <p className="text-2xl font-bold">₹2.8L</p>
              </div>
              <IndianRupee className="h-8 w-8 text-green-600" />
            </div>
          </Card>
        </div>

        {/* Add Listing Form */}
        {showAddListing && (
          <Card className="p-6 mb-6">
            <h3 className="font-semibold mb-4">
              {language === 'kn' ? 'ಹೊಸ ಪಟ್ಟಿ ಸೇರಿಸಿ' : 'Add New Listing'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">
                  {language === 'kn' ? 'ಬೆಳೆ' : 'Crop'}
                </label>
                <Input placeholder={language === 'kn' ? 'ಉದಾ: ಭತ್ತ' : 'e.g. Rice'} />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">
                  {language === 'kn' ? 'ಪ್ರಮಾಣ (kg)' : 'Quantity (kg)'}
                </label>
                <Input type="number" placeholder="5000" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">
                  {language === 'kn' ? 'ಬೆಲೆ ಪ್ರತಿ ಕ್ವಿಂಟಲ್' : 'Price per Quintal'}
                </label>
                <Input type="number" placeholder="2800" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">
                  {language === 'kn' ? 'ಗುಣಮಟ್ಟ' : 'Quality'}
                </label>
                <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                  <option value="premium">{language === 'kn' ? 'ಪ್ರೀಮಿಯಂ' : 'Premium'}</option>
                  <option value="grade-a">{language === 'kn' ? 'ಗ್ರೇಡ್ A' : 'Grade A'}</option>
                  <option value="grade-b">{language === 'kn' ? 'ಗ್ರೇಡ್ B' : 'Grade B'}</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">
                  {language === 'kn' ? 'ಕೊಯ್ಲು ದಿನಾಂಕ' : 'Harvest Date'}
                </label>
                <Input type="date" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">
                  {language === 'kn' ? 'ಸ್ಥಳ' : 'Location'}
                </label>
                <Input placeholder={language === 'kn' ? 'ನಿಮ್ಮ ಸ್ಥಳ' : 'Your location'} />
              </div>
            </div>
            <div className="flex items-center justify-end space-x-2 mt-4">
              <Button variant="outline" onClick={() => setShowAddListing(false)}>
                {language === 'kn' ? 'ರದ್ದುಮಾಡಿ' : 'Cancel'}
              </Button>
              <Button>{language === 'kn' ? 'ಪಟ್ಟಿ ಪ್ರಕಟಿಸಿ' : 'Publish Listing'}</Button>
            </div>
          </Card>
        )}

        <Tabs defaultValue="listings" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="listings">
              {language === 'kn' ? 'ನನ್ನ ಪಟ್ಟಿಗಳು' : 'My Listings'}
            </TabsTrigger>
            <TabsTrigger value="buyers">
              {language === 'kn' ? 'ಖರೀದಿದಾರರು' : 'Buyers'}
            </TabsTrigger>
            <TabsTrigger value="trends">
              {language === 'kn' ? 'ಬೆಲೆ ಪ್ರವೃತ್ತಿಗಳು' : 'Price Trends'}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="listings" className="space-y-4">
            {myListings.map((listing) => (
              <Card key={listing.id} className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-xl font-semibold">
                        {language === 'kn' ? listing.crop_kn : listing.crop}
                      </h3>
                      <Badge variant={
                        listing.status === 'active' ? 'default' :
                        listing.status === 'sold' ? 'secondary' : 'outline'
                      }>
                        {listing.status === 'active' ? (language === 'kn' ? 'ಸಕ್ರಿಯ' : 'Active') :
                         listing.status === 'sold' ? (language === 'kn' ? 'ಮಾರಾಟವಾಗಿದೆ' : 'Sold') :
                         (language === 'kn' ? 'ಅವಧಿ ಮುಗಿದಿದೆ' : 'Expired')}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">
                          {language === 'kn' ? 'ಪ್ರಮಾಣ' : 'Quantity'}
                        </p>
                        <p className="font-semibold">{listing.quantity} {listing.unit}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">
                          {language === 'kn' ? 'ಬೆಲೆ' : 'Price'}
                        </p>
                        <p className="font-semibold text-primary">₹{listing.asking_price}/q</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">
                          {language === 'kn' ? 'ಗುಣಮಟ್ಟ' : 'Quality'}
                        </p>
                        <p className="font-semibold">{listing.quality}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">
                          {language === 'kn' ? 'ಬಿಡ್‌ಗಳು' : 'Bids'}
                        </p>
                        <p className="font-semibold text-blue-600">{listing.bids} {language === 'kn' ? 'ಪಡೆದಿದೆ' : 'received'}</p>
                      </div>
                    </div>

                    <div className="flex items-center text-sm text-muted-foreground space-x-4">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {language === 'kn' ? 'ಕೊಯ್ಲು:' : 'Harvested:'} {listing.harvest_date}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {language === 'kn' ? listing.location_kn : listing.location}
                      </div>
                    </div>
                  </div>

                  {listing.status === 'active' && (
                    <div className="flex flex-col space-y-2">
                      <Button size="sm">
                        {language === 'kn' ? 'ಬಿಡ್‌ಗಳನ್ನು ವೀಕ್ಷಿಸಿ' : 'View Bids'}
                      </Button>
                      <Button variant="outline" size="sm">
                        {language === 'kn' ? 'ಸಂಪಾದಿಸಿ' : 'Edit'}
                      </Button>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="buyers" className="space-y-4">
            {interestedBuyers.map((buyer) => (
              <Card key={buyer.id} className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-semibold text-lg">
                        {language === 'kn' ? buyer.name_kn : buyer.name}
                      </h3>
                      {buyer.verified && (
                        <Badge variant="default" className="bg-green-600">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          {language === 'kn' ? 'ಪರಿಶೀಲಿಸಲಾಗಿದೆ' : 'Verified'}
                        </Badge>
                      )}
                    </div>

                    <p className="text-sm text-muted-foreground mb-3">
                      {language === 'kn' ? buyer.type_kn : buyer.type}
                    </p>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm">
                        <MapPin className="h-4 w-4 mr-2 text-primary" />
                        {language === 'kn' ? buyer.location_kn : buyer.location}
                      </div>
                      <div className="flex items-center text-sm">
                        <Phone className="h-4 w-4 mr-2 text-primary" />
                        {buyer.phone}
                      </div>
                      <div className="flex items-center text-sm">
                        <Star className="h-4 w-4 mr-2 text-yellow-500 fill-yellow-500" />
                        {buyer.rating} {language === 'kn' ? 'ರೇಟಿಂಗ್' : 'rating'}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs text-muted-foreground mb-2">
                        {language === 'kn' ? 'ಖರೀದಿ:' : 'Buying:'}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {buyer.buying.map((item, idx) => (
                          <Badge key={idx} variant="outline">{item}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  <Button>
                    <Phone className="h-4 w-4 mr-2" />
                    {language === 'kn' ? 'ಸಂಪರ್ಕಿಸಿ' : 'Contact'}
                  </Button>
                </div>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="trends" className="space-y-4">
            {marketPriceTrends.map((trend, idx) => (
              <Card key={idx} className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">
                      {language === 'kn' ? trend.crop_kn : trend.crop}
                    </h3>
                    
                    <div className="flex items-center space-x-6 mb-4">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">
                          {language === 'kn' ? 'ಪ್ರಸ್ತುತ ಬೆಲೆ' : 'Current Price'}
                        </p>
                        <p className="text-2xl font-bold text-primary">₹{trend.current_price}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">
                          {language === 'kn' ? '7 ದಿನಗಳ ಬದಲಾವಣೆ' : '7 Day Change'}
                        </p>
                        <p className={`text-lg font-semibold ${
                          trend.trend === 'up' ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {trend.change}
                        </p>
                      </div>
                    </div>

                    <div className={`p-3 rounded-lg ${
                      trend.trend === 'up' ? 'bg-green-50 dark:bg-green-950/20' : 'bg-red-50 dark:bg-red-950/20'
                    }`}>
                      <p className="text-sm font-medium">
                        💡 {language === 'kn' ? 'ಶಿಫಾರಸು:' : 'Recommendation:'} {trend.recommendation}
                      </p>
                    </div>
                  </div>

                  <TrendingUp className={`h-12 w-12 ${
                    trend.trend === 'up' ? 'text-green-500' : 'text-red-500 rotate-180'
                  }`} />
                </div>
              </Card>
            ))}

            <Card className="p-6 bg-muted">
              <h3 className="font-semibold mb-2">
                {language === 'kn' ? 'AI-ಆಧಾರಿತ ಬೆಲೆ ಮುನ್ಸೂಚನೆ' : 'AI-Powered Price Forecasting'}
              </h3>
              <p className="text-sm text-muted-foreground">
                {language === 'kn'
                  ? 'ಐತಿಹಾಸಿಕ ದತ್ತಾಂಶ, ಹವಾಮಾನ ಮತ್ತು ಬೇಡಿಕೆ ಪ್ರವೃತ್ತಿಗಳ ಆಧಾರದ ಮೇಲೆ ಮಾರಾಟ ಮಾಡಲು ಉತ್ತಮ ಸಮಯವನ್ನು ನಿರ್ಧರಿಸಿ.'
                  : 'Determine the best time to sell based on historical data, weather, and demand trends.'
                }
              </p>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}