"use client";

import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Droplets, Calendar, Clock, TrendingUp, AlertTriangle, 
  Gauge, Thermometer, Wind, CloudRain, Settings
} from 'lucide-react';

interface IrrigationSchedule {
  id: number;
  plot: string;
  plot_kn: string;
  crop: string;
  crop_kn: string;
  next_irrigation: string;
  duration: number;
  water_needed: number;
  method: string;
}

interface WaterUsageData {
  date: string;
  usage: number;
  crop: string;
}

export default function IrrigationPage() {
  const { language } = useLanguage();

  const irrigationSchedule: IrrigationSchedule[] = [
    {
      id: 1,
      plot: 'Plot A - Main Field',
      plot_kn: 'ಪ್ಲಾಟ್ A - ಮುಖ್ಯ ಹೊಲ',
      crop: 'Rice',
      crop_kn: 'ಭತ್ತ',
      next_irrigation: '2025-01-15 06:00 AM',
      duration: 120,
      water_needed: 2500,
      method: 'Flood Irrigation'
    },
    {
      id: 2,
      plot: 'Plot B - Vegetable Garden',
      plot_kn: 'ಪ್ಲಾಟ್ B - ತರಕಾರಿ ತೋಟ',
      crop: 'Tomato',
      crop_kn: 'ಟೊಮೇಟೊ',
      next_irrigation: '2025-01-15 05:30 PM',
      duration: 45,
      water_needed: 800,
      method: 'Drip Irrigation'
    },
    {
      id: 3,
      plot: 'Plot C - Orchard',
      plot_kn: 'ಪ್ಲಾಟ್ C - ಹಣ್ಣಿನ ತೋಟ',
      crop: 'Mango',
      crop_kn: 'ಮಾವು',
      next_irrigation: '2025-01-16 07:00 AM',
      duration: 90,
      water_needed: 1500,
      method: 'Drip Irrigation'
    }
  ];

  const soilMoistureData = [
    {
      plot: 'Plot A',
      plot_kn: 'ಪ್ಲಾಟ್ A',
      moisture: 65,
      optimal_range: '60-80%',
      status: 'optimal'
    },
    {
      plot: 'Plot B',
      plot_kn: 'ಪ್ಲಾಟ್ B',
      moisture: 45,
      optimal_range: '50-70%',
      status: 'low'
    },
    {
      plot: 'Plot C',
      plot_kn: 'ಪ್ಲಾಟ್ C',
      moisture: 72,
      optimal_range: '60-80%',
      status: 'optimal'
    }
  ];

  const weeklyUsage: WaterUsageData[] = [
    { date: '2025-01-08', usage: 8500, crop: 'All' },
    { date: '2025-01-09', usage: 7200, crop: 'All' },
    { date: '2025-01-10', usage: 9100, crop: 'All' },
    { date: '2025-01-11', usage: 6800, crop: 'All' },
    { date: '2025-01-12', usage: 8900, crop: 'All' },
    { date: '2025-01-13', usage: 7500, crop: 'All' },
    { date: '2025-01-14', usage: 8200, crop: 'All' }
  ];

  const totalUsageThisWeek = weeklyUsage.reduce((sum, day) => sum + day.usage, 0);
  const avgDailyUsage = Math.round(totalUsageThisWeek / weeklyUsage.length);

  const irrigationTips = [
    {
      title: 'Best Time to Irrigate',
      title_kn: 'ನೀರಾವರಿ ಮಾಡಲು ಉತ್ತಮ ಸಮಯ',
      tip: 'Early morning (5-7 AM) or late evening (5-7 PM) to minimize water loss through evaporation',
      tip_kn: 'ಆವಿಯಾಗುವ ಮೂಲಕ ನೀರಿನ ನಷ್ಟವನ್ನು ಕಡಿಮೆ ಮಾಡಲು ಮುಂಜಾನೆ (5-7 AM) ಅಥವಾ ಸಂಜೆ (5-7 PM)'
    },
    {
      title: 'Drip Irrigation Benefits',
      title_kn: 'ಡ್ರಿಪ್ ನೀರಾವರಿ ಪ್ರಯೋಜನಗಳು',
      tip: 'Saves up to 60% water compared to flood irrigation and delivers water directly to roots',
      tip_kn: 'ಪ್ರವಾಹ ನೀರಾವರಿಗೆ ಹೋಲಿಸಿದರೆ 60% ವರೆಗೆ ನೀರು ಉಳಿಸುತ್ತದೆ ಮತ್ತು ನೀರನ್ನು ನೇರವಾಗಿ ಬೇರುಗಳಿಗೆ ತಲುಪಿಸುತ್ತದೆ'
    },
    {
      title: 'Mulching',
      title_kn: 'ಮಲ್ಚಿಂಗ್',
      tip: 'Apply organic mulch to retain soil moisture and reduce irrigation frequency',
      tip_kn: 'ಮಣ್ಣಿನ ತೇವಾಂಶವನ್ನು ಉಳಿಸಿಕೊಳ್ಳಲು ಮತ್ತು ನೀರಾವರಿ ಆವರ್ತನವನ್ನು ಕಡಿಮೆ ಮಾಡಲು ಸಾವಯವ ಮಲ್ಚ್ ಅನ್ವಯಿಸಿ'
    },
    {
      title: 'Soil Testing',
      title_kn: 'ಮಣ್ಣು ಪರೀಕ್ಷೆ',
      tip: 'Check soil moisture before irrigating to avoid overwatering and water wastage',
      tip_kn: 'ಅತಿಯಾದ ನೀರು ಮತ್ತು ನೀರಿನ ವ್ಯರ್ಥವನ್ನು ತಪ್ಪಿಸಲು ನೀರಾವರಿ ಮಾಡುವ ಮೊದಲು ಮಣ್ಣಿನ ತೇವಾಂಶವನ್ನು ಪರಿಶೀಲಿಸಿ'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">
            {language === 'kn' ? 'ನೀರು ಮತ್ತು ನೀರಾವರಿ ನಿರ್ವಹಣೆ' : 'Water & Irrigation Management'}
          </h1>
          <p className="text-muted-foreground">
            {language === 'kn' 
              ? 'ನೀರಿನ ಬಳಕೆಯನ್ನು ಆಪ್ಟಿಮೈಸ್ ಮಾಡಿ ಮತ್ತು ನೀರಾವರಿಯನ್ನು ವೇಳಾಪಟ್ಟಿ ಮಾಡಿ'
              : 'Optimize water usage and schedule irrigation'
            }
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  {language === 'kn' ? 'ಈ ವಾರ ಒಟ್ಟು ಬಳಕೆ' : 'Total Usage This Week'}
                </p>
                <p className="text-2xl font-bold">{(totalUsageThisWeek / 1000).toFixed(1)}k L</p>
              </div>
              <Droplets className="h-10 w-10 text-blue-500" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  {language === 'kn' ? 'ಸರಾಸರಿ ದೈನಂದಿನ' : 'Average Daily'}
                </p>
                <p className="text-2xl font-bold">{(avgDailyUsage / 1000).toFixed(1)}k L</p>
              </div>
              <TrendingUp className="h-10 w-10 text-green-500" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  {language === 'kn' ? 'ಇಂದು ನಿಗದಿತ' : 'Scheduled Today'}
                </p>
                <p className="text-2xl font-bold">
                  {irrigationSchedule.filter(s => s.next_irrigation.includes('2025-01-15')).length}
                </p>
              </div>
              <Calendar className="h-10 w-10 text-primary" />
            </div>
          </Card>
        </div>

        <Tabs defaultValue="schedule" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="schedule">
              {language === 'kn' ? 'ವೇಳಾಪಟ್ಟಿ' : 'Schedule'}
            </TabsTrigger>
            <TabsTrigger value="moisture">
              {language === 'kn' ? 'ಮಣ್ಣಿನ ತೇವಾಂಶ' : 'Soil Moisture'}
            </TabsTrigger>
            <TabsTrigger value="tips">
              {language === 'kn' ? 'ಸಲಹೆಗಳು' : 'Tips'}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="schedule" className="space-y-4">
            {irrigationSchedule.map((schedule) => (
              <Card key={schedule.id} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="bg-blue-100 dark:bg-blue-900/20 p-3 rounded-lg">
                      <Droplets className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-1">
                        {language === 'kn' ? schedule.plot_kn : schedule.plot}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        {language === 'kn' ? schedule.crop_kn : schedule.crop} • {schedule.method}
                      </p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">
                            {language === 'kn' ? 'ಮುಂದಿನ ನೀರಾವರಿ' : 'Next Irrigation'}
                          </p>
                          <div className="flex items-center text-sm font-semibold">
                            <Clock className="h-4 w-4 mr-2 text-primary" />
                            {schedule.next_irrigation}
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">
                            {language === 'kn' ? 'ಅವಧಿ' : 'Duration'}
                          </p>
                          <p className="text-sm font-semibold">{schedule.duration} {language === 'kn' ? 'ನಿಮಿಷಗಳು' : 'mins'}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">
                            {language === 'kn' ? 'ನೀರು ಅಗತ್ಯ' : 'Water Needed'}
                          </p>
                          <p className="text-sm font-semibold">{schedule.water_needed}L</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    <Settings className="h-4 w-4 mr-2" />
                    {language === 'kn' ? 'ಸಂಪಾದಿಸಿ' : 'Edit'}
                  </Button>
                </div>
              </Card>
            ))}

            {/* Weather-based recommendation */}
            <Card className="p-6 bg-blue-50 dark:bg-blue-950/20 border-l-4 border-l-blue-500">
              <div className="flex items-start space-x-3">
                <CloudRain className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold mb-1">
                    {language === 'kn' ? 'ಹವಾಮಾನ ಆಧಾರಿತ ಶಿಫಾರಸು' : 'Weather-Based Recommendation'}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {language === 'kn'
                      ? 'ಶನಿವಾರದಂದು ಭಾರೀ ಮಳೆ ನಿರೀಕ್ಷಿತ. ಶುಕ್ರವಾರದಿಂದ ನೀರಾವರಿಯನ್ನು ಸ್ಥಗಿತಗೊಳಿಸಲು ಪರಿಗಣಿಸಿ.'
                      : 'Heavy rain expected on Saturday. Consider postponing irrigation from Friday.'
                    }
                  </p>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="moisture" className="space-y-4">
            {soilMoistureData.map((data, idx) => (
              <Card key={idx} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1">
                      {language === 'kn' ? data.plot_kn : data.plot}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {language === 'kn' ? 'ಆಪ್ಟಿಮಲ್ ವ್ಯಾಪ್ತಿ:' : 'Optimal Range:'} {data.optimal_range}
                    </p>

                    {/* Moisture Gauge */}
                    <div className="mb-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-semibold">
                          {language === 'kn' ? 'ಪ್ರಸ್ತುತ ತೇವಾಂಶ' : 'Current Moisture'}
                        </span>
                        <span className="text-lg font-bold">{data.moisture}%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                        <div 
                          className={`h-3 rounded-full ${
                            data.status === 'optimal' ? 'bg-green-500' :
                            data.status === 'low' ? 'bg-orange-500' :
                            'bg-blue-500'
                          }`}
                          style={{ width: `${data.moisture}%` }}
                        />
                      </div>
                    </div>

                    <Badge variant={
                      data.status === 'optimal' ? 'default' :
                      data.status === 'low' ? 'destructive' : 'secondary'
                    }>
                      {data.status === 'optimal' ? (language === 'kn' ? 'ಆಪ್ಟಿಮಲ್' : 'Optimal') :
                       data.status === 'low' ? (language === 'kn' ? 'ಕಡಿಮೆ' : 'Low') :
                       (language === 'kn' ? 'ಹೆಚ್ಚು' : 'High')}
                    </Badge>
                  </div>
                  <Gauge className={`h-12 w-12 ${
                    data.status === 'optimal' ? 'text-green-500' :
                    data.status === 'low' ? 'text-orange-500' :
                    'text-blue-500'
                  }`} />
                </div>

                {data.status === 'low' && (
                  <div className="mt-4 p-3 bg-orange-50 dark:bg-orange-950/20 rounded-lg flex items-start">
                    <AlertTriangle className="h-5 w-5 text-orange-600 mr-3 mt-0.5 flex-shrink-0" />
                    <p className="text-sm">
                      {language === 'kn'
                        ? 'ಮಣ್ಣಿನ ತೇವಾಂಶ ಆಪ್ಟಿಮಲ್ ವ್ಯಾಪ್ತಿಗಿಂತ ಕಡಿಮೆ. ಶೀಘ್ರದಲ್ಲಿ ನೀರಾವರಿ ಶಿಫಾರಸು.'
                        : 'Soil moisture below optimal range. Irrigation recommended soon.'
                      }
                    </p>
                  </div>
                )}
              </Card>
            ))}

            {/* Real-time monitoring info */}
            <Card className="p-6 bg-muted">
              <div className="flex items-start space-x-3">
                <Thermometer className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <h4 className="font-semibold mb-2">
                    {language === 'kn' ? 'ರಿಯಲ್-ಟೈಮ್ ಮೇಲ್ವಿಚಾರಣೆ' : 'Real-Time Monitoring'}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {language === 'kn'
                      ? 'IoT ಸಂವೇದಕಗಳನ್ನು ಸ್ಥಾಪಿಸಿ ನಿರಂತರ ಮಣ್ಣಿನ ತೇವಾಂಶ ಮೇಲ್ವಿಚಾರಣೆ ಮತ್ತು ಸ್ವಯಂಚಾಲಿತ ಎಚ್ಚರಿಕೆಗಳಿಗಾಗಿ.'
                      : 'Install IoT sensors for continuous soil moisture monitoring and automated alerts.'
                    }
                  </p>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="tips" className="space-y-4">
            {irrigationTips.map((tip, idx) => (
              <Card key={idx} className="p-6">
                <h3 className="font-semibold text-lg mb-2">
                  {language === 'kn' ? tip.title_kn : tip.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {language === 'kn' ? tip.tip_kn : tip.tip}
                </p>
              </Card>
            ))}

            {/* Water Conservation */}
            <Card className="p-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
              <div className="flex items-start space-x-4">
                <Droplets className="h-8 w-8 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold mb-2">
                    {language === 'kn' ? 'ನೀರು ಸಂರಕ್ಷಣೆ' : 'Water Conservation'}
                  </h3>
                  <p className="opacity-90 mb-3">
                    {language === 'kn'
                      ? 'ಸರಿಯಾದ ನೀರಾವರಿ ತಂತ್ರಗಳನ್ನು ಬಳಸುವುದರಿಂದ 40-60% ನೀರು ಉಳಿಸಬಹುದು ಮತ್ತು ಇನ್ನೂ ಉತ್ತಮ ಬೆಳೆ ಇಳುವರಿ ಸಾಧಿಸಬಹುದು.'
                      : 'Using proper irrigation techniques can save 40-60% water while still achieving better crop yields.'
                    }
                  </p>
                  <ul className="space-y-1 text-sm opacity-90">
                    <li className="flex items-start">
                      <span className="inline-block w-2 h-2 bg-white rounded-full mr-2 mt-1.5" />
                      {language === 'kn' ? 'ಡ್ರಿಪ್ ನೀರಾವರಿಗೆ ಬದಲಾಯಿಸಿ' : 'Switch to drip irrigation'}
                    </li>
                    <li className="flex items-start">
                      <span className="inline-block w-2 h-2 bg-white rounded-full mr-2 mt-1.5" />
                      {language === 'kn' ? 'ಮಣ್ಣಿನ ತೇವಾಂಶ ಸಂವೇದಕಗಳನ್ನು ಬಳಸಿ' : 'Use soil moisture sensors'}
                    </li>
                    <li className="flex items-start">
                      <span className="inline-block w-2 h-2 bg-white rounded-full mr-2 mt-1.5" />
                      {language === 'kn' ? 'ಮಳೆ ನೀರು ಸಂಗ್ರಹಣೆ ಅಳವಡಿಸಿ' : 'Implement rainwater harvesting'}
                    </li>
                  </ul>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}