"use client";

import { useState, useEffect } from 'react';
import { Navigation } from '@/components/Navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  TrendingUp, 
  TrendingDown, 
  Tractor, 
  MapPin, 
  Phone,
  Star,
  Calendar,
  Store,
  Upload,
  Loader2,
  Search,
  BarChart3
} from 'lucide-react';
import { toast } from 'sonner';

interface Mandi {
  id: number;
  name: string;
  name_kn: string;
  location: string;
  location_kn: string;
}

interface MandiShop {
  id: number;
  mandi_id: number;
  shop_name: string;
  shop_name_kn: string;
  owner_name: string;
  phone: string;
  rating: number;
}

interface MandiRate {
  id: number;
  mandi_id: number;
  shop_id: number;
  commodity: string;
  commodity_kn: string;
  opening_price: number;
  closing_price: number;
  modal_price: number;
  quantity_traded: number;
  unit: string;
  date: string;
  mandi_name?: string;
  shop_name?: string;
}

interface Equipment {
  name: string;
  nameKn: string;
  type: string;
  pricePerDay: number;
  location: string;
  locationKn: string;
  available: boolean;
  rating: number;
  owner: string;
  phone: string;
}

export default function MarketPage() {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState('mandi-rates');
  const [mandis, setMandis] = useState<Mandi[]>([]);
  const [mandiShops, setMandiShops] = useState<MandiShop[]>([]);
  const [mandiRates, setMandiRates] = useState<MandiRate[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedMandi, setSelectedMandi] = useState<number | null>(null);
  const [selectedCommodity, setSelectedCommodity] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Upload form state
  const [uploadMandiId, setUploadMandiId] = useState<number | null>(null);
  const [uploadShopId, setUploadShopId] = useState<number | null>(null);
  const [uploadCommodity, setUploadCommodity] = useState('');
  const [uploadCommodityKn, setUploadCommodityKn] = useState('');
  const [uploadOpeningPrice, setUploadOpeningPrice] = useState('');
  const [uploadClosingPrice, setUploadClosingPrice] = useState('');
  const [uploadModalPrice, setUploadModalPrice] = useState('');
  const [uploadQuantity, setUploadQuantity] = useState('');
  const [uploadUnit, setUploadUnit] = useState('quintal');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchMandis();
    fetchMandiRates();
  }, []);

  useEffect(() => {
    if (selectedMandi) {
      fetchMandiShops(selectedMandi);
    }
  }, [selectedMandi]);

  const fetchMandis = async () => {
    try {
      const res = await fetch('/api/mandis');
      const data = await res.json();
      setMandis(data);
    } catch (error) {
      console.error('Error fetching mandis:', error);
    }
  };

  const fetchMandiShops = async (mandiId: number) => {
    try {
      const res = await fetch(`/api/mandi-shops?mandi_id=${mandiId}`);
      const data = await res.json();
      setMandiShops(data);
    } catch (error) {
      console.error('Error fetching mandi shops:', error);
    }
  };

  const fetchMandiRates = async () => {
    setLoading(true);
    try {
      let url = '/api/mandi-rates?limit=100';
      if (selectedMandi) url += `&mandi_id=${selectedMandi}`;
      if (selectedCommodity !== 'all') url += `&commodity=${selectedCommodity}`;
      
      const res = await fetch(url);
      const data = await res.json();
      setMandiRates(data);
    } catch (error) {
      console.error('Error fetching mandi rates:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUploadRate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadMandiId || !uploadShopId || !uploadCommodity || !uploadOpeningPrice || !uploadClosingPrice || !uploadModalPrice) {
      toast.error(language === 'kn' ? 'ದಯವಿಟ್ಟು ಎಲ್ಲಾ ಕ್ಷೇತ್ರಗಳನ್ನು ತುಂಬಿಸಿ' : 'Please fill all required fields');
      return;
    }

    setUploading(true);
    try {
      const res = await fetch('/api/mandi-rates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mandi_id: uploadMandiId,
          shop_id: uploadShopId,
          commodity: uploadCommodity,
          commodity_kn: uploadCommodityKn || uploadCommodity,
          opening_price: parseFloat(uploadOpeningPrice),
          closing_price: parseFloat(uploadClosingPrice),
          modal_price: parseFloat(uploadModalPrice),
          quantity_traded: uploadQuantity ? parseFloat(uploadQuantity) : 0,
          unit: uploadUnit,
          date: new Date().toISOString().split('T')[0]
        })
      });

      if (res.ok) {
        toast.success(language === 'kn' ? 'ದರಗಳನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಅಪ್‌ಲೋಡ್ ಮಾಡಲಾಗಿದೆ' : 'Rates uploaded successfully');
        // Reset form
        setUploadCommodity('');
        setUploadCommodityKn('');
        setUploadOpeningPrice('');
        setUploadClosingPrice('');
        setUploadModalPrice('');
        setUploadQuantity('');
        // Refresh rates
        fetchMandiRates();
      } else {
        toast.error(language === 'kn' ? 'ಅಪ್‌ಲೋಡ್ ವಿಫಲವಾಗಿದೆ' : 'Upload failed');
      }
    } catch (error) {
      console.error('Error uploading rate:', error);
      toast.error(language === 'kn' ? 'ದೋಷ ಸಂಭವಿಸಿದೆ' : 'An error occurred');
    } finally {
      setUploading(false);
    }
  };

  const groupedRates = mandiRates.reduce((acc, rate) => {
    const key = rate.commodity;
    if (!acc[key]) acc[key] = [];
    acc[key].push(rate);
    return acc;
  }, {} as Record<string, MandiRate[]>);

  const filteredRates = Object.entries(groupedRates).filter(([commodity]) =>
    searchTerm === '' || commodity.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Equipment data (keeping existing)
  const equipment: Equipment[] = [
    {
      name: 'Tractor - 50 HP',
      nameKn: 'ಟ್ರಾಕ್ಟರ್ - 50 ಎಚ್‌ಪಿ',
      type: 'Tractor',
      pricePerDay: 2500,
      location: 'Mandya, Karnataka',
      locationKn: 'ಮಂಡ್ಯ, ಕರ್ನಾಟಕ',
      available: true,
      rating: 4.5,
      owner: 'Ramesh Kumar',
      phone: '+91 98450 12345'
    },
    {
      name: 'Rotavator',
      nameKn: 'ರೋಟವೇಟರ್',
      type: 'Tillage',
      pricePerDay: 1500,
      location: 'Mysore, Karnataka',
      locationKn: 'ಮೈಸೂರು, ಕರ್ನಾಟಕ',
      available: true,
      rating: 4.8,
      owner: 'Suresh FPO',
      phone: '+91 98451 23456'
    },
    {
      name: 'Harvester - Combine',
      nameKn: 'ಹಾರ್ವೆಸ್ಟರ್ - ಕಾಂಬೈನ್',
      type: 'Harvester',
      pricePerDay: 5000,
      location: 'Tumkur, Karnataka',
      locationKn: 'ತುಮಕೂರು, ಕರ್ನಾಟಕ',
      available: false,
      rating: 4.3,
      owner: 'Anand Services',
      phone: '+91 98452 34567'
    },
    {
      name: 'Seed Drill',
      nameKn: 'ಬೀಜ ಡ್ರಿಲ್',
      type: 'Sowing',
      pricePerDay: 1200,
      location: 'Hassan, Karnataka',
      locationKn: 'ಹಾಸನ, ಕರ್ನಾಟಕ',
      available: true,
      rating: 4.6,
      owner: 'Krishna Machinery',
      phone: '+91 98453 45678'
    },
    {
      name: 'Sprayer - Power',
      nameKn: 'ಸಿಂಪಡಣೆ ಯಂತ್ರ - ಶಕ್ತಿ',
      type: 'Spraying',
      pricePerDay: 800,
      location: 'Kolar, Karnataka',
      locationKn: 'ಕೋಲಾರ, ಕರ್ನಾಟಕ',
      available: true,
      rating: 4.4,
      owner: 'Govind Rentals',
      phone: '+91 98454 56789'
    },
    {
      name: 'Cultivator',
      nameKn: 'ಕಲ್ಟಿವೇಟರ್',
      type: 'Tillage',
      pricePerDay: 1000,
      location: 'Mandya, Karnataka',
      locationKn: 'ಮಂಡ್ಯ, ಕರ್ನಾಟಕ',
      available: true,
      rating: 4.2,
      owner: 'Lakshman Equipment',
      phone: '+91 98455 67890'
    },
  ];

  const getPriceChange = (rates: MandiRate[]) => {
    if (rates.length < 2) return 0;
    const latest = rates[0];
    const previous = rates[1];
    return ((latest.modal_price - previous.modal_price) / previous.modal_price) * 100;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">{t('market.title')}</h1>
          <p className="text-muted-foreground">
            {language === 'kn' 
              ? 'ಮಂಡಿ ದರಗಳು, ಬೆಲೆ ಹೋಲಿಕೆ ಮತ್ತು ಉಪಕರಣ ಬಾಡಿಗೆ'
              : 'Mandi rates, price comparison, and equipment rental'
            }
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="mandi-rates">
              <Store className="h-4 w-4 mr-2" />
              {language === 'kn' ? 'ಮಂಡಿ ದರಗಳು' : 'Mandi Rates'}
            </TabsTrigger>
            <TabsTrigger value="upload">
              <Upload className="h-4 w-4 mr-2" />
              {language === 'kn' ? 'ದರ ಅಪ್‌ಲೋಡ್' : 'Upload Rates'}
            </TabsTrigger>
            <TabsTrigger value="equipment">
              <Tractor className="h-4 w-4 mr-2" />
              {language === 'kn' ? 'ಉಪಕರಣಗಳು' : 'Equipment'}
            </TabsTrigger>
          </TabsList>

          {/* Mandi Rates Tab */}
          <TabsContent value="mandi-rates" className="space-y-4">
            {/* Filters */}
            <Card className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label>{language === 'kn' ? 'ಮಂಡಿ' : 'Mandi'}</Label>
                  <Select value={selectedMandi?.toString() || 'all'} onValueChange={(v) => {
                    setSelectedMandi(v === 'all' ? null : parseInt(v));
                    fetchMandiRates();
                  }}>
                    <SelectTrigger>
                      <SelectValue placeholder={language === 'kn' ? 'ಎಲ್ಲಾ ಮಂಡಿಗಳು' : 'All Mandis'} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{language === 'kn' ? 'ಎಲ್ಲಾ ಮಂಡಿಗಳು' : 'All Mandis'}</SelectItem>
                      {mandis.map(mandi => (
                        <SelectItem key={mandi.id} value={mandi.id.toString()}>
                          {language === 'kn' ? mandi.name_kn : mandi.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>{language === 'kn' ? 'ಸರಕು' : 'Commodity'}</Label>
                  <Select value={selectedCommodity} onValueChange={(v) => {
                    setSelectedCommodity(v);
                    fetchMandiRates();
                  }}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{language === 'kn' ? 'ಎಲ್ಲಾ ಸರಕುಗಳು' : 'All Commodities'}</SelectItem>
                      <SelectItem value="Ragi">{language === 'kn' ? 'ರಾಗಿ' : 'Ragi'}</SelectItem>
                      <SelectItem value="Groundnut">{language === 'kn' ? 'ಕಡಲೆಕಾಯಿ' : 'Groundnut'}</SelectItem>
                      <SelectItem value="Onion">{language === 'kn' ? 'ಈರುಳ್ಳಿ' : 'Onion'}</SelectItem>
                      <SelectItem value="Tomato">{language === 'kn' ? 'ಟೊಮೇಟೊ' : 'Tomato'}</SelectItem>
                      <SelectItem value="Paddy">{language === 'kn' ? 'ಭತ್ತ' : 'Paddy'}</SelectItem>
                      <SelectItem value="Maize">{language === 'kn' ? 'ಮೆಕ್ಕೆ ಜೋಳ' : 'Maize'}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>{language === 'kn' ? 'ಹುಡುಕಿ' : 'Search'}</Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder={language === 'kn' ? 'ಸರಕು ಹುಡುಕಿ...' : 'Search commodity...'}
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
              </div>
            </Card>

            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary mr-3" />
                <span>{language === 'kn' ? 'ಲೋಡ್ ಆಗುತ್ತಿದೆ...' : 'Loading...'}</span>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredRates.map(([commodity, rates]) => {
                  const priceChange = getPriceChange(rates);
                  const avgPrice = rates.reduce((sum, r) => sum + r.modal_price, 0) / rates.length;
                  
                  return (
                    <Card key={commodity} className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-2xl font-bold">
                            {language === 'kn' ? rates[0].commodity_kn : commodity}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {language === 'kn' ? 'ಸರಾಸರಿ ಬೆಲೆ' : 'Average Price'}: ₹{avgPrice.toFixed(0)} / {rates[0].unit}
                          </p>
                        </div>
                        <Badge variant={priceChange >= 0 ? 'default' : 'destructive'}>
                          {priceChange >= 0 ? <TrendingUp className="h-3 w-3 mr-1" /> : <TrendingDown className="h-3 w-3 mr-1" />}
                          {priceChange >= 0 ? '+' : ''}{priceChange.toFixed(1)}%
                        </Badge>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead>
                            <tr className="border-b">
                              <th className="text-left py-2 px-2">{language === 'kn' ? 'ಮಂಡಿ' : 'Mandi'}</th>
                              <th className="text-left py-2 px-2">{language === 'kn' ? 'ಅಂಗಡಿ' : 'Shop'}</th>
                              <th className="text-right py-2 px-2">{language === 'kn' ? 'ಆರಂಭ' : 'Opening'}</th>
                              <th className="text-right py-2 px-2">{language === 'kn' ? 'ಮುಕ್ತಾಯ' : 'Closing'}</th>
                              <th className="text-right py-2 px-2">{language === 'kn' ? 'ಮೋಡಲ್' : 'Modal'}</th>
                              <th className="text-right py-2 px-2">{language === 'kn' ? 'ಪ್ರಮಾಣ' : 'Quantity'}</th>
                              <th className="text-left py-2 px-2">{language === 'kn' ? 'ದಿನಾಂಕ' : 'Date'}</th>
                            </tr>
                          </thead>
                          <tbody>
                            {rates.map((rate) => (
                              <tr key={rate.id} className="border-b hover:bg-muted/50">
                                <td className="py-3 px-2">
                                  <div className="flex items-center">
                                    <MapPin className="h-3 w-3 mr-1 text-muted-foreground" />
                                    <span className="text-sm">{rate.mandi_name || 'N/A'}</span>
                                  </div>
                                </td>
                                <td className="py-3 px-2">
                                  <div className="flex items-center">
                                    <Store className="h-3 w-3 mr-1 text-muted-foreground" />
                                    <span className="text-sm">{rate.shop_name || 'N/A'}</span>
                                  </div>
                                </td>
                                <td className="py-3 px-2 text-right font-semibold">₹{rate.opening_price}</td>
                                <td className="py-3 px-2 text-right font-semibold">₹{rate.closing_price}</td>
                                <td className="py-3 px-2 text-right">
                                  <span className="text-lg font-bold text-primary">₹{rate.modal_price}</span>
                                </td>
                                <td className="py-3 px-2 text-right text-sm text-muted-foreground">
                                  {rate.quantity_traded} {rate.unit}
                                </td>
                                <td className="py-3 px-2 text-sm text-muted-foreground">
                                  {new Date(rate.date).toLocaleDateString()}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </Card>
                  );
                })}

                {filteredRates.length === 0 && (
                  <Card className="p-12 text-center">
                    <BarChart3 className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                    <h3 className="text-lg font-semibold mb-2">
                      {language === 'kn' ? 'ಯಾವುದೇ ದರಗಳು ಕಂಡುಬಂದಿಲ್ಲ' : 'No Rates Found'}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {language === 'kn' 
                        ? 'ಈ ಫಿಲ್ಟರ್‌ಗಳಿಗೆ ಯಾವುದೇ ಮಂಡಿ ದರಗಳು ಲಭ್ಯವಿಲ್ಲ'
                        : 'No mandi rates available for these filters'
                      }
                    </p>
                  </Card>
                )}
              </div>
            )}
          </TabsContent>

          {/* Upload Tab */}
          <TabsContent value="upload">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">
                {language === 'kn' ? 'ಮಂಡಿ ದರಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ' : 'Upload Mandi Rates'}
              </h3>
              <p className="text-sm text-muted-foreground mb-6">
                {language === 'kn' 
                  ? 'ಮಂಡಿ ಮಾಲೀಕರು: ದಯವಿಟ್ಟು ಇಂದಿನ ಮಾರುಕಟ್ಟೆ ದರಗಳನ್ನು ನಮೂದಿಸಿ'
                  : 'Mandi Owners: Please enter today\'s market rates'
                }
              </p>

              <form onSubmit={handleUploadRate} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="upload-mandi">{language === 'kn' ? 'ಮಂಡಿ ಆಯ್ಕೆಮಾಡಿ' : 'Select Mandi'} *</Label>
                    <Select value={uploadMandiId?.toString() || ''} onValueChange={(v) => {
                      const id = parseInt(v);
                      setUploadMandiId(id);
                      setUploadShopId(null);
                      fetchMandiShops(id);
                    }}>
                      <SelectTrigger id="upload-mandi">
                        <SelectValue placeholder={language === 'kn' ? 'ಮಂಡಿ ಆಯ್ಕೆಮಾಡಿ' : 'Choose mandi'} />
                      </SelectTrigger>
                      <SelectContent>
                        {mandis.map(mandi => (
                          <SelectItem key={mandi.id} value={mandi.id.toString()}>
                            {language === 'kn' ? mandi.name_kn : mandi.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="upload-shop">{language === 'kn' ? 'ಅಂಗಡಿ ಆಯ್ಕೆಮಾಡಿ' : 'Select Shop'} *</Label>
                    <Select 
                      value={uploadShopId?.toString() || ''} 
                      onValueChange={(v) => setUploadShopId(parseInt(v))}
                      disabled={!uploadMandiId}
                    >
                      <SelectTrigger id="upload-shop">
                        <SelectValue placeholder={language === 'kn' ? 'ಅಂಗಡಿ ಆಯ್ಕೆಮಾಡಿ' : 'Choose shop'} />
                      </SelectTrigger>
                      <SelectContent>
                        {mandiShops.map(shop => (
                          <SelectItem key={shop.id} value={shop.id.toString()}>
                            {language === 'kn' && shop.shop_name_kn ? shop.shop_name_kn : shop.shop_name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="upload-commodity">{language === 'kn' ? 'ಸರಕು (ಇಂಗ್ಲಿಷ್)' : 'Commodity (English)'} *</Label>
                    <Input
                      id="upload-commodity"
                      value={uploadCommodity}
                      onChange={(e) => setUploadCommodity(e.target.value)}
                      placeholder="e.g., Ragi, Onion, Tomato"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="upload-commodity-kn">{language === 'kn' ? 'ಸರಕು (ಕನ್ನಡ)' : 'Commodity (Kannada)'}</Label>
                    <Input
                      id="upload-commodity-kn"
                      value={uploadCommodityKn}
                      onChange={(e) => setUploadCommodityKn(e.target.value)}
                      placeholder={language === 'kn' ? 'ಉದಾ: ರಾಗಿ, ಈರುಳ್ಳಿ' : 'e.g., ರಾಗಿ'}
                    />
                  </div>

                  <div>
                    <Label htmlFor="upload-opening">{language === 'kn' ? 'ಆರಂಭದ ಬೆಲೆ (₹)' : 'Opening Price (₹)'} *</Label>
                    <Input
                      id="upload-opening"
                      type="number"
                      step="0.01"
                      value={uploadOpeningPrice}
                      onChange={(e) => setUploadOpeningPrice(e.target.value)}
                      placeholder="3200"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="upload-closing">{language === 'kn' ? 'ಮುಕ್ತಾಯ ಬೆಲೆ (₹)' : 'Closing Price (₹)'} *</Label>
                    <Input
                      id="upload-closing"
                      type="number"
                      step="0.01"
                      value={uploadClosingPrice}
                      onChange={(e) => setUploadClosingPrice(e.target.value)}
                      placeholder="3250"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="upload-modal">{language === 'kn' ? 'ಮೋಡಲ್ ಬೆಲೆ (₹)' : 'Modal Price (₹)'} *</Label>
                    <Input
                      id="upload-modal"
                      type="number"
                      step="0.01"
                      value={uploadModalPrice}
                      onChange={(e) => setUploadModalPrice(e.target.value)}
                      placeholder="3225"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="upload-quantity">{language === 'kn' ? 'ವ್ಯಾಪಾರ ಪ್ರಮಾಣ' : 'Quantity Traded'}</Label>
                    <Input
                      id="upload-quantity"
                      type="number"
                      step="0.01"
                      value={uploadQuantity}
                      onChange={(e) => setUploadQuantity(e.target.value)}
                      placeholder="250"
                    />
                  </div>

                  <div>
                    <Label htmlFor="upload-unit">{language === 'kn' ? 'ಘಟಕ' : 'Unit'}</Label>
                    <Select value={uploadUnit} onValueChange={setUploadUnit}>
                      <SelectTrigger id="upload-unit">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="quintal">Quintal</SelectItem>
                        <SelectItem value="kg">Kilogram</SelectItem>
                        <SelectItem value="ton">Ton</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button type="submit" disabled={uploading} className="w-full">
                  {uploading ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      {language === 'kn' ? 'ಅಪ್‌ಲೋಡ್ ಆಗುತ್ತಿದೆ...' : 'Uploading...'}
                    </>
                  ) : (
                    <>
                      <Upload className="h-4 w-4 mr-2" />
                      {language === 'kn' ? 'ದರಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ' : 'Upload Rates'}
                    </>
                  )}
                </Button>
              </form>
            </Card>

            <Card className="p-6 mt-4 bg-blue-50 dark:bg-blue-950">
              <h4 className="font-semibold mb-2">
                {language === 'kn' ? '📋 ಸೂಚನೆಗಳು:' : '📋 Instructions:'}
              </h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• {language === 'kn' ? 'ಎಲ್ಲಾ ಕ್ಷೇತ್ರಗಳನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ತುಂಬಿಸಿ' : 'Fill all fields carefully'}</li>
                <li>• {language === 'kn' ? 'ಬೆಲೆಗಳು ಭಾರತೀಯ ರೂಪಾಯಿಗಳಲ್ಲಿ (₹)' : 'Prices should be in Indian Rupees (₹)'}</li>
                <li>• {language === 'kn' ? 'ಮೋಡಲ್ ಬೆಲೆ ಸಾಮಾನ್ಯವಾಗಿ ಆರಂಭ ಮತ್ತು ಮುಕ್ತಾಯ ನಡುವೆ' : 'Modal price is usually between opening and closing'}</li>
                <li>• {language === 'kn' ? 'ಪ್ರತಿದಿನ ಹೊಸ ದರಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ' : 'Upload fresh rates daily for accuracy'}</li>
              </ul>
            </Card>
          </TabsContent>

          {/* Equipment Tab - Keep existing */}
          <TabsContent value="equipment" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {equipment.map((item, index) => (
                <Card key={index} className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-1">
                        {language === 'kn' ? item.nameKn : item.name}
                      </h3>
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge variant="outline">{item.type}</Badge>
                        {item.available ? (
                          <Badge className="bg-green-600">
                            {language === 'kn' ? 'ಲಭ್ಯವಿದೆ' : 'Available'}
                          </Badge>
                        ) : (
                          <Badge variant="secondary">
                            {language === 'kn' ? 'ಬುಕ್ಡ್' : 'Booked'}
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground mb-1">
                        <MapPin className="h-3 w-3 mr-1" />
                        {language === 'kn' ? item.locationKn : item.location}
                      </div>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                        <span className="text-sm font-semibold">{item.rating}</span>
                        <span className="text-sm text-muted-foreground ml-1">/5</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-muted rounded-lg p-3 mb-3">
                    <div className="flex items-baseline">
                      <span className="text-2xl font-bold text-primary">₹{item.pricePerDay}</span>
                      <span className="text-sm text-muted-foreground ml-2">
                        {language === 'kn' ? '/ ದಿನ' : '/ day'}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm mb-3">
                    <span className="text-muted-foreground">
                      {language === 'kn' ? 'ಮಾಲೀಕರು' : 'Owner'}: {item.owner}
                    </span>
                  </div>

                  <div className="flex space-x-2">
                    <Button 
                      className="flex-1" 
                      disabled={!item.available}
                    >
                      {language === 'kn' ? 'ಬುಕ್ ಮಾಡಿ' : 'Book Now'}
                    </Button>
                    <Button variant="outline" size="icon" asChild>
                      <a href={`tel:${item.phone}`}>
                        <Phone className="h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}