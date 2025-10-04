"use client";

import { Navigation } from '@/components/Navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sprout, Upload, MapPin, TrendingUp } from 'lucide-react';

export default function SoilHealthPage() {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">
            {language === 'kn' ? 'ಮಣ್ಣಿನ ಆರೋಗ್ಯ ನಿರ್ವಹಣೆ' : 'Soil Health Management'}
          </h1>
          <p className="text-muted-foreground">
            {language === 'kn' 
              ? 'ನಿಮ್ಮ ಮಣ್ಣಿನ ಆರೋಗ್ಯ ವರದಿಗಳನ್ನು ನಿರ್ವಹಿಸಿ ಮತ್ತು ವಿಶ್ಲೇಷಿಸಿ'
              : 'Manage and analyze your soil health reports'
            }
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <Card className="p-6">
            <Upload className="h-12 w-12 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">
              {language === 'kn' ? 'ಮಣ್ಣಿನ ವರದಿ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ' : 'Upload Soil Report'}
            </h3>
            <p className="text-muted-foreground mb-4">
              {language === 'kn'
                ? 'ನಿಮ್ಮ ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಕಾರ್ಡ್ ಅನ್ನು ಡಿಜಿಟಲೀಕರಿಸಿ'
                : 'Digitize your Soil Health Card'
              }
            </p>
            <Button className="w-full">
              {language === 'kn' ? 'ವರದಿ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ' : 'Upload Report'}
            </Button>
          </Card>

          <Card className="p-6">
            <MapPin className="h-12 w-12 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">
              {language === 'kn' ? 'ಪರೀಕ್ಷಾ ಕೇಂದ್ರಗಳು' : 'Testing Centers'}
            </h3>
            <p className="text-muted-foreground mb-4">
              {language === 'kn'
                ? 'ಹತ್ತಿರದ ಮಣ್ಣು ಪರೀಕ್ಷಾ ಪ್ರಯೋಗಾಲಯಗಳನ್ನು ಹುಡುಕಿ'
                : 'Find nearby soil testing labs'
              }
            </p>
            <Button variant="outline" className="w-full">
              {language === 'kn' ? 'ಪ್ರಯೋಗಾಲಯಗಳನ್ನು ಹುಡುಕಿ' : 'Find Labs'}
            </Button>
          </Card>
        </div>

        <Card className="p-6">
          <div className="flex items-start space-x-4">
            <TrendingUp className="h-10 w-10 text-green-600 flex-shrink-0" />
            <div>
              <h3 className="text-xl font-semibold mb-2">
                {language === 'kn' ? 'ಪೋಷಕಾಂಶ ನಿರ್ವಹಣೆ ಯೋಜನೆ' : 'Nutrient Management Plan'}
              </h3>
              <p className="text-muted-foreground mb-4">
                {language === 'kn'
                  ? 'ನಿಮ್ಮ ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಡೇಟಾದ ಆಧಾರದ ಮೇಲೆ AI-ನಿರ್ಮಿತ ಗೊಬ್ಬರ ಶಿಫಾರಸುಗಳನ್ನು ಪಡೆಯಿರಿ'
                  : 'Get AI-generated fertilizer recommendations based on your soil health data'
                }
              </p>
              <div className="bg-muted p-4 rounded-lg">
                <p className="text-sm">
                  {language === 'kn'
                    ? 'ವೈಯಕ್ತಿಕ ಶಿಫಾರಸುಗಳನ್ನು ಪಡೆಯಲು ದಯವಿಟ್ಟು ನಿಮ್ಮ ಮಣ್ಣಿನ ವರದಿಯನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.'
                    : 'Please upload your soil report to get personalized recommendations.'
                  }
                </p>
              </div>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}