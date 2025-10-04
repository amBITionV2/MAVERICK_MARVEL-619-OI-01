"use client";

import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, Camera, Loader2, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

interface DiagnosisResult {
  disease: string;
  diseaseKn: string;
  confidence: number;
  symptoms: string[];
  symptomsKn: string[];
  treatment: string[];
  treatmentKn: string[];
  prevention: string[];
  preventionKn: string[];
}

export default function CropDoctorPage() {
  const { t, language } = useLanguage();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<DiagnosisResult | null>(null);

  // Mock diagnosis data
  const mockDiagnoses: DiagnosisResult[] = [
    {
      disease: 'Tomato Late Blight',
      diseaseKn: 'ಟೊಮೇಟೊ ಲೇಟ್ ಬ್ಲೈಟ್',
      confidence: 92,
      symptoms: [
        'Dark brown spots on leaves',
        'White mold on leaf undersides',
        'Fruit rot with dark patches',
        'Rapid spread during humid weather'
      ],
      symptomsKn: [
        'ಎಲೆಗಳ ಮೇಲೆ ಗಾಢ ಕಂದು ಬಣ್ಣದ ಕಲೆಗಳು',
        'ಎಲೆಯ ಕೆಳಭಾಗದಲ್ಲಿ ಬಿಳಿ ಶಿಲೀಂಧ್ರ',
        'ಗಾಢ ತೇಪೆಗಳೊಂದಿಗೆ ಹಣ್ಣಿನ ಕೊಳೆತ',
        'ಆರ್ದ್ರ ವಾತಾವರಣದಲ್ಲಿ ತ್ವರಿತ ಹರಡುವಿಕೆ'
      ],
      treatment: [
        'Remove and destroy infected plants immediately',
        'Apply copper-based fungicide (Bordeaux mixture)',
        'Use bio-fungicides like Trichoderma',
        'Improve air circulation between plants',
        'Apply neem oil spray as organic solution'
      ],
      treatmentKn: [
        'ಸೋಂಕಿತ ಸಸ್ಯಗಳನ್ನು ತಕ್ಷಣ ತೆಗೆದು ನಾಶಪಡಿಸಿ',
        'ತಾಮ್ರ-ಆಧಾರಿತ ಶಿಲೀಂಧ್ರನಾಶಕವನ್ನು ಅನ್ವಯಿಸಿ (ಬೋರ್ಡೋ ಮಿಶ್ರಣ)',
        'ಟ್ರೈಕೋಡರ್ಮಾ ನಂತಹ ಜೈವಿಕ ಶಿಲೀಂಧ್ರನಾಶಕಗಳನ್ನು ಬಳಸಿ',
        'ಸಸ್ಯಗಳ ನಡುವೆ ಗಾಳಿ ಪರಿಚಲನೆಯನ್ನು ಸುಧಾರಿಸಿ',
        'ಸಾವಯವ ಪರಿಹಾರವಾಗಿ ಬೇವಿನ ಎಣ್ಣೆ ಸಿಂಪಡಣೆ ಮಾಡಿ'
      ],
      prevention: [
        'Use disease-resistant varieties',
        'Maintain proper plant spacing',
        'Avoid overhead watering',
        'Practice crop rotation',
        'Keep field clean and weed-free'
      ],
      preventionKn: [
        'ರೋಗ-ನಿರೋಧಕ ಪ್ರಭೇದಗಳನ್ನು ಬಳಸಿ',
        'ಸರಿಯಾದ ಸಸ್ಯ ಅಂತರವನ್ನು ನಿರ್ವಹಿಸಿ',
        'ಮೇಲಿನಿಂದ ನೀರು ಹಾಕುವುದನ್ನು ತಪ್ಪಿಸಿ',
        'ಬೆಳೆ ಸರದಿ ಬದಲಾವಣೆಯನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ',
        'ಹೊಲವನ್ನು ಸ್ವಚ್ಛವಾಗಿ ಮತ್ತು ಕಳೆ-ಮುಕ್ತವಾಗಿ ಇರಿಸಿ'
      ]
    },
    {
      disease: 'Groundnut Leaf Spot',
      diseaseKn: 'ಕಡಲೆಕಾಯಿ ಎಲೆ ಕಲೆ',
      confidence: 88,
      symptoms: [
        'Circular brown spots on leaves',
        'Yellow halo around spots',
        'Premature leaf drop',
        'Reduced pod yield'
      ],
      symptomsKn: [
        'ಎಲೆಗಳ ಮೇಲೆ ವೃತ್ತಾಕಾರದ ಕಂದು ಕಲೆಗಳು',
        'ಕಲೆಗಳ ಸುತ್ತ ಹಳದಿ ವಲಯ',
        'ಅಕಾಲಿಕ ಎಲೆ ಉದುರುವಿಕೆ',
        'ಕಡಿಮೆಯಾದ ಬೆಳೆ ಇಳುವರಿ'
      ],
      treatment: [
        'Spray Mancozeb or Chlorothalonil fungicide',
        'Use bio-control agents like Pseudomonas',
        'Remove infected plant debris',
        'Ensure good drainage in field'
      ],
      treatmentKn: [
        'ಮ್ಯಾನ್ಕೋಜೆಬ್ ಅಥವಾ ಕ್ಲೋರೊಥಲೋನಿಲ್ ಶಿಲೀಂಧ್ರನಾಶಕವನ್ನು ಸಿಂಪಡಿಸಿ',
        'ಸ್ಯೂಡೋಮೊನಾಸ್ ನಂತಹ ಜೈವಿಕ ನಿಯಂತ್ರಣ ಏಜೆಂಟ್‌ಗಳನ್ನು ಬಳಸಿ',
        'ಸೋಂಕಿತ ಸಸ್ಯ ಅವಶೇಷಗಳನ್ನು ತೆಗೆದುಹಾಕಿ',
        'ಹೊಲದಲ್ಲಿ ಉತ್ತಮ ಒಳಚರಂಡಿ ಖಾತ್ರಿಪಡಿಸಿ'
      ],
      prevention: [
        'Plant certified disease-free seeds',
        'Follow 3-year crop rotation',
        'Avoid water stress',
        'Apply balanced fertilizers'
      ],
      preventionKn: [
        'ಪ್ರಮಾಣೀಕೃತ ರೋಗ-ಮುಕ್ತ ಬೀಜಗಳನ್ನು ಬೀಜಿ',
        '3-ವರ್ಷದ ಬೆಳೆ ಸರದಿ ಬದಲಾವಣೆಯನ್ನು ಅನುಸರಿಸಿ',
        'ನೀರಿನ ಒತ್ತಡವನ್ನು ತಪ್ಪಿಸಿ',
        'ಸಮತೋಲಿತ ಗೊಬ್ಬರಗಳನ್ನು ಅನ್ವಯಿಸಿ'
      ]
    }
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        simulateDiagnosis();
      };
      reader.readAsDataURL(file);
    }
  };

  const simulateDiagnosis = () => {
    setAnalyzing(true);
    setResult(null);
    
    // Simulate AI processing
    setTimeout(() => {
      const randomDiagnosis = mockDiagnoses[Math.floor(Math.random() * mockDiagnoses.length)];
      setResult(randomDiagnosis);
      setAnalyzing(false);
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">{t('cropDoctor.title')}</h1>
          <p className="text-muted-foreground">{t('cropDoctor.subtitle')}</p>
        </div>

        <Card className="p-6 mb-6">
          <div className="flex flex-col items-center">
            {!selectedImage ? (
              <div className="w-full">
                <div className="border-2 border-dashed border-border rounded-lg p-12 text-center">
                  <Camera className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-semibold mb-2">
                    {t('cropDoctor.upload')}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {language === 'kn' 
                      ? 'ರೋಗಗ್ರಸ್ತ ಎಲೆ ಅಥವಾ ಸಸ್ಯದ ಫೋಟೋ ತೆಗೆಯಿರಿ'
                      : 'Take a photo of the affected leaf or plant'
                    }
                  </p>
                  <label htmlFor="image-upload">
                    <Button asChild>
                      <span>
                        <Upload className="h-4 w-4 mr-2" />
                        {language === 'kn' ? 'ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ' : 'Select Image'}
                      </span>
                    </Button>
                  </label>
                  <input
                    id="image-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                </div>
              </div>
            ) : (
              <div className="w-full">
                <div className="relative w-full h-64 mb-4 rounded-lg overflow-hidden">
                  <Image
                    src={selectedImage}
                    alt="Uploaded crop"
                    fill
                    className="object-cover"
                  />
                </div>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSelectedImage(null);
                    setResult(null);
                  }}
                  className="w-full"
                >
                  {language === 'kn' ? 'ಹೊಸ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ' : 'Upload New Image'}
                </Button>
              </div>
            )}
          </div>
        </Card>

        {analyzing && (
          <Card className="p-6 mb-6">
            <div className="flex flex-col items-center">
              <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
              <p className="text-lg font-semibold">{t('cropDoctor.analyzing')}</p>
              <p className="text-sm text-muted-foreground">
                {language === 'kn' 
                  ? 'ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ ನಿಮ್ಮ ಬೆಳೆಯನ್ನು ಪರೀಕ್ಷಿಸುತ್ತಿದೆ...'
                  : 'AI is examining your crop...'
                }
              </p>
            </div>
          </Card>
        )}

        {result && !analyzing && (
          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold mb-1">
                    {t('cropDoctor.diagnosis')}
                  </h3>
                  <p className="text-2xl font-semibold text-primary">
                    {language === 'kn' ? result.diseaseKn : result.disease}
                  </p>
                </div>
                <div className="text-right">
                  <CheckCircle2 className="h-8 w-8 text-green-600 mb-1" />
                  <p className="text-sm text-muted-foreground">
                    {t('cropDoctor.confidence')}
                  </p>
                  <p className="text-lg font-bold">{result.confidence}%</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h4 className="text-lg font-semibold mb-3">
                {language === 'kn' ? 'ರೋಗಲಕ್ಷಣಗಳು' : 'Symptoms'}
              </h4>
              <ul className="space-y-2">
                {(language === 'kn' ? result.symptomsKn : result.symptoms).map((symptom, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="inline-block w-2 h-2 bg-primary rounded-full mr-3 mt-2 flex-shrink-0" />
                    <span>{symptom}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-6">
              <h4 className="text-lg font-semibold mb-3">
                {t('cropDoctor.treatment')}
              </h4>
              <div className="space-y-3">
                {(language === 'kn' ? result.treatmentKn : result.treatment).map((step, idx) => (
                  <div key={idx} className="flex items-start p-3 bg-muted rounded-lg">
                    <span className="inline-flex items-center justify-center w-6 h-6 bg-primary text-primary-foreground rounded-full mr-3 flex-shrink-0 text-sm font-bold">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h4 className="text-lg font-semibold mb-3">
                {language === 'kn' ? 'ತಡೆಗಟ್ಟುವಿಕೆ' : 'Prevention'}
              </h4>
              <ul className="space-y-2">
                {(language === 'kn' ? result.preventionKn : result.prevention).map((tip, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="inline-block w-2 h-2 bg-green-600 rounded-full mr-3 mt-2 flex-shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}