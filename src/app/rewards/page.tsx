"use client";

import { Navigation } from '@/components/Navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Award, 
  Trophy, 
  Leaf, 
  Droplets, 
  Sprout,
  TrendingUp,
  Gift
} from 'lucide-react';

export default function RewardsPage() {
  const { language } = useLanguage();

  const userStats = {
    totalPoints: 2450,
    carbonSaved: 1.2,
    waterSaved: 15000,
    level: 'Gold',
    nextLevel: 'Platinum',
    pointsToNext: 550
  };

  const achievements = [
    {
      icon: Leaf,
      titleEn: 'Organic Champion',
      titleKn: 'ಸಾವಯವ ಚಾಂಪಿಯನ್',
      descEn: 'Used only organic pesticides for 3 months',
      descKn: '3 ತಿಂಗಳ ಕಾಲ ಸಾವಯವ ಕೀಟನಾಶಕಗಳನ್ನು ಮಾತ್ರ ಬಳಸಿದರು',
      points: 500,
      earned: true
    },
    {
      icon: Droplets,
      titleEn: 'Water Warrior',
      titleKn: 'ನೀರಿನ ಯೋಧ',
      descEn: 'Saved 15,000 liters of water',
      descKn: '15,000 ಲೀಟರ್ ನೀರು ಉಳಿಸಿದರು',
      points: 300,
      earned: true
    },
    {
      icon: Sprout,
      titleEn: 'Soil Guardian',
      titleKn: 'ಮಣ್ಣಿನ ರಕ್ಷಕ',
      descEn: 'Maintained soil health above 80%',
      descKn: 'ಮಣ್ಣಿನ ಆರೋಗ್ಯವನ್ನು 80% ಕ್ಕಿಂತ ಹೆಚ್ಚು ನಿರ್ವಹಿಸಿದರು',
      points: 400,
      earned: false
    },
    {
      icon: Trophy,
      titleEn: 'Top Contributor',
      titleKn: 'ಉನ್ನತ ಕೊಡುಗೆದಾರ',
      descEn: 'Shared 20+ valuable tips in community',
      descKn: 'ಸಮುದಾಯದಲ್ಲಿ 20+ ಮೌಲ್ಯಯುತ ಸಲಹೆಗಳನ್ನು ಹಂಚಿಕೊಂಡರು',
      points: 250,
      earned: true
    }
  ];

  const rewards = [
    {
      titleEn: '10% Off Seeds',
      titleKn: 'ಬೀಜಗಳಿಗೆ 10% ರಿಯಾಯಿತಿ',
      points: 500,
      available: true
    },
    {
      titleEn: 'Free Soil Test',
      titleKn: 'ಉಚಿತ ಮಣ್ಣು ಪರೀಕ್ಷೆ',
      points: 1000,
      available: true
    },
    {
      titleEn: '₹500 Marketplace Voucher',
      titleKn: '₹500 ಮಾರುಕಟ್ಟೆ ವೋಚರ್',
      points: 2000,
      available: true
    },
    {
      titleEn: 'Premium Expert Consultation',
      titleKn: 'ಪ್ರೀಮಿಯಂ ತಜ್ಞ ಸಮಾಲೋಚನೆ',
      points: 3000,
      available: false
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">
            {language === 'kn' ? 'ಸುಸ್ಥಿರತೆ ಬಹುಮಾನಗಳು' : 'Sustainability Rewards'}
          </h1>
          <p className="text-muted-foreground">
            {language === 'kn' 
              ? 'ಪರಿಸರ ಸ್ನೇಹಿ ಕೃಷಿಗಾಗಿ ಅಂಕಗಳನ್ನು ಗಳಿಸಿ ಮತ್ತು ಬಹುಮಾನಗಳನ್ನು ಪಡೆಯಿರಿ'
              : 'Earn points for eco-friendly farming and redeem rewards'
            }
          </p>
        </div>

        {/* Points Overview */}
        <Card className="p-6 mb-6 bg-gradient-to-r from-green-600 to-green-700 text-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm opacity-90 mb-1">
                {language === 'kn' ? 'ನಿಮ್ಮ ಅಂಕಗಳು' : 'Your Points'}
              </p>
              <p className="text-4xl font-bold">{userStats.totalPoints}</p>
            </div>
            <Badge className="bg-yellow-500 text-black text-lg px-4 py-2">
              <Award className="h-5 w-5 mr-2" />
              {userStats.level}
            </Badge>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="opacity-90">
                {language === 'kn' 
                  ? `${userStats.nextLevel} ಮಟ್ಟಕ್ಕೆ ಪ್ರಗತಿ`
                  : `Progress to ${userStats.nextLevel}`
                }
              </span>
              <span className="font-semibold">{userStats.pointsToNext} {language === 'kn' ? 'ಅಂಕಗಳು ಬಾಕಿ' : 'points to go'}</span>
            </div>
            <Progress value={82} className="h-2" />
          </div>
        </Card>

        {/* Impact Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <Card className="p-4">
            <div className="flex items-center space-x-3">
              <div className="bg-green-100 dark:bg-green-900 p-3 rounded-lg">
                <Leaf className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{userStats.carbonSaved} tons</p>
                <p className="text-sm text-muted-foreground">
                  {language === 'kn' ? 'ಇಂಗಾಲ ಉಳಿಸಲಾಗಿದೆ' : 'Carbon Saved'}
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-lg">
                <Droplets className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{userStats.waterSaved}L</p>
                <p className="text-sm text-muted-foreground">
                  {language === 'kn' ? 'ನೀರು ಉಳಿಸಲಾಗಿದೆ' : 'Water Saved'}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Achievements */}
        <div className="mb-6">
          <h2 className="text-2xl font-semibold mb-4">
            {language === 'kn' ? 'ನಿಮ್ಮ ಸಾಧನೆಗಳು' : 'Your Achievements'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <Card 
                  key={index} 
                  className={`p-4 ${achievement.earned ? 'border-primary' : 'opacity-60'}`}
                >
                  <div className="flex items-start space-x-3">
                    <div className={`p-3 rounded-lg ${achievement.earned ? 'bg-primary' : 'bg-muted'}`}>
                      <Icon className={`h-6 w-6 ${achievement.earned ? 'text-primary-foreground' : 'text-muted-foreground'}`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-semibold">
                          {language === 'kn' ? achievement.titleKn : achievement.titleEn}
                        </h3>
                        {achievement.earned && (
                          <Badge variant="secondary" className="text-xs">
                            +{achievement.points}
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {language === 'kn' ? achievement.descKn : achievement.descEn}
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Redeem Rewards */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">
            {language === 'kn' ? 'ಬಹುಮಾನಗಳನ್ನು ರಿಡೀಮ್ ಮಾಡಿ' : 'Redeem Rewards'}
          </h2>
          <div className="space-y-4">
            {rewards.map((reward, index) => (
              <Card key={index} className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Gift className="h-8 w-8 text-primary" />
                    <div>
                      <h3 className="font-semibold">
                        {language === 'kn' ? reward.titleKn : reward.titleEn}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {reward.points} {language === 'kn' ? 'ಅಂಕಗಳು' : 'points'}
                      </p>
                    </div>
                  </div>
                  <Button 
                    disabled={!reward.available || userStats.totalPoints < reward.points}
                  >
                    {language === 'kn' ? 'ರಿಡೀಮ್ ಮಾಡಿ' : 'Redeem'}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}