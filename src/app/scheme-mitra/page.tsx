"use client";

import { useState, useRef, useEffect } from 'react';
import { Navigation } from '@/components/Navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send, Bot, User } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface Scheme {
  nameEn: string;
  nameKn: string;
  descriptionEn: string;
  descriptionKn: string;
  eligibilityEn: string[];
  eligibilityKn: string[];
  benefitsEn: string[];
  benefitsKn: string[];
  keywords: string[];
}

export default function SchemeMitraPage() {
  const { t, language } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: language === 'kn' 
        ? 'ನಮಸ್ಕಾರ! ನಾನು ಯೋಜನೆ ಮಿತ್ರ. ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು, ಸಬ್ಸಿಡಿಗಳು ಮತ್ತು ರೈತರ ಹಕ್ಕುಗಳ ಬಗ್ಗೆ ನಾನು ನಿಮಗೆ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ. ನೀವು ಏನು ತಿಳಿಯಲು ಬಯಸುತ್ತೀರಿ?'
        : 'Hello! I am Scheme Mitra. I can help you with government schemes, subsidies, and farmer rights. What would you like to know?',
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const schemes: Scheme[] = [
    {
      nameEn: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
      nameKn: 'ಪಿಎಂ-ಕಿಸಾನ್ (ಪ್ರಧಾನ ಮಂತ್ರಿ ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ)',
      descriptionEn: 'Income support of ₹6000 per year in three installments to all farmer families.',
      descriptionKn: 'ಎಲ್ಲಾ ರೈತ ಕುಟುಂಬಗಳಿಗೆ ಮೂರು ಕಂತುಗಳಲ್ಲಿ ವರ್ಷಕ್ಕೆ ₹6000 ಆದಾಯ ಬೆಂಬಲ.',
      eligibilityEn: [
        'All landholding farmer families',
        'No land size limit',
        'Aadhar card mandatory'
      ],
      eligibilityKn: [
        'ಎಲ್ಲಾ ಭೂ ಹೊಂದಿರುವ ರೈತ ಕುಟುಂಬಗಳು',
        'ಯಾವುದೇ ಭೂಮಿ ಗಾತ್ರದ ಮಿತಿ ಇಲ್ಲ',
        'ಆಧಾರ್ ಕಾರ್ಡ್ ಕಡ್ಡಾಯ'
      ],
      benefitsEn: [
        '₹2000 every 4 months',
        'Direct bank transfer',
        'No intermediaries'
      ],
      benefitsKn: [
        'ಪ್ರತಿ 4 ತಿಂಗಳಿಗೊಮ್ಮೆ ₹2000',
        'ನೇರ ಬ್ಯಾಂಕ್ ವರ್ಗಾವಣೆ',
        'ಯಾವುದೇ ಮಧ್ಯವರ್ತಿಗಳಿಲ್ಲ'
      ],
      keywords: ['kisan', 'income', 'money', 'support', 'pm', '6000', 'ಕಿಸಾನ್', 'ಹಣ', 'ಬೆಂಬಲ']
    },
    {
      nameEn: 'PMFBY (Pradhan Mantri Fasal Bima Yojana)',
      nameKn: 'ಪಿಎಂಎಫ್ಬಿವೈ (ಪ್ರಧಾನ ಮಂತ್ರಿ ಫಸಲ್ ಬೀಮಾ ಯೋಜನೆ)',
      descriptionEn: 'Crop insurance scheme providing financial support to farmers in case of crop failure.',
      descriptionKn: 'ಬೆಳೆ ವಿಫಲತೆಯ ಸಂದರ್ಭದಲ್ಲಿ ರೈತರಿಗೆ ಆರ್ಥಿಕ ಬೆಂಬಲವನ್ನು ಒದಗಿಸುವ ಬೆಳೆ ವಿಮಾ ಯೋಜನೆ.',
      eligibilityEn: [
        'All farmers growing notified crops',
        'Landowner or tenant farmers',
        'Must be enrolled before sowing'
      ],
      eligibilityKn: [
        'ಅಧಿಸೂಚಿತ ಬೆಳೆಗಳನ್ನು ಬೆಳೆಯುವ ಎಲ್ಲಾ ರೈತರು',
        'ಭೂಮಿಯ ಮಾಲೀಕ ಅಥವಾ ಬಾಡಿಗೆದಾರ ರೈತರು',
        'ಬಿತ್ತನೆಯ ಮೊದಲು ದಾಖಲಾತಿ ಕಡ್ಡಾಯ'
      ],
      benefitsEn: [
        'Low premium (2% for kharif, 1.5% for rabi)',
        'Coverage for natural calamities',
        'Quick claim settlement'
      ],
      benefitsKn: [
        'ಕಡಿಮೆ ಪ್ರೀಮಿಯಂ (ಖರೀಫ್‌ಗೆ 2%, ರಬಿಗೆ 1.5%)',
        'ನೈಸರ್ಗಿಕ ವಿಕೋಪಗಳಿಗೆ ರಕ್ಷಣೆ',
        'ತ್ವರಿತ ಕ್ಲೈಮ್ ನಿರ್ವಹಣೆ'
      ],
      keywords: ['insurance', 'crop', 'bima', 'protection', 'loss', 'ವಿಮಾ', 'ಬೆಳೆ', 'ರಕ್ಷಣೆ']
    },
    {
      nameEn: 'Raitha Siri Scheme (Karnataka)',
      nameKn: 'ರೈತ ಶ್ರೀ ಯೋಜನೆ (ಕರ್ನಾಟಕ)',
      descriptionEn: 'Karnataka state scheme providing financial assistance and subsidies for agricultural inputs.',
      descriptionKn: 'ಕೃಷಿ ಒಳಹರಿವುಗಳಿಗೆ ಆರ್ಥಿಕ ಸಹಾಯ ಮತ್ತು ಸಬ್ಸಿಡಿಗಳನ್ನು ಒದಗಿಸುವ ಕರ್ನಾಟಕ ರಾಜ್ಯ ಯೋಜನೆ.',
      eligibilityEn: [
        'Farmers in Karnataka',
        'Landholding up to 5 acres',
        'Must have land records'
      ],
      eligibilityKn: [
        'ಕರ್ನಾಟಕದ ರೈತರು',
        '5 ಎಕರೆಯವರೆಗೆ ಭೂಮಿ ಹೊಂದಿರುವವರು',
        'ಭೂಮಿ ದಾಖಲೆಗಳು ಕಡ್ಡಾಯ'
      ],
      benefitsEn: [
        'Subsidy on seeds and fertilizers',
        'Free soil testing',
        'Training programs'
      ],
      benefitsKn: [
        'ಬೀಜ ಮತ್ತು ಗೊಬ್ಬರಗಳಿಗೆ ಸಬ್ಸಿಡಿ',
        'ಉಚಿತ ಮಣ್ಣಿನ ಪರೀಕ್ಷೆ',
        'ತರಬೇತಿ ಕಾರ್ಯಕ್ರಮಗಳು'
      ],
      keywords: ['raitha', 'siri', 'karnataka', 'state', 'subsidy', 'ರೈತ', 'ಶ್ರೀ', 'ರಾಜ್ಯ']
    },
    {
      nameEn: 'Livestock Support Scheme',
      nameKn: 'ಪಶುಸಂಗೋಪನೆ ಬೆಂಬಲ ಯೋಜನೆ',
      descriptionEn: 'Financial assistance for purchasing dairy animals and poultry.',
      descriptionKn: 'ಹಾಲುಕರುಗಳು ಮತ್ತು ಕೋಳಿ ಸಾಕಣೆಗೆ ಆರ್ಥಿಕ ಸಹಾಯ.',
      eligibilityEn: [
        'Small and marginal farmers',
        'Must have shed facilities',
        'Veterinary certificate required'
      ],
      eligibilityKn: [
        'ಸಣ್ಣ ಮತ್ತು ಕನಿಷ್ಠ ರೈತರು',
        'ಕೊಟ್ಟಿಗೆ ಸೌಲಭ್ಯಗಳು ಕಡ್ಡಾಯ',
        'ಪಶುವೈದ್ಯಕೀಯ ಪ್ರಮಾಣಪತ್ರ ಅಗತ್ಯ'
      ],
      benefitsEn: [
        'Subsidy up to 50% on animal cost',
        'Free vaccination programs',
        'Cattle insurance support'
      ],
      benefitsKn: [
        'ಪ್ರಾಣಿ ವೆಚ್ಚದ 50% ವರೆಗೆ ಸಬ್ಸಿಡಿ',
        'ಉಚಿತ ಲಸಿಕೆ ಕಾರ್ಯಕ್ರಮಗಳು',
        'ಪಶು ವಿಮೆ ಬೆಂಬಲ'
      ],
      keywords: ['livestock', 'cow', 'cattle', 'dairy', 'animal', 'ಪಶು', 'ಹಸು', 'ಹಾಲು']
    }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const findRelevantScheme = (query: string): Scheme | null => {
    const lowerQuery = query.toLowerCase();
    return schemes.find(scheme => 
      scheme.keywords.some(keyword => lowerQuery.includes(keyword.toLowerCase()))
    ) || null;
  };

  const generateBotResponse = (userMessage: string): string => {
    const scheme = findRelevantScheme(userMessage);
    
    if (scheme) {
      const schemeName = language === 'kn' ? scheme.nameKn : scheme.nameEn;
      const description = language === 'kn' ? scheme.descriptionKn : scheme.descriptionEn;
      const eligibility = language === 'kn' ? scheme.eligibilityKn : scheme.eligibilityEn;
      const benefits = language === 'kn' ? scheme.benefitsKn : scheme.benefitsEn;
      
      return language === 'kn'
        ? `ನಾನು ${schemeName} ಬಗ್ಗೆ ಮಾಹಿತಿಯನ್ನು ಕಂಡುಕೊಂಡಿದ್ದೇನೆ:\n\n📋 ವಿವರಣೆ:\n${description}\n\n✅ ಅರ್ಹತೆ:\n${eligibility.map((e, i) => `${i + 1}. ${e}`).join('\n')}\n\n💰 ಲಾಭಗಳು:\n${benefits.map((b, i) => `${i + 1}. ${b}`).join('\n')}\n\nಹೆಚ್ಚಿನ ಮಾಹಿತಿಗಾಗಿ ನೀವು ನಿಮ್ಮ ಸ್ಥಳೀಯ ಕೃಷಿ ಇಲಾಖೆಯನ್ನು ಸಂಪರ್ಕಿಸಬಹುದು.`
        : `I found information about ${schemeName}:\n\n📋 Description:\n${description}\n\n✅ Eligibility:\n${eligibility.map((e, i) => `${i + 1}. ${e}`).join('\n')}\n\n💰 Benefits:\n${benefits.map((b, i) => `${i + 1}. ${b}`).join('\n')}\n\nFor more information, you can contact your local agriculture department.`;
    }
    
    // Default response
    return language === 'kn'
      ? 'ನನಗೆ ಇದರ ಬಗ್ಗೆ ನಿರ್ದಿಷ್ಟ ಮಾಹಿತಿ ಇಲ್ಲ. ದಯವಿಟ್ಟು "ಕಿಸಾನ್", "ವಿಮಾ", "ರೈತ ಶ್ರೀ" ಅಥವಾ "ಪಶು" ಯೋಜನೆಗಳ ಬಗ್ಗೆ ಕೇಳಿ. ನಿಮ್ಮ ಸ್ಥಳೀಯ ಕೃಷಿ ಅಧಿಕಾರಿಯನ್ನು ಸಹ ಸಂಪರ್ಕಿಸಬಹುದು.'
      : 'I don\'t have specific information about that. Please ask about schemes like "PM-KISAN", "Crop Insurance", "Raitha Siri", or "Livestock Support". You can also contact your local agriculture officer.';
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // Simulate bot thinking
    setTimeout(() => {
      const botResponse: Message = {
        id: messages.length + 2,
        text: generateBotResponse(inputValue),
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">{t('scheme.title')}</h1>
          <p className="text-muted-foreground">{t('scheme.subtitle')}</p>
        </div>

        <Card className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`flex items-start space-x-2 max-w-[80%] ${
                    message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                  }`}
                >
                  <div
                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                      message.sender === 'user' ? 'bg-primary' : 'bg-green-600'
                    }`}
                  >
                    {message.sender === 'user' ? (
                      <User className="h-5 w-5 text-white" />
                    ) : (
                      <Bot className="h-5 w-5 text-white" />
                    )}
                  </div>
                  <div
                    className={`rounded-lg p-3 ${
                      message.sender === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    }`}
                  >
                    <p className="whitespace-pre-wrap text-sm">{message.text}</p>
                    <p className="text-xs opacity-70 mt-1">
                      {message.timestamp.toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="border-t border-border p-4">
            <div className="flex space-x-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={t('scheme.askQuestion')}
                className="flex-1"
              />
              <Button onClick={handleSendMessage} size="icon">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}