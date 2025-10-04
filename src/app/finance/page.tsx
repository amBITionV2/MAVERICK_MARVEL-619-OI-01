"use client";

import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DollarSign, ShieldCheck, CreditCard, TrendingUp, FileText, CheckCircle } from 'lucide-react';

export default function FinancePage() {
  const { language } = useLanguage();
  const [showLoanForm, setShowLoanForm] = useState(false);
  const [showInsuranceForm, setShowInsuranceForm] = useState(false);

  const services = [
    {
      icon: DollarSign,
      titleEn: 'Microloans',
      titleKn: 'ಸೂಕ್ಷ್ಮ ಸಾಲಗಳು',
      descEn: 'Quick loans for seeds, fertilizers, and equipment',
      descKn: 'ಬೀಜಗಳು, ಗೊಬ್ಬರಗಳು ಮತ್ತು ಉಪಕರಣಗಳಿಗಾಗಿ ತ್ವರಿತ ಸಾಲಗಳು',
      amount: '₹10,000 - ₹5,00,000',
      interest: '8-12% p.a.'
    },
    {
      icon: ShieldCheck,
      titleEn: 'Crop Insurance',
      titleKn: 'ಬೆಳೆ ವಿಮೆ',
      descEn: 'Protect your crops from natural calamities',
      descKn: 'ನೈಸರ್ಗಿಕ ವಿಕೋಪಗಳಿಂದ ನಿಮ್ಮ ಬೆಳೆಗಳನ್ನು ರಕ್ಷಿಸಿ',
      amount: 'Coverage up to ₹10 lakhs',
      interest: 'Low premium'
    },
    {
      icon: CreditCard,
      titleEn: 'Kisan Credit Card',
      titleKn: 'ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್',
      descEn: 'Credit facility for farming needs',
      descKn: 'ಕೃಷಿ ಅಗತ್ಯಗಳಿಗಾಗಿ ಕ್ರೆಡಿಟ್ ಸೌಲಭ್ಯ',
      amount: 'Up to ₹3 lakhs',
      interest: '4% interest subvention'
    }
  ];

  const myApplications = [
    {
      id: 1,
      type: 'Microloan',
      type_kn: 'ಸೂಕ್ಷ್ಮ ಸಾಲ',
      amount: '₹50,000',
      status: 'approved',
      date: '2025-01-10',
      bank: 'State Bank of India'
    },
    {
      id: 2,
      type: 'Crop Insurance',
      type_kn: 'ಬೆಳೆ ವಿಮೆ',
      amount: '₹2,00,000 coverage',
      status: 'pending',
      date: '2025-01-12',
      bank: 'ICICI Lombard'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">
            {language === 'kn' ? 'ಹಣಕಾಸು ಸೇವೆಗಳು' : 'Financial Services'}
          </h1>
          <p className="text-muted-foreground">
            {language === 'kn' 
              ? 'ಸಾಲಗಳು, ವಿಮೆ ಮತ್ತು ಕ್ರೆಡಿಟ್ ಸೌಲಭ್ಯಗಳನ್ನು ಪ್ರವೇಶಿಸಿ'
              : 'Access loans, insurance, and credit facilities'
            }
          </p>
        </div>

        <Card className="p-6 mb-6 bg-gradient-to-r from-green-600 to-green-700 text-white">
          <div className="flex items-start space-x-4">
            <TrendingUp className="h-12 w-12 flex-shrink-0" />
            <div>
              <h3 className="text-2xl font-bold mb-2">
                {language === 'kn' ? 'AI-ಆಧಾರಿತ ಕ್ರೆಡಿಟ್ ಸ್ಕೋರ್' : 'AI-Powered Credit Score'}
              </h3>
              <p className="opacity-90 mb-4">
                {language === 'kn'
                  ? 'ನಿಮ್ಮ ಕೃಷಿ ಡೇಟಾವನ್ನು ಆಧರಿಸಿ ಸಾಲಗಳಿಗೆ ಪ್ರವೇಶ ಪಡೆಯಿರಿ. ಯಾವುದೇ ಕ್ರೆಡಿಟ್ ಇತಿಹಾಸ ಅಗತ್ಯವಿಲ್ಲ!'
                  : 'Get access to loans based on your farming data. No credit history needed!'
                }
              </p>
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span>{language === 'kn' ? 'ನಿಮ್ಮ ಸ್ಕೋರ್:' : 'Your Score:'}</span>
                  <span className="text-2xl font-bold">750/900</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-3">
                  <div className="bg-white h-3 rounded-full" style={{ width: '83%' }} />
                </div>
              </div>
              <Button variant="secondary">
                {language === 'kn' ? 'ಸ್ಕೋರ್ ವಿವರಗಳು' : 'Score Details'}
              </Button>
            </div>
          </div>
        </Card>

        <Tabs defaultValue="services" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="services">
              {language === 'kn' ? 'ಸೇವೆಗಳು' : 'Services'}
            </TabsTrigger>
            <TabsTrigger value="applications">
              {language === 'kn' ? 'ನನ್ನ ಅರ್ಜಿಗಳು' : 'My Applications'}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="services" className="space-y-4">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4 flex-1">
                      <div className="bg-primary/10 p-3 rounded-lg">
                        <Icon className="h-8 w-8 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold mb-1">
                          {language === 'kn' ? service.titleKn : service.titleEn}
                        </h3>
                        <p className="text-muted-foreground mb-3">
                          {language === 'kn' ? service.descKn : service.descEn}
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">
                              {language === 'kn' ? 'ಮೊತ್ತ:' : 'Amount:'}
                            </span>
                            <span className="font-semibold ml-2">{service.amount}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">
                              {language === 'kn' ? 'ಬಡ್ಡಿ:' : 'Interest:'}
                            </span>
                            <span className="font-semibold ml-2">{service.interest}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <Button 
                      className="ml-4"
                      onClick={() => {
                        if (service.titleEn === 'Microloans') setShowLoanForm(true);
                        if (service.titleEn === 'Crop Insurance') setShowInsuranceForm(true);
                      }}
                    >
                      {language === 'kn' ? 'ಅರ್ಜಿ ಸಲ್ಲಿಸಿ' : 'Apply Now'}
                    </Button>
                  </div>
                </Card>
              );
            })}

            {/* Loan Application Form */}
            {showLoanForm && (
              <Card className="p-6 border-2 border-primary">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">
                    {language === 'kn' ? 'ಸಾಲ ಅರ್ಜಿ' : 'Loan Application'}
                  </h3>
                  <Button variant="ghost" size="sm" onClick={() => setShowLoanForm(false)}>
                    {language === 'kn' ? 'ಮುಚ್ಚಿ' : 'Close'}
                  </Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      {language === 'kn' ? 'ಸಂಪೂರ್ಣ ಹೆಸರು' : 'Full Name'}
                    </label>
                    <Input placeholder={language === 'kn' ? 'ನಿಮ್ಮ ಹೆಸರು' : 'Your name'} />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      {language === 'kn' ? 'ಫೋನ್ ಸಂಖ್ಯೆ' : 'Phone Number'}
                    </label>
                    <Input placeholder="+91 98765 43210" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      {language === 'kn' ? 'ಸಾಲ ಮೊತ್ತ' : 'Loan Amount'}
                    </label>
                    <Input type="number" placeholder="50000" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      {language === 'kn' ? 'ಉದ್ದೇಶ' : 'Purpose'}
                    </label>
                    <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                      <option value="seeds">{language === 'kn' ? 'ಬೀಜಗಳು' : 'Seeds'}</option>
                      <option value="fertilizer">{language === 'kn' ? 'ಗೊಬ್ಬರ' : 'Fertilizer'}</option>
                      <option value="equipment">{language === 'kn' ? 'ಉಪಕರಣಗಳು' : 'Equipment'}</option>
                      <option value="other">{language === 'kn' ? 'ಇತರೆ' : 'Other'}</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      {language === 'kn' ? 'ಭೂಮಿ ಹಿಡುವಳಿ (ಎಕರೆ)' : 'Land Holding (acres)'}
                    </label>
                    <Input type="number" placeholder="5" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      {language === 'kn' ? 'ವಾರ್ಷಿಕ ಆದಾಯ' : 'Annual Income'}
                    </label>
                    <Input type="number" placeholder="200000" />
                  </div>
                </div>
                <div className="mt-4">
                  <label className="text-sm font-medium mb-2 block">
                    {language === 'kn' ? 'ವಿಳಾಸ' : 'Address'}
                  </label>
                  <Input placeholder={language === 'kn' ? 'ನಿಮ್ಮ ಸಂಪೂರ್ಣ ವಿಳಾಸ' : 'Your full address'} />
                </div>
                <Button className="w-full mt-4">
                  {language === 'kn' ? 'ಅರ್ಜಿ ಸಲ್ಲಿಸಿ' : 'Submit Application'}
                </Button>
              </Card>
            )}

            {/* Insurance Application Form */}
            {showInsuranceForm && (
              <Card className="p-6 border-2 border-primary">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">
                    {language === 'kn' ? 'ಬೆಳೆ ವಿಮೆ ಅರ್ಜಿ' : 'Crop Insurance Application'}
                  </h3>
                  <Button variant="ghost" size="sm" onClick={() => setShowInsuranceForm(false)}>
                    {language === 'kn' ? 'ಮುಚ್ಚಿ' : 'Close'}
                  </Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      {language === 'kn' ? 'ರೈತರ ಹೆಸರು' : 'Farmer Name'}
                    </label>
                    <Input placeholder={language === 'kn' ? 'ನಿಮ್ಮ ಹೆಸರು' : 'Your name'} />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      {language === 'kn' ? 'ಬೆಳೆ' : 'Crop'}
                    </label>
                    <Input placeholder={language === 'kn' ? 'ಉದಾ: ಭತ್ತ' : 'e.g. Rice'} />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      {language === 'kn' ? 'ವಿಸ್ತೀರ್ಣ (ಎಕರೆ)' : 'Area (acres)'}
                    </label>
                    <Input type="number" placeholder="5" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      {language === 'kn' ? 'ವಿಮೆ ಮೊತ್ತ' : 'Sum Insured'}
                    </label>
                    <Input type="number" placeholder="200000" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      {language === 'kn' ? 'ಬಿತ್ತನೆ ದಿನಾಂಕ' : 'Sowing Date'}
                    </label>
                    <Input type="date" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      {language === 'kn' ? 'ಋತು' : 'Season'}
                    </label>
                    <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                      <option value="kharif">{language === 'kn' ? 'ಖರೀಫ್' : 'Kharif'}</option>
                      <option value="rabi">{language === 'kn' ? 'ರಬಿ' : 'Rabi'}</option>
                      <option value="summer">{language === 'kn' ? 'ಬೇಸಿಗೆ' : 'Summer'}</option>
                    </select>
                  </div>
                </div>
                <div className="mt-4">
                  <label className="text-sm font-medium mb-2 block">
                    {language === 'kn' ? 'ಸರ್ವೆ ಸಂಖ್ಯೆ' : 'Survey Number'}
                  </label>
                  <Input placeholder={language === 'kn' ? 'ಭೂಮಿ ಸರ್ವೆ ಸಂಖ್ಯೆ' : 'Land survey number'} />
                </div>
                <Button className="w-full mt-4">
                  {language === 'kn' ? 'ಅರ್ಜಿ ಸಲ್ಲಿಸಿ' : 'Submit Application'}
                </Button>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="applications" className="space-y-4">
            {myApplications.map((app) => (
              <Card key={app.id} className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-semibold text-lg">
                        {language === 'kn' ? app.type_kn : app.type}
                      </h3>
                      <Badge variant={app.status === 'approved' ? 'default' : 'secondary'}>
                        {app.status === 'approved' ? 
                          (language === 'kn' ? 'ಅನುಮೋದಿತ' : 'Approved') :
                          (language === 'kn' ? 'ಬಾಕಿ' : 'Pending')
                        }
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{app.bank}</p>
                    <div className="flex items-center space-x-6 text-sm">
                      <div>
                        <span className="text-muted-foreground">{language === 'kn' ? 'ಮೊತ್ತ:' : 'Amount:'}</span>
                        <span className="font-semibold ml-2">{app.amount}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">{language === 'kn' ? 'ದಿನಾಂಕ:' : 'Date:'}</span>
                        <span className="ml-2">{app.date}</span>
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    <FileText className="h-4 w-4 mr-2" />
                    {language === 'kn' ? 'ವಿವರಗಳು' : 'Details'}
                  </Button>
                </div>
              </Card>
            ))}
          </TabsContent>
        </Tabs>

        <Card className="p-6 mt-6 bg-muted">
          <h3 className="font-semibold mb-2">
            {language === 'kn' ? 'ಪಾಲುದಾರ ಬ್ಯಾಂಕುಗಳು ಮತ್ತು ವಿಮಾ ಕಂಪನಿಗಳು' : 'Partner Banks & Insurance Companies'}
          </h3>
          <p className="text-sm text-muted-foreground">
            {language === 'kn'
              ? 'ನಾವು ಎಸ್‌ಬಿಐ, ಐಸಿಐಸಿಐ, ಎಚ್‌ಡಿಎಫ್‌ಸಿ, ಸ್ಥಳೀಯ ಸಹಕಾರಿ ಬ್ಯಾಂಕುಗಳು ಮತ್ತು ಪ್ರಮುಖ ವಿಮಾ ಪೂರೈಕೆದಾರರೊಂದಿಗೆ ಕೆಲಸ ಮಾಡುತ್ತೇವೆ.'
              : 'We work with SBI, ICICI, HDFC, local cooperative banks, and major insurance providers.'
            }
          </p>
        </Card>
      </main>
    </div>
  );
}