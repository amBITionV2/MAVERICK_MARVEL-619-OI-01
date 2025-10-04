"use client";

import { Card } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import { Cloud, Droplets, Wind, Thermometer } from 'lucide-react';

interface WeatherData {
  temperature: number;
  humidity: number;
  rainfall: number;
  windSpeed: number;
  condition: string;
  location: string;
}

export function WeatherWidget() {
  const { t } = useLanguage();

  // Mock weather data - in production, this would come from an API
  const weatherData: WeatherData = {
    temperature: 28,
    humidity: 65,
    rainfall: 5,
    windSpeed: 12,
    condition: 'Partly Cloudy',
    location: 'Mandya, Karnataka'
  };

  const weatherMetrics = [
    {
      icon: Thermometer,
      label: t('weather.temperature'),
      value: `${weatherData.temperature}°C`,
      color: 'text-orange-600'
    },
    {
      icon: Droplets,
      label: t('weather.humidity'),
      value: `${weatherData.humidity}%`,
      color: 'text-blue-600'
    },
    {
      icon: Cloud,
      label: t('weather.rainfall'),
      value: `${weatherData.rainfall}mm`,
      color: 'text-cyan-600'
    },
    {
      icon: Wind,
      label: t('weather.wind'),
      value: `${weatherData.windSpeed}km/h`,
      color: 'text-gray-600'
    }
  ];

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-lg">{t('weather.today')}</h3>
          <p className="text-sm text-muted-foreground">{weatherData.location}</p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold">{weatherData.temperature}°C</div>
          <p className="text-sm text-muted-foreground">{weatherData.condition}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {weatherMetrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div key={index} className="flex flex-col items-center p-3 bg-muted rounded-lg">
              <Icon className={`h-5 w-5 mb-1 ${metric.color}`} />
              <span className="text-xs text-muted-foreground mb-1">{metric.label}</span>
              <span className="text-sm font-semibold">{metric.value}</span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}