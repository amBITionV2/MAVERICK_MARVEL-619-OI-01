"use client";

import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Heart, Plus, Calendar, Syringe, AlertCircle, 
  Milk, Phone, MapPin, Bell
} from 'lucide-react';

interface Animal {
  id: number;
  name: string;
  type: string;
  type_kn: string;
  breed: string;
  age: number;
  health_status: 'healthy' | 'sick' | 'recovering';
  last_checkup: string;
  next_vaccination: string;
  milk_production?: number;
}

interface VetService {
  id: number;
  name: string;
  name_kn: string;
  specialization: string;
  location: string;
  location_kn: string;
  phone: string;
  distance: number;
  available: boolean;
}

export default function LivestockPage() {
  const { language } = useLanguage();
  
  const animals: Animal[] = [
    {
      id: 1,
      name: 'Lakshmi',
      type: 'Cow',
      type_kn: 'ಹಸು',
      breed: 'Holstein Friesian',
      age: 4,
      health_status: 'healthy',
      last_checkup: '2025-01-05',
      next_vaccination: '2025-02-15',
      milk_production: 18
    },
    {
      id: 2,
      name: 'Nandi',
      type: 'Bull',
      type_kn: 'ಎತ್ತು',
      breed: 'Amrit Mahal',
      age: 5,
      health_status: 'healthy',
      last_checkup: '2024-12-28',
      next_vaccination: '2025-01-28'
    },
    {
      id: 3,
      name: 'Ganga',
      type: 'Buffalo',
      type_kn: 'ಎಮ್ಮೆ',
      breed: 'Murrah',
      age: 3,
      health_status: 'recovering',
      last_checkup: '2025-01-12',
      next_vaccination: '2025-03-10',
      milk_production: 12
    }
  ];

  const vaccinationSchedule = [
    {
      animal: 'Lakshmi',
      vaccine: 'FMD (Foot and Mouth Disease)',
      vaccine_kn: 'ಎಫ್‌ಎಂಡಿ (ಪಾದ ಮತ್ತು ಬಾಯಿ ರೋಗ)',
      due_date: '2025-02-15',
      status: 'upcoming'
    },
    {
      animal: 'Nandi',
      vaccine: 'Brucellosis',
      vaccine_kn: 'ಬ್ರೂಸೆಲ್ಲೋಸಿಸ್',
      due_date: '2025-01-28',
      status: 'due_soon'
    },
    {
      animal: 'Ganga',
      vaccine: 'Hemorrhagic Septicemia',
      vaccine_kn: 'ಹೆಮರಾಜಿಕ್ ಸೆಪ್ಟಿಸಿಮಿಯಾ',
      due_date: '2025-03-10',
      status: 'upcoming'
    }
  ];

  const commonDiseases = [
    {
      name: 'Foot and Mouth Disease (FMD)',
      name_kn: 'ಪಾದ ಮತ್ತು ಬಾಯಿ ರೋಗ',
      symptoms: ['Fever', 'Blisters on mouth and feet', 'Excessive salivation', 'Lameness'],
      symptoms_kn: ['ಜ್ವರ', 'ಬಾಯಿ ಮತ್ತು ಕಾಲುಗಳ ಮೇಲೆ ಗುಳ್ಳೆಗಳು', 'ಅತಿಯಾದ ಲಾಲಾರಸ', 'ಕುಂಟುವಿಕೆ'],
      treatment: 'Isolate affected animals, provide supportive care, consult veterinarian immediately',
      treatment_kn: 'ಪೀಡಿತ ಪ್ರಾಣಿಗಳನ್ನು ಪ್ರತ್ಯೇಕಿಸಿ, ಬೆಂಬಲ ಆರೈಕೆ ನೀಡಿ, ತಕ್ಷಣ ಪಶುವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ'
    },
    {
      name: 'Mastitis',
      name_kn: 'ಮಾಸ್ಟೈಟಿಸ್',
      symptoms: ['Swollen udder', 'Abnormal milk', 'Pain in udder', 'Reduced milk production'],
      symptoms_kn: ['ಊದಿದ ಕೆಚ್ಚಲು', 'ಅಸಹಜ ಹಾಲು', 'ಕೆಚ್ಚಲಿನಲ್ಲಿ ನೋವು', 'ಹಾಲು ಉತ್ಪಾದನೆ ಕಡಿಮೆ'],
      treatment: 'Apply warm compress, milk out regularly, antibiotic treatment from vet',
      treatment_kn: 'ಬೆಚ್ಚಗಿನ ಸೆಕ್ಕು ಹಾಕಿ, ನಿಯಮಿತವಾಗಿ ಹಾಲು ಕರೆ, ಪಶುವೈದ್ಯರಿಂದ ಪ್ರತಿಜೀವಕ ಚಿಕಿತ್ಸೆ'
    },
    {
      name: 'Bloat',
      name_kn: 'ಹಣೆಬಾವು',
      symptoms: ['Swollen left side', 'Difficulty breathing', 'Restlessness', 'Reduced appetite'],
      symptoms_kn: ['ಊದಿದ ಎಡಭಾಗ', 'ಉಸಿರಾಟದ ತೊಂದರೆ', 'ಚಡಪಡಿಕೆ', 'ಆಹಾರ ಕಡಿಮೆ'],
      treatment: 'Stop feeding, walk the animal, pass stomach tube, emergency vet care',
      treatment_kn: 'ಆಹಾರ ನೀಡುವುದನ್ನು ನಿಲ್ಲಿಸಿ, ಪ್ರಾಣಿಯನ್ನು ನಡೆಸಿ, ಹೊಟ್ಟೆ ಕೊಳವೆ ಹಾಕಿ, ತುರ್ತು ಪಶು ಆರೈಕೆ'
    }
  ];

  const vetServices: VetService[] = [
    {
      id: 1,
      name: 'Dr. Ramesh Kumar',
      name_kn: 'ಡಾ. ರಮೇಶ್ ಕುಮಾರ್',
      specialization: 'Cattle Specialist',
      location: 'Mandya, Near Bus Stand',
      location_kn: 'ಮಂಡ್ಯ, ಬಸ್ ನಿಲ್ದಾಣದ ಸಮೀಪ',
      phone: '+91 98765 43210',
      distance: 3.2,
      available: true
    },
    {
      id: 2,
      name: 'Dr. Suma Bhat',
      name_kn: 'ಡಾ. ಸುಮಾ ಭಟ್',
      specialization: 'General Veterinary',
      location: 'Mysore Road, Srirangapatna',
      location_kn: 'ಮೈಸೂರು ರಸ್ತೆ, ಶ್ರೀರಂಗಪಟ್ಟಣ',
      phone: '+91 98765 43211',
      distance: 5.8,
      available: true
    },
    {
      id: 3,
      name: 'Govt Veterinary Hospital',
      name_kn: 'ಸರ್ಕಾರಿ ಪಶುವೈದ್ಯ ಆಸ್ಪತ್ರೆ',
      specialization: 'All Services',
      location: 'Maddur, Main Road',
      location_kn: 'ಮದ್ದೂರು, ಮುಖ್ಯ ರಸ್ತೆ',
      phone: '+91 98765 43212',
      distance: 7.5,
      available: false
    }
  ];

  const nutritionGuides = [
    {
      category: 'Milch Cow',
      category_kn: 'ಹಾಲು ಕರೆಯುವ ಹಸು',
      dailyFeed: ['Green fodder: 25-30 kg', 'Dry fodder: 5-7 kg', 'Concentrate: 3-4 kg', 'Mineral mixture: 50g'],
      dailyFeed_kn: ['ಹಸಿರು ಮೇವು: 25-30 ಕೆಜಿ', 'ಒಣ ಮೇವು: 5-7 ಕೆಜಿ', 'ಸಾಂದ್ರೀಕೃತ: 3-4 ಕೆಜಿ', 'ಖನಿಜ ಮಿಶ್ರಣ: 50 ಗ್ರಾಂ']
    },
    {
      category: 'Working Bull',
      category_kn: 'ಕೆಲಸದ ಎತ್ತು',
      dailyFeed: ['Green fodder: 20-25 kg', 'Dry fodder: 4-5 kg', 'Concentrate: 2-3 kg', 'Salt: 30g'],
      dailyFeed_kn: ['ಹಸಿರು ಮೇವು: 20-25 ಕೆಜಿ', 'ಒಣ ಮೇವು: 4-5 ಕೆಜಿ', 'ಸಾಂದ್ರೀಕೃತ: 2-3 ಕೆಜಿ', 'ಉಪ್ಪು: 30 ಗ್ರಾಂ']
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              {language === 'kn' ? 'ಪಶುಪಾಲನೆ ಸಹಾಯಕ' : 'Livestock Care Assistant'}
            </h1>
            <p className="text-muted-foreground">
              {language === 'kn' 
                ? 'ನಿಮ್ಮ ಪಶುಗಳ ಆರೋಗ್ಯ ಮತ್ತು ಉತ್ಪಾದಕತೆಯನ್ನು ನಿರ್ವಹಿಸಿ'
                : 'Manage your livestock health and productivity'
              }
            </p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            {language === 'kn' ? 'ಪ್ರಾಣಿ ಸೇರಿಸಿ' : 'Add Animal'}
          </Button>
        </div>

        <Tabs defaultValue="animals" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="animals">
              {language === 'kn' ? 'ಪ್ರಾಣಿಗಳು' : 'Animals'}
            </TabsTrigger>
            <TabsTrigger value="vaccination">
              {language === 'kn' ? 'ಲಸಿಕೆ' : 'Vaccination'}
            </TabsTrigger>
            <TabsTrigger value="diseases">
              {language === 'kn' ? 'ರೋಗಗಳು' : 'Diseases'}
            </TabsTrigger>
            <TabsTrigger value="services">
              {language === 'kn' ? 'ಸೇವೆಗಳು' : 'Services'}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="animals" className="space-y-4">
            {animals.map((animal) => (
              <Card key={animal.id} className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Heart className="h-8 w-8 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-xl font-semibold">{animal.name}</h3>
                        <Badge variant={
                          animal.health_status === 'healthy' ? 'default' :
                          animal.health_status === 'recovering' ? 'secondary' : 'destructive'
                        }>
                          {animal.health_status === 'healthy' ? (language === 'kn' ? 'ಆರೋಗ್ಯವಂತ' : 'Healthy') :
                           animal.health_status === 'recovering' ? (language === 'kn' ? 'ಚೇತರಿಸಿಕೊಳ್ಳುತ್ತಿದೆ' : 'Recovering') :
                           (language === 'kn' ? 'ಅನಾರೋಗ್ಯ' : 'Sick')}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4">
                        {language === 'kn' ? animal.type_kn : animal.type} • {animal.breed} • {animal.age} {language === 'kn' ? 'ವರ್ಷಗಳು' : 'years'}
                      </p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="flex items-center space-x-2 text-sm">
                          <Heart className="h-4 w-4 text-red-500" />
                          <div>
                            <p className="text-muted-foreground">{language === 'kn' ? 'ಕೊನೆಯ ತಪಾಸಣೆ' : 'Last Checkup'}</p>
                            <p className="font-semibold">{animal.last_checkup}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 text-sm">
                          <Syringe className="h-4 w-4 text-blue-500" />
                          <div>
                            <p className="text-muted-foreground">{language === 'kn' ? 'ಮುಂದಿನ ಲಸಿಕೆ' : 'Next Vaccination'}</p>
                            <p className="font-semibold">{animal.next_vaccination}</p>
                          </div>
                        </div>
                        {animal.milk_production && (
                          <div className="flex items-center space-x-2 text-sm">
                            <Milk className="h-4 w-4 text-primary" />
                            <div>
                              <p className="text-muted-foreground">{language === 'kn' ? 'ದೈನಂದಿನ ಹಾಲು' : 'Daily Milk'}</p>
                              <p className="font-semibold">{animal.milk_production}L</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    {language === 'kn' ? 'ವಿವರಗಳು' : 'View Details'}
                  </Button>
                </div>
              </Card>
            ))}

            {/* Nutrition Guide */}
            <Card className="p-6 bg-muted mt-6">
              <h3 className="font-semibold mb-4 flex items-center">
                <Heart className="h-5 w-5 mr-2 text-primary" />
                {language === 'kn' ? 'ಪೋಷಣೆ ಮಾರ್ಗದರ್ಶಿ' : 'Nutrition Guide'}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {nutritionGuides.map((guide, idx) => (
                  <div key={idx} className="bg-background p-4 rounded-lg">
                    <h4 className="font-semibold mb-3">
                      {language === 'kn' ? guide.category_kn : guide.category}
                    </h4>
                    <ul className="space-y-2">
                      {(language === 'kn' ? guide.dailyFeed_kn : guide.dailyFeed).map((item, i) => (
                        <li key={i} className="text-sm flex items-start">
                          <span className="inline-block w-2 h-2 bg-primary rounded-full mr-2 mt-1.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="vaccination" className="space-y-4">
            <Card className="p-6 bg-orange-50 dark:bg-orange-950/20 border-l-4 border-l-orange-500">
              <div className="flex items-start space-x-3">
                <Bell className="h-5 w-5 text-orange-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold mb-1">
                    {language === 'kn' ? 'ಮುಂಬರುವ ಲಸಿಕೆ ಎಚ್ಚರಿಕೆ' : 'Upcoming Vaccination Alert'}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {language === 'kn'
                      ? 'ನಂದಿಗೆ ಬ್ರೂಸೆಲ್ಲೋಸಿಸ್ ಲಸಿಕೆ 13 ದಿನಗಳಲ್ಲಿ ಬೇಕು'
                      : 'Nandi needs Brucellosis vaccination in 13 days'
                    }
                  </p>
                </div>
              </div>
            </Card>

            {vaccinationSchedule.map((schedule, idx) => (
              <Card key={idx} className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-semibold">{schedule.animal}</h3>
                      <Badge variant={schedule.status === 'due_soon' ? 'destructive' : 'default'}>
                        {schedule.status === 'due_soon' ? 
                          (language === 'kn' ? 'ಶೀಘ್ರದಲ್ಲಿ' : 'Due Soon') :
                          (language === 'kn' ? 'ಮುಂಬರುವ' : 'Upcoming')
                        }
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      {language === 'kn' ? schedule.vaccine_kn : schedule.vaccine}
                    </p>
                    <div className="flex items-center text-sm">
                      <Calendar className="h-4 w-4 mr-2 text-primary" />
                      <span>{language === 'kn' ? 'ದಿನಾಂಕ:' : 'Due Date:'} {schedule.due_date}</span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    <Bell className="h-4 w-4 mr-2" />
                    {language === 'kn' ? 'ಜ್ಞಾಪನೆ ಹೊಂದಿಸಿ' : 'Set Reminder'}
                  </Button>
                </div>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="diseases" className="space-y-4">
            {commonDiseases.map((disease, idx) => (
              <Card key={idx} className="p-6">
                <h3 className="text-lg font-semibold mb-3">
                  {language === 'kn' ? disease.name_kn : disease.name}
                </h3>
                
                <div className="mb-4">
                  <h4 className="font-semibold text-sm mb-2 flex items-center">
                    <AlertCircle className="h-4 w-4 mr-2 text-red-500" />
                    {language === 'kn' ? 'ಲಕ್ಷಣಗಳು:' : 'Symptoms:'}
                  </h4>
                  <ul className="space-y-1 ml-6">
                    {(language === 'kn' ? disease.symptoms_kn : disease.symptoms).map((symptom, i) => (
                      <li key={i} className="text-sm flex items-start">
                        <span className="inline-block w-2 h-2 bg-red-500 rounded-full mr-2 mt-1.5" />
                        {symptom}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 bg-muted rounded-lg">
                  <h4 className="font-semibold text-sm mb-2">
                    {language === 'kn' ? 'ಚಿಕಿತ್ಸೆ:' : 'Treatment:'}
                  </h4>
                  <p className="text-sm">
                    {language === 'kn' ? disease.treatment_kn : disease.treatment}
                  </p>
                </div>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="services" className="space-y-4">
            {vetServices.map((vet) => (
              <Card key={vet.id} className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-semibold text-lg">
                        {language === 'kn' ? vet.name_kn : vet.name}
                      </h3>
                      <Badge variant={vet.available ? 'default' : 'secondary'}>
                        {vet.available ? 
                          (language === 'kn' ? 'ಲಭ್ಯ' : 'Available') :
                          (language === 'kn' ? 'ಲಭ್ಯವಿಲ್ಲ' : 'Unavailable')
                        }
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{vet.specialization}</p>
                    
                    <div className="space-y-2">
                      <div className="flex items-center text-sm">
                        <MapPin className="h-4 w-4 mr-2 text-primary" />
                        <span>{language === 'kn' ? vet.location_kn : vet.location}</span>
                        <span className="text-muted-foreground ml-2">({vet.distance} km)</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <Phone className="h-4 w-4 mr-2 text-primary" />
                        <span>{vet.phone}</span>
                      </div>
                    </div>
                  </div>
                  <Button variant={vet.available ? "default" : "outline"} size="sm">
                    <Phone className="h-4 w-4 mr-2" />
                    {language === 'kn' ? 'ಕರೆ ಮಾಡಿ' : 'Call Now'}
                  </Button>
                </div>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}