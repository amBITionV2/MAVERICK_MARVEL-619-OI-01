"use client";

import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Cloud, CloudRain, Sun, Wind, Droplets, AlertTriangle, 
  Calendar, ThermometerSun, Sprout, Tractor, Loader2
} from 'lucide-react';

interface WeatherDay {
  date: string;
  day: string;
  temp_high: number;
  temp_low: number;
  condition: string;
  rainfall_prob: number;
  humidity: number;
  wind_speed: number;
  icon: string;
}

interface CropAdvisory {
  crop: string;
  crop_kn: string;
  stage: string;
  stage_kn: string;
  advisory: string;
  advisory_kn: string;
  priority: 'high' | 'medium' | 'low';
}

export default function WeatherPage() {
  const { language } = useLanguage();
  const [selectedDay, setSelectedDay] = useState(0);

  // Mock 7-day forecast data
  const forecast: WeatherDay[] = [
    {
      date: '2025-01-15',
      day: 'Today',
      temp_high: 28,
      temp_low: 18,
      condition: 'Partly Cloudy',
      rainfall_prob: 20,
      humidity: 65,
      wind_speed: 12,
      icon: 'cloud-sun'
    },
    {
      date: '2025-01-16',
      day: 'Tomorrow',
      temp_high: 30,
      temp_low: 19,
      condition: 'Sunny',
      rainfall_prob: 10,
      humidity: 60,
      wind_speed: 10,
      icon: 'sun'
    },
    {
      date: '2025-01-17',
      day: 'Friday',
      temp_high: 27,
      temp_low: 20,
      condition: 'Light Rain',
      rainfall_prob: 70,
      humidity: 80,
      wind_speed: 15,
      icon: 'cloud-rain'
    },
    {
      date: '2025-01-18',
      day: 'Saturday',
      temp_high: 26,
      temp_low: 19,
      condition: 'Heavy Rain',
      rainfall_prob: 90,
      humidity: 85,
      wind_speed: 18,
      icon: 'cloud-rain'
    },
    {
      date: '2025-01-19',
      day: 'Sunday',
      temp_high: 25,
      temp_low: 18,
      condition: 'Cloudy',
      rainfall_prob: 40,
      humidity: 75,
      wind_speed: 14,
      icon: 'cloud'
    },
    {
      date: '2025-01-20',
      day: 'Monday',
      temp_high: 29,
      temp_low: 20,
      condition: 'Partly Cloudy',
      rainfall_prob: 30,
      humidity: 70,
      wind_speed: 11,
      icon: 'cloud-sun'
    },
    {
      date: '2025-01-21',
      day: 'Tuesday',
      temp_high: 31,
      temp_low: 21,
      condition: 'Sunny',
      rainfall_prob: 5,
      humidity: 55,
      wind_speed: 9,
      icon: 'sun'
    }
  ];

  const cropAdvisories: CropAdvisory[] = [
    {
      crop: 'Rice',
      crop_kn: 'ಭತ್ತ',
      stage: 'Tillering Stage',
      stage_kn: 'ಸಸಿ ಹಂತ',
      advisory: 'With expected rainfall this week, delay nitrogen application until after rain. Ensure proper drainage to prevent waterlogging. Monitor for blast disease.',
      advisory_kn: 'ಈ ವಾರ ನಿರೀಕ್ಷಿತ ಮಳೆಯೊಂದಿಗೆ, ಮಳೆಯ ನಂತರ ಸಾರಜನಕ ಅನ್ವಯವನ್ನು ವಿಳಂಬಗೊಳಿಸಿ. ಜಲಾವೃತವಾಗುವುದನ್ನು ತಡೆಗಟ್ಟಲು ಸರಿಯಾದ ಒಳಚರಂಡಿ ಖಾತ್ರಿಪಡಿಸಿ. ಬ್ಬಾಸ್ಟ್ ರೋಗವನ್ನು ಮೇಲ್ವಿಚಾರಣೆ ಮಾಡಿ.',
      priority: 'high'
    },
    {
      crop: 'Tomato',
      crop_kn: 'ಟೊಮೇಟೊ',
      stage: 'Flowering',
      stage_kn: 'ಹೂಬಿಡುವಿಕೆ',
      advisory: 'Heavy rain forecasted may cause flower drop. Apply potash spray before rain. Stake plants properly to prevent lodging. Check for early blight symptoms.',
      advisory_kn: 'ಭಾರೀ ಮಳೆಯ ಮುನ್ಸೂಚನೆ ಹೂವು ಉದುರುವಿಕೆಗೆ ಕಾರಣವಾಗಬಹುದು. ಮಳೆಗೆ ಮೊದಲು ಪೊಟ್ಯಾಶ್ ಸಿಂಪಡಣೆ ಮಾಡಿ. ಸಸ್ಯಗಳನ್ನು ಸರಿಯಾಗಿ ಕಂಬಕ್ಕೆ ಕಟ್ಟಿ. ಆರಂಭಿಕ ಬ್ಲೈಟ್ ಲಕ್ಷಣಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
      priority: 'high'
    },
    {
      crop: 'Groundnut',
      crop_kn: 'ಕಡಲೆಕಾಯಿ',
      stage: 'Pod Development',
      stage_kn: 'ಬೀಜಕೋಶ ಬೆಳವಣಿಗೆ',
      advisory: 'Current weather favorable for pod filling. Maintain soil moisture. Apply gypsum if not done. Watch for leaf spot and rust.',
      advisory_kn: 'ಪ್ರಸ್ತುತ ಹವಾಮಾನ ಬೀಜಕೋಶ ತುಂಬುವಿಕೆಗೆ ಅನುಕೂಲಕರ. ಮಣ್ಣಿನ ತೇವಾಂಶವನ್ನು ನಿರ್ವಹಿಸಿ. ಮಾಡದಿದ್ದರೆ ಜಿಪ್ಸಮ್ ಅನ್ವಯಿಸಿ. ಎಲೆ ಕಲೆ ಮತ್ತು ತುಕ್ಕು ಗಮನಿಸಿ.',
      priority: 'medium'
    },
    {
      crop: 'Ragi',
      crop_kn: 'ರಾಗಿ',
      stage: 'Pre-Sowing',
      stage_kn: 'ಬಿತ್ತನೆ ಪೂರ್ವ',
      advisory: 'Good rainfall expected next week. Prepare land and plan sowing after 2-3 days of rain. Ensure good seedbed preparation.',
      advisory_kn: 'ಮುಂದಿನ ವಾರ ಉತ್ತಮ ಮಳೆ ನಿರೀಕ್ಷೆ. ಭೂಮಿಯನ್ನು ತಯಾರು ಮಾಡಿ ಮತ್ತು 2-3 ದಿನಗಳ ಮಳೆಯ ನಂತರ ಬಿತ್ತನೆ ಯೋಜಿಸಿ. ಉತ್ತಮ ಬೀಜದ ತಯಾರಿಕೆ ಖಾತ್ರಿಪಡಿಸಿ.',
      priority: 'medium'
    },
    {
      crop: 'Sugarcane',
      crop_kn: 'ಕಬ್ಬು',
      stage: 'Grand Growth',
      stage_kn: 'ಮಹಾ ಬೆಳವಣಿಗೆ',
      advisory: 'Adequate moisture from rain beneficial. Apply remaining nitrogen dose. Earthing up recommended after rain stops. Monitor for internode borer.',
      advisory_kn: 'ಮಳೆಯಿಂದ ಸಾಕಷ್ಟು ತೇವಾಂಶ ಲಾಭದಾಯಕ. ಉಳಿದ ಸಾರಜನಕ ಡೋಸ್ ಅನ್ವಯಿಸಿ. ಮಳೆ ನಿಂತ ನಂತರ ಮಣ್ಣು ಹಾಕುವುದು ಶಿಫಾರಸು. ಗಂಟು ಕೊರೆಯುವ ಹುಳು ಗಮನಿಸಿ.',
      priority: 'low'
    }
  ];

  const weatherAlerts = [
    {
      type: 'warning',
      title: language === 'kn' ? 'ಭಾರೀ ಮಳೆ ಎಚ್ಚರಿಕೆ' : 'Heavy Rainfall Alert',
      message: language === 'kn' 
        ? 'ಶನಿವಾರ ಭಾರೀ ಮಳೆ ನಿರೀಕ್ಷಿತ (60-80mm). ಕೊಯ್ಲು ಮಾಡಿದ ಬೆಳೆಗಳನ್ನು ರಕ್ಷಿಸಿ.'
        : 'Heavy rainfall expected on Saturday (60-80mm). Protect harvested crops.',
      time: '2 hours ago'
    },
    {
      type: 'info',
      title: language === 'kn' ? 'ಅನುಕೂಲಕರ ಸ್ಥಿತಿಗಳು' : 'Favorable Conditions',
      message: language === 'kn'
        ? 'ಮುಂದಿನ 3 ದಿನಗಳು ಸಿಂಪಡಣೆ ಕಾರ್ಯಗಳಿಗೆ ಆದರ್ಶವಾಗಿದೆ.'
        : 'Next 3 days ideal for spraying operations.',
      time: '5 hours ago'
    }
  ];

  const getWeatherIcon = (iconName: string) => {
    switch (iconName) {
      case 'sun':
        return <Sun className="h-8 w-8 text-yellow-500" />;
      case 'cloud':
        return <Cloud className="h-8 w-8 text-gray-500" />;
      case 'cloud-sun':
        return <Sun className="h-8 w-8 text-yellow-400" />;
      case 'cloud-rain':
        return <CloudRain className="h-8 w-8 text-blue-500" />;
      default:
        return <Cloud className="h-8 w-8" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">
            {language === 'kn' ? 'ಹವಾಮಾನ ಮತ್ತು ಬೆಳೆ ಸಲಹೆ' : 'Weather & Crop Advisory'}
          </h1>
          <p className="text-muted-foreground">
            {language === 'kn' 
              ? 'ಹೈಪರ್‌ಲೋಕಲ್ ಮುನ್ಸೂಚನೆ ಮತ್ತು ಕೃಷಿ ಸಲಹೆಗಳು'
              : 'Hyperlocal forecasts and farming advisories'
            }
          </p>
        </div>

        {/* Weather Alerts */}
        {weatherAlerts.length > 0 && (
          <div className="space-y-3 mb-6">
            {weatherAlerts.map((alert, idx) => (
              <Card key={idx} className={`p-4 border-l-4 ${
                alert.type === 'warning' ? 'border-l-orange-500 bg-orange-50 dark:bg-orange-950/20' : 
                'border-l-blue-500 bg-blue-50 dark:bg-blue-950/20'
              }`}>
                <div className="flex items-start space-x-3">
                  <AlertTriangle className={`h-5 w-5 mt-0.5 ${
                    alert.type === 'warning' ? 'text-orange-600' : 'text-blue-600'
                  }`} />
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">{alert.title}</h3>
                    <p className="text-sm text-muted-foreground">{alert.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        <Tabs defaultValue="forecast" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="forecast">
              {language === 'kn' ? '7 ದಿನಗಳ ಮುನ್ಸೂಚನೆ' : '7-Day Forecast'}
            </TabsTrigger>
            <TabsTrigger value="advisory">
              {language === 'kn' ? 'ಬೆಳೆ ಸಲಹೆಗಳು' : 'Crop Advisories'}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="forecast" className="space-y-6">
            {/* 7-Day Forecast Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {forecast.map((day, idx) => (
                <Card 
                  key={idx}
                  className={`p-4 cursor-pointer transition-all hover:shadow-md ${
                    selectedDay === idx ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => setSelectedDay(idx)}
                >
                  <div className="text-center">
                    <p className="text-sm font-semibold mb-2">
                      {language === 'kn' && day.day === 'Today' ? 'ಇಂದು' :
                       language === 'kn' && day.day === 'Tomorrow' ? 'ನಾಳೆ' :
                       day.day}
                    </p>
                    <div className="flex justify-center mb-2">
                      {getWeatherIcon(day.icon)}
                    </div>
                    <p className="text-lg font-bold">{day.temp_high}°</p>
                    <p className="text-xs text-muted-foreground">{day.temp_low}°</p>
                    <div className="flex items-center justify-center mt-2 text-xs text-blue-600">
                      <Droplets className="h-3 w-3 mr-1" />
                      {day.rainfall_prob}%
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Detailed View */}
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4">
                {forecast[selectedDay].day} - {language === 'kn' ? 'ವಿವರವಾದ ಮುನ್ಸೂಚನೆ' : 'Detailed Forecast'}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="flex items-center justify-center mb-4">
                    {getWeatherIcon(forecast[selectedDay].icon)}
                    <span className="text-4xl font-bold ml-4">{forecast[selectedDay].temp_high}°C</span>
                  </div>
                  <p className="text-center text-lg mb-4">{forecast[selectedDay].condition}</p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex items-center">
                      <ThermometerSun className="h-5 w-5 mr-3 text-orange-500" />
                      <span>{language === 'kn' ? 'ತಾಪಮಾನ ವ್ಯಾಪ್ತಿ' : 'Temperature Range'}</span>
                    </div>
                    <span className="font-semibold">
                      {forecast[selectedDay].temp_low}° - {forecast[selectedDay].temp_high}°C
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex items-center">
                      <CloudRain className="h-5 w-5 mr-3 text-blue-500" />
                      <span>{language === 'kn' ? 'ಮಳೆ ಸಂಭವನೀಯತೆ' : 'Rainfall Probability'}</span>
                    </div>
                    <span className="font-semibold">{forecast[selectedDay].rainfall_prob}%</span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex items-center">
                      <Droplets className="h-5 w-5 mr-3 text-cyan-500" />
                      <span>{language === 'kn' ? 'ಆರ್ದ್ರತೆ' : 'Humidity'}</span>
                    </div>
                    <span className="font-semibold">{forecast[selectedDay].humidity}%</span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex items-center">
                      <Wind className="h-5 w-5 mr-3 text-gray-500" />
                      <span>{language === 'kn' ? 'ಗಾಳಿಯ ವೇಗ' : 'Wind Speed'}</span>
                    </div>
                    <span className="font-semibold">{forecast[selectedDay].wind_speed} km/h</span>
                  </div>
                </div>
              </div>

              {/* Farming Recommendations */}
              <div className="mt-6 pt-6 border-t">
                <h4 className="font-semibold mb-3 flex items-center">
                  <Tractor className="h-5 w-5 mr-2 text-primary" />
                  {language === 'kn' ? 'ಈ ದಿನಕ್ಕೆ ಶಿಫಾರಸುಗಳು' : 'Recommendations for This Day'}
                </h4>
                <ul className="space-y-2">
                  {forecast[selectedDay].rainfall_prob > 60 ? (
                    <>
                      <li className="flex items-start">
                        <span className="inline-block w-2 h-2 bg-orange-500 rounded-full mr-3 mt-2" />
                        <span>
                          {language === 'kn' 
                            ? 'ಸಿಂಪಡಣೆ ಕಾರ್ಯಗಳನ್ನು ತಪ್ಪಿಸಿ - ಭಾರೀ ಮಳೆ ನಿರೀಕ್ಷಿತ'
                            : 'Avoid spraying operations - heavy rain expected'
                          }
                        </span>
                      </li>
                      <li className="flex items-start">
                        <span className="inline-block w-2 h-2 bg-orange-500 rounded-full mr-3 mt-2" />
                        <span>
                          {language === 'kn'
                            ? 'ಕೊಯ್ಲು ಮಾಡಿದ ಬೆಳೆಗಳನ್ನು ಒಳಾಂಗಣದಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿರಿಸಿ'
                            : 'Keep harvested crops under cover'
                          }
                        </span>
                      </li>
                    </>
                  ) : (
                    <>
                      <li className="flex items-start">
                        <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-3 mt-2" />
                        <span>
                          {language === 'kn'
                            ? 'ಸಿಂಪಡಣೆ ಮತ್ತು ಗೊಬ್ಬರ ಅನ್ವಯಕ್ಕೆ ಉತ್ತಮ ದಿನ'
                            : 'Good day for spraying and fertilizer application'
                          }
                        </span>
                      </li>
                      <li className="flex items-start">
                        <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-3 mt-2" />
                        <span>
                          {language === 'kn'
                            ? 'ಕೊಯ್ಲು ಮತ್ತು ಒಣಗಿಸುವ ಕಾರ್ಯಗಳು ಮುಂದುವರಿಸಬಹುದು'
                            : 'Harvesting and drying operations can proceed'
                          }
                        </span>
                      </li>
                    </>
                  )}
                </ul>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="advisory" className="space-y-4">
            {cropAdvisories.map((advisory, idx) => (
              <Card key={idx} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Sprout className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-xl font-semibold">
                          {language === 'kn' ? advisory.crop_kn : advisory.crop}
                        </h3>
                        <Badge variant={
                          advisory.priority === 'high' ? 'destructive' :
                          advisory.priority === 'medium' ? 'default' : 'secondary'
                        }>
                          {advisory.priority === 'high' ? (language === 'kn' ? 'ಹೆಚ್ಚು ಆದ್ಯತೆ' : 'High Priority') :
                           advisory.priority === 'medium' ? (language === 'kn' ? 'ಮಧ್ಯಮ ಆದ್ಯತೆ' : 'Medium Priority') :
                           (language === 'kn' ? 'ಕಡಿಮೆ ಆದ್ಯತೆ' : 'Low Priority')}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        {language === 'kn' ? `ಹಂತ: ${advisory.stage_kn}` : `Stage: ${advisory.stage}`}
                      </p>
                      <p className="text-sm leading-relaxed">
                        {language === 'kn' ? advisory.advisory_kn : advisory.advisory}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}

            <Card className="p-6 bg-muted">
              <div className="flex items-start space-x-3">
                <Calendar className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <h4 className="font-semibold mb-2">
                    {language === 'kn' ? 'ಕಸ್ಟಮ್ ಸಲಹೆಗಳು ಬೇಕೇ?' : 'Need Custom Advisories?'}
                  </h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    {language === 'kn'
                      ? 'ನಿಮ್ಮ ಬೆಳೆಗಳು ಮತ್ತು ಸ್ಥಳಕ್ಕೆ ವೈಯಕ್ತಿಕಗೊಳಿಸಿದ ಸಲಹೆಗಳನ್ನು ಪಡೆಯಲು ನಿಮ್ಮ ಕೃಷಿ ವಿವರಗಳನ್ನು ಸೇರಿಸಿ.'
                      : 'Add your farm details to get personalized advisories for your crops and location.'
                    }
                  </p>
                  <Button variant="outline" size="sm">
                    {language === 'kn' ? 'ಕೃಷಿ ಪ್ರೊಫೈಲ್ ಸೇರಿಸಿ' : 'Add Farm Profile'}
                  </Button>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}