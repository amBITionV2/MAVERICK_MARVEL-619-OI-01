"use client";

import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
  MessageSquare, 
  ThumbsUp, 
  Eye,
  Plus,
  Users,
  BookOpen,
  HelpCircle
} from 'lucide-react';

interface Discussion {
  id: number;
  title: string;
  titleKn: string;
  author: string;
  category: string;
  categoryKn: string;
  replies: number;
  views: number;
  likes: number;
  timeAgo: string;
  timeAgoKn: string;
  excerpt: string;
  excerptKn: string;
}

export default function CommunityPage() {
  const { t, language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', nameEn: 'All Topics', nameKn: 'ಎಲ್ಲಾ ವಿಷಯಗಳು', color: 'bg-gray-600' },
    { id: 'crops', nameEn: 'Crop Management', nameKn: 'ಬೆಳೆ ನಿರ್ವಹಣೆ', color: 'bg-green-600' },
    { id: 'livestock', nameEn: 'Livestock', nameKn: 'ಪಶುಸಂಗೋಪನೆ', color: 'bg-amber-600' },
    { id: 'market', nameEn: 'Market Info', nameKn: 'ಮಾರುಕಟ್ಟೆ ಮಾಹಿತಿ', color: 'bg-blue-600' },
    { id: 'tech', nameEn: 'Technology', nameKn: 'ತಂತ್ರಜ್ಞಾನ', color: 'bg-purple-600' },
  ];

  const discussions: Discussion[] = [
    {
      id: 1,
      title: 'Best practices for organic ragi cultivation',
      titleKn: 'ಸಾವಯವ ರಾಗಿ ಕೃಷಿಗೆ ಉತ್ತಮ ಅಭ್ಯಾಸಗಳು',
      author: 'Savita Devi',
      category: 'crops',
      categoryKn: 'ಬೆಳೆ ನಿರ್ವಹಣೆ',
      replies: 24,
      views: 342,
      likes: 18,
      timeAgo: '2 hours ago',
      timeAgoKn: '2 ಗಂಟೆಗಳ ಹಿಂದೆ',
      excerpt: 'Looking for advice on transitioning from chemical to organic farming for ragi. What are the challenges?',
      excerptKn: 'ರಾಗಿಗೆ ರಾಸಾಯನಿಕದಿಂದ ಸಾವಯವ ಕೃಷಿಗೆ ಪರಿವರ್ತನೆಯ ಬಗ್ಗೆ ಸಲಹೆ ಹುಡುಕುತ್ತಿದ್ದೇನೆ. ಸವಾಲುಗಳು ಯಾವುವು?'
    },
    {
      id: 2,
      title: 'Drip irrigation setup - Cost and benefits',
      titleKn: 'ಹನಿ ನೀರಾವರಿ ಸ್ಥಾಪನೆ - ವೆಚ್ಚ ಮತ್ತು ಲಾಭಗಳು',
      author: 'Ramesh Kumar',
      category: 'tech',
      categoryKn: 'ತಂತ್ರಜ್ಞಾನ',
      replies: 15,
      views: 198,
      likes: 12,
      timeAgo: '5 hours ago',
      timeAgoKn: '5 ಗಂಟೆಗಳ ಹಿಂದೆ',
      excerpt: 'Thinking about installing drip irrigation on my 3-acre plot. Has anyone tried this? What was your experience?',
      excerptKn: 'ನನ್ನ 3 ಎಕರೆ ಜಮೀನಿನಲ್ಲಿ ಹನಿ ನೀರಾವರಿ ಸ್ಥಾಪಿಸಲು ಯೋಚಿಸುತ್ತಿದ್ದೇನೆ. ಯಾರಾದರೂ ಪ್ರಯತ್ನಿಸಿದ್ದೀರಾ? ನಿಮ್ಮ ಅನುಭವ ಹೇಗಿತ್ತು?'
    },
    {
      id: 3,
      title: 'Cattle feed alternatives during summer',
      titleKn: 'ಬೇಸಿಗೆಯಲ್ಲಿ ಪಶುಗಳ ಆಹಾರ ಪರ್ಯಾಯಗಳು',
      author: 'Anand Gowda',
      category: 'livestock',
      categoryKn: 'ಪಶುಸಂಗೋಪನೆ',
      replies: 31,
      views: 456,
      likes: 27,
      timeAgo: '1 day ago',
      timeAgoKn: '1 ದಿನದ ಹಿಂದೆ',
      excerpt: 'With fodder shortage in summer, what are good alternatives to keep cattle healthy and productive?',
      excerptKn: 'ಬೇಸಿಗೆಯಲ್ಲಿ ಮೇವಿನ ಕೊರತೆಯೊಂದಿಗೆ, ಪಶುಗಳನ್ನು ಆರೋಗ್ಯವಾಗಿ ಮತ್ತು ಉತ್ಪಾದಕವಾಗಿ ಇಡಲು ಉತ್ತಮ ಪರ್ಯಾಯಗಳು ಯಾವುವು?'
    },
    {
      id: 4,
      title: 'Current onion prices - Should I sell or wait?',
      titleKn: 'ಪ್ರಸ್ತುತ ಈರುಳ್ಳಿ ಬೆಲೆಗಳು - ನಾನು ಮಾರಾಟ ಮಾಡಬೇಕೇ ಅಥವಾ ಕಾಯಬೇಕೇ?',
      author: 'Prakash Reddy',
      category: 'market',
      categoryKn: 'ಮಾರುಕಟ್ಟೆ ಮಾಹಿತಿ',
      replies: 19,
      views: 523,
      likes: 14,
      timeAgo: '3 hours ago',
      timeAgoKn: '3 ಗಂಟೆಗಳ ಹಿಂದೆ',
      excerpt: 'Onion prices seem to be fluctuating. Based on past trends, what would you advise?',
      excerptKn: 'ಈರುಳ್ಳಿ ಬೆಲೆಗಳು ಏರಿಳಿತವಾಗುತ್ತಿರುವಂತೆ ತೋರುತ್ತಿದೆ. ಹಿಂದಿನ ಪ್ರವೃತ್ತಿಗಳ ಆಧಾರದ ಮೇಲೆ, ನೀವು ಏನು ಸಲಹೆ ನೀಡುತ್ತೀರಿ?'
    },
    {
      id: 5,
      title: 'Success with vermicompost - My journey',
      titleKn: 'ಹುಳು ಗೊಬ್ಬರದೊಂದಿಗೆ ಯಶಸ್ಸು - ನನ್ನ ಪ್ರಯಾಣ',
      author: 'Lakshmi Naik',
      category: 'crops',
      categoryKn: 'ಬೆಳೆ ನಿರ್ವಹಣೆ',
      replies: 42,
      views: 678,
      likes: 56,
      timeAgo: '2 days ago',
      timeAgoKn: '2 ದಿನಗಳ ಹಿಂದೆ',
      excerpt: 'Sharing my experience of starting vermicompost unit. Reduced fertilizer costs by 60%!',
      excerptKn: 'ಹುಳು ಗೊಬ್ಬರ ಘಟಕವನ್ನು ಪ್ರಾರಂಭಿಸಿದ ನನ್ನ ಅನುಭವವನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತಿದ್ದೇನೆ. ಗೊಬ್ಬರ ವೆಚ್ಚವನ್ನು 60% ರಷ್ಟು ಕಡಿಮೆ ಮಾಡಿದೆ!'
    },
    {
      id: 6,
      title: 'Solar pump subsidy - Application process',
      titleKn: 'ಸೌರ ಪಂಪ್ ಸಬ್ಸಿಡಿ - ಅರ್ಜಿ ಪ್ರಕ್ರಿಯೆ',
      author: 'Suresh Patil',
      category: 'tech',
      categoryKn: 'ತಂತ್ರಜ್ಞಾನ',
      replies: 28,
      views: 389,
      likes: 22,
      timeAgo: '4 days ago',
      timeAgoKn: '4 ದಿನಗಳ ಹಿಂದೆ',
      excerpt: 'Has anyone successfully applied for solar pump subsidy? Looking for guidance on the application process.',
      excerptKn: 'ಯಾರಾದರೂ ಸೌರ ಪಂಪ್ ಸಬ್ಸಿಡಿಗೆ ಯಶಸ್ವಿಯಾಗಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿದ್ದೀರಾ? ಅರ್ಜಿ ಪ್ರಕ್ರಿಯೆಯ ಬಗ್ಗೆ ಮಾರ್ಗದರ್ಶನ ಹುಡುಕುತ್ತಿದ್ದೇನೆ.'
    },
  ];

  const filteredDiscussions = selectedCategory === 'all' 
    ? discussions 
    : discussions.filter(d => d.category === selectedCategory);

  const getCategoryColor = (categoryId: string) => {
    return categories.find(c => c.id === categoryId)?.color || 'bg-gray-600';
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">{t('nav.community')}</h1>
            <p className="text-muted-foreground">
              {language === 'kn' 
                ? 'ರೈತರೊಂದಿಗೆ ಸಂಪರ್ಕ ಸಾಧಿಸಿ ಮತ್ತು ಜ್ಞಾನವನ್ನು ಹಂಚಿಕೊಳ್ಳಿ'
                : 'Connect with farmers and share knowledge'
              }
            </p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            {language === 'kn' ? 'ಹೊಸ ಚರ್ಚೆ' : 'New Discussion'}
          </Button>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category.id)}
            >
              {language === 'kn' ? category.nameKn : category.nameEn}
            </Button>
          ))}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <Card className="p-4">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 p-3 rounded-lg">
                <Users className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold">2,847</p>
                <p className="text-sm text-muted-foreground">
                  {language === 'kn' ? 'ಸಕ್ರಿಯ ಸದಸ್ಯರು' : 'Active Members'}
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center space-x-3">
              <div className="bg-green-600 p-3 rounded-lg">
                <MessageSquare className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold">1,234</p>
                <p className="text-sm text-muted-foreground">
                  {language === 'kn' ? 'ಚರ್ಚೆಗಳು' : 'Discussions'}
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center space-x-3">
              <div className="bg-purple-600 p-3 rounded-lg">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold">156</p>
                <p className="text-sm text-muted-foreground">
                  {language === 'kn' ? 'ತಜ್ಞರ ಲೇಖನಗಳು' : 'Expert Articles'}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Discussions List */}
        <div className="space-y-4">
          {filteredDiscussions.map((discussion) => (
            <Card key={discussion.id} className="p-4 hover:shadow-lg transition-shadow cursor-pointer">
              <div className="flex items-start space-x-4">
                <Avatar className="flex-shrink-0">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {discussion.author.charAt(0)}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-1">
                        {language === 'kn' ? discussion.titleKn : discussion.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                        {language === 'kn' ? discussion.excerptKn : discussion.excerpt}
                      </p>
                      <div className="flex items-center flex-wrap gap-2">
                        <Badge className={getCategoryColor(discussion.category)}>
                          {language === 'kn' ? discussion.categoryKn : categories.find(c => c.id === discussion.category)?.nameEn}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {language === 'kn' ? 'ಲೇಖಕರು' : 'by'} {discussion.author}
                        </span>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs text-muted-foreground">
                          {language === 'kn' ? discussion.timeAgoKn : discussion.timeAgo}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <MessageSquare className="h-4 w-4 mr-1" />
                      <span>{discussion.replies}</span>
                    </div>
                    <div className="flex items-center">
                      <Eye className="h-4 w-4 mr-1" />
                      <span>{discussion.views}</span>
                    </div>
                    <div className="flex items-center">
                      <ThumbsUp className="h-4 w-4 mr-1" />
                      <span>{discussion.likes}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Expert Q&A Section */}
        <Card className="p-6 mt-6 bg-gradient-to-r from-primary/10 to-primary/5">
          <div className="flex items-start space-x-4">
            <div className="bg-primary p-3 rounded-lg flex-shrink-0">
              <HelpCircle className="h-8 w-8 text-primary-foreground" />
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">
                {language === 'kn' ? 'ತಜ್ಞರನ್ನು ಕೇಳಿ' : 'Ask the Experts'}
              </h3>
              <p className="text-muted-foreground mb-3">
                {language === 'kn'
                  ? 'ಕೃಷಿ ತಜ್ಞರು, ವಿಜ್ಞಾನಿಗಳು ಮತ್ತು ಅನುಭವಿ ರೈತರಿಂದ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಗಳನ್ನು ಪಡೆಯಿರಿ'
                  : 'Get answers to your questions from agricultural experts, scientists, and experienced farmers'
                }
              </p>
              <Button>
                {language === 'kn' ? 'ಪ್ರಶ್ನೆ ಕೇಳಿ' : 'Ask a Question'}
              </Button>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}