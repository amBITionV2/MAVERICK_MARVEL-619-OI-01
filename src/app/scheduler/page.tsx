"use client";

import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Calendar, Clock, Plus, Bell, CheckCircle2, AlertCircle,
  Sprout, Droplets, Tractor, Beaker, X
} from 'lucide-react';

interface Task {
  id: number;
  title: string;
  title_kn: string;
  description: string;
  description_kn: string;
  dueDate: string;
  dueTime: string;
  category: 'sowing' | 'irrigation' | 'fertilizer' | 'spraying' | 'harvest' | 'other';
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
  recurring: boolean;
}

export default function SchedulerPage() {
  const { language } = useLanguage();
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      title: 'Apply Nitrogen Fertilizer',
      title_kn: 'ಸಾರಜನಕ ಗೊಬ್ಬರ ಅನ್ವಯಿಸಿ',
      description: 'Apply 50kg urea per acre for rice crop',
      description_kn: 'ಭತ್ತ ಬೆಳೆಗೆ ಪ್ರತಿ ಎಕರೆಗೆ 50 ಕೆಜಿ ಯೂರಿಯಾ ಅನ್ವಯಿಸಿ',
      dueDate: '2025-01-16',
      dueTime: '07:00 AM',
      category: 'fertilizer',
      priority: 'high',
      completed: false,
      recurring: false
    },
    {
      id: 2,
      title: 'Morning Irrigation',
      title_kn: 'ಬೆಳಗಿನ ನೀರಾವರಿ',
      description: 'Water the vegetable plot',
      description_kn: 'ತರಕಾರಿ ಭಾಗವನ್ನು ನೀರಿರಿ',
      dueDate: '2025-01-15',
      dueTime: '06:00 AM',
      category: 'irrigation',
      priority: 'medium',
      completed: true,
      recurring: true
    },
    {
      id: 3,
      title: 'Spray Pesticide',
      title_kn: 'ಕೀಟನಾಶಕ ಸಿಂಪಡಿಸಿ',
      description: 'Apply organic neem oil spray for pest control',
      description_kn: 'ಕೀಟ ನಿಯಂತ್ರಣಕ್ಕಾಗಿ ಸಾವಯವ ಬೇವಿನ ಎಣ್ಣೆ ಸಿಂಪಡಣೆ ಅನ್ವಯಿಸಿ',
      dueDate: '2025-01-17',
      dueTime: '05:30 PM',
      category: 'spraying',
      priority: 'high',
      completed: false,
      recurring: false
    },
    {
      id: 4,
      title: 'Harvest Tomatoes',
      title_kn: 'ಟೊಮೇಟೊ ಕೊಯ್ಲು',
      description: 'Harvest ripe tomatoes from plot A',
      description_kn: 'ಪ್ಲಾಟ್ A ನಿಂದ ಮಾಗಿದ ಟೊಮೇಟೊಗಳನ್ನು ಕೊಯ್ಲು ಮಾಡಿ',
      dueDate: '2025-01-18',
      dueTime: '08:00 AM',
      category: 'harvest',
      priority: 'medium',
      completed: false,
      recurring: false
    },
    {
      id: 5,
      title: 'Prepare Field for Sowing',
      title_kn: 'ಬಿತ್ತನೆಗಾಗಿ ಹೊಲ ತಯಾರಿಸಿ',
      description: 'Plough and level the field',
      description_kn: 'ಹೊಲವನ್ನು ಉಳು ಮತ್ತು ಸಮತಟ್ಟುಗೊಳಿಸಿ',
      dueDate: '2025-01-20',
      dueTime: '07:00 AM',
      category: 'sowing',
      priority: 'medium',
      completed: false,
      recurring: false
    },
    {
      id: 6,
      title: 'Check Soil Moisture',
      title_kn: 'ಮಣ್ಣಿನ ತೇವಾಂಶ ಪರಿಶೀಲಿಸಿ',
      description: 'Monitor soil moisture levels in main field',
      description_kn: 'ಮುಖ್ಯ ಹೊಲದಲ್ಲಿ ಮಣ್ಣಿನ ತೇವಾಂಶ ಮಟ್ಟವನ್ನು ಮೇಲ್ವಿಚಾರಣೆ ಮಾಡಿ',
      dueDate: '2025-01-15',
      dueTime: '04:00 PM',
      category: 'other',
      priority: 'low',
      completed: false,
      recurring: true
    }
  ]);

  const [showAddTask, setShowAddTask] = useState(false);

  const toggleTaskComplete = (id: number) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'sowing':
        return <Sprout className="h-4 w-4" />;
      case 'irrigation':
        return <Droplets className="h-4 w-4" />;
      case 'fertilizer':
        return <Beaker className="h-4 w-4" />;
      case 'spraying':
        return <Beaker className="h-4 w-4" />;
      case 'harvest':
        return <Tractor className="h-4 w-4" />;
      default:
        return <Calendar className="h-4 w-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'sowing':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'irrigation':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
      case 'fertilizer':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400';
      case 'spraying':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400';
      case 'harvest':
        return 'bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const todayTasks = tasks.filter(t => t.dueDate === '2025-01-15');
  const upcomingTasks = tasks.filter(t => t.dueDate > '2025-01-15');
  const overdueTasks = tasks.filter(t => t.dueDate < '2025-01-15' && !t.completed);

  const TaskCard = ({ task }: { task: Task }) => (
    <Card className={`p-4 ${task.completed ? 'opacity-60' : ''}`}>
      <div className="flex items-start space-x-3">
        <Checkbox 
          checked={task.completed}
          onCheckedChange={() => toggleTaskComplete(task.id)}
          className="mt-1"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <h3 className={`font-semibold ${task.completed ? 'line-through' : ''}`}>
              {language === 'kn' ? task.title_kn : task.title}
            </h3>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 -mt-1"
              onClick={() => deleteTask(task.id)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mb-3">
            {language === 'kn' ? task.description_kn : task.description}
          </p>
          <div className="flex items-center flex-wrap gap-2">
            <Badge className={getCategoryColor(task.category)} variant="secondary">
              {getCategoryIcon(task.category)}
              <span className="ml-1 capitalize">{task.category}</span>
            </Badge>
            <Badge variant={
              task.priority === 'high' ? 'destructive' :
              task.priority === 'medium' ? 'default' : 'secondary'
            }>
              {task.priority === 'high' ? (language === 'kn' ? 'ಹೆಚ್ಚು' : 'High') :
               task.priority === 'medium' ? (language === 'kn' ? 'ಮಧ್ಯಮ' : 'Medium') :
               (language === 'kn' ? 'ಕಡಿಮೆ' : 'Low')}
            </Badge>
            <div className="flex items-center text-xs text-muted-foreground">
              <Clock className="h-3 w-3 mr-1" />
              {task.dueTime}
            </div>
            {task.recurring && (
              <Badge variant="outline" className="text-xs">
                {language === 'kn' ? 'ಪುನರಾವರ್ತನೆ' : 'Recurring'}
              </Badge>
            )}
          </div>
        </div>
      </div>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              {language === 'kn' ? 'ಕೃಷಿ ವೇಳಾಪಟ್ಟಿ' : 'Farm Scheduler'}
            </h1>
            <p className="text-muted-foreground">
              {language === 'kn' 
                ? 'ನಿಮ್ಮ ಕೃಷಿ ಚಟುವಟಿಕೆಗಳನ್ನು ಯೋಜಿಸಿ ಮತ್ತು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ'
                : 'Plan and track your farm activities'
              }
            </p>
          </div>
          <Button onClick={() => setShowAddTask(!showAddTask)}>
            <Plus className="h-4 w-4 mr-2" />
            {language === 'kn' ? 'ಕಾರ್ಯ ಸೇರಿಸಿ' : 'Add Task'}
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  {language === 'kn' ? 'ಇಂದು' : 'Today'}
                </p>
                <p className="text-2xl font-bold">{todayTasks.length}</p>
              </div>
              <Calendar className="h-8 w-8 text-primary" />
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  {language === 'kn' ? 'ಮುಂಬರುವ' : 'Upcoming'}
                </p>
                <p className="text-2xl font-bold">{upcomingTasks.length}</p>
              </div>
              <Clock className="h-8 w-8 text-blue-500" />
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  {language === 'kn' ? 'ತಡವಾದ' : 'Overdue'}
                </p>
                <p className="text-2xl font-bold text-red-600">{overdueTasks.length}</p>
              </div>
              <AlertCircle className="h-8 w-8 text-red-500" />
            </div>
          </Card>
        </div>

        {/* Add Task Form */}
        {showAddTask && (
          <Card className="p-6 mb-6">
            <h3 className="font-semibold mb-4">
              {language === 'kn' ? 'ಹೊಸ ಕಾರ್ಯ ಸೇರಿಸಿ' : 'Add New Task'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input placeholder={language === 'kn' ? 'ಕಾರ್ಯದ ಶೀರ್ಷಿಕೆ' : 'Task title'} />
              <Input type="date" />
              <Input type="time" />
              <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                <option value="sowing">{language === 'kn' ? 'ಬಿತ್ತನೆ' : 'Sowing'}</option>
                <option value="irrigation">{language === 'kn' ? 'ನೀರಾವರಿ' : 'Irrigation'}</option>
                <option value="fertilizer">{language === 'kn' ? 'ಗೊಬ್ಬರ' : 'Fertilizer'}</option>
                <option value="spraying">{language === 'kn' ? 'ಸಿಂಪಡಣೆ' : 'Spraying'}</option>
                <option value="harvest">{language === 'kn' ? 'ಕೊಯ್ಲು' : 'Harvest'}</option>
                <option value="other">{language === 'kn' ? 'ಇತರೆ' : 'Other'}</option>
              </select>
            </div>
            <div className="flex items-center justify-end space-x-2 mt-4">
              <Button variant="outline" onClick={() => setShowAddTask(false)}>
                {language === 'kn' ? 'ರದ್ದುಮಾಡಿ' : 'Cancel'}
              </Button>
              <Button>{language === 'kn' ? 'ಕಾರ್ಯ ಸೇರಿಸಿ' : 'Add Task'}</Button>
            </div>
          </Card>
        )}

        <Tabs defaultValue="today" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="today">
              {language === 'kn' ? 'ಇಂದು' : 'Today'} ({todayTasks.length})
            </TabsTrigger>
            <TabsTrigger value="upcoming">
              {language === 'kn' ? 'ಮುಂಬರುವ' : 'Upcoming'} ({upcomingTasks.length})
            </TabsTrigger>
            <TabsTrigger value="all">
              {language === 'kn' ? 'ಎಲ್ಲಾ ಕಾರ್ಯಗಳು' : 'All Tasks'} ({tasks.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="today" className="space-y-3">
            {todayTasks.length === 0 ? (
              <Card className="p-8 text-center">
                <CheckCircle2 className="h-12 w-12 text-green-500 mx-auto mb-3" />
                <p className="text-muted-foreground">
                  {language === 'kn' ? 'ಇಂದಿಗೆ ಯಾವುದೇ ಕಾರ್ಯಗಳಿಲ್ಲ!' : 'No tasks for today!'}
                </p>
              </Card>
            ) : (
              todayTasks.map(task => <TaskCard key={task.id} task={task} />)
            )}
          </TabsContent>

          <TabsContent value="upcoming" className="space-y-3">
            {upcomingTasks.length === 0 ? (
              <Card className="p-8 text-center">
                <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground">
                  {language === 'kn' ? 'ಯಾವುದೇ ಮುಂಬರುವ ಕಾರ್ಯಗಳಿಲ್ಲ' : 'No upcoming tasks'}
                </p>
              </Card>
            ) : (
              upcomingTasks.map(task => <TaskCard key={task.id} task={task} />)
            )}
          </TabsContent>

          <TabsContent value="all" className="space-y-3">
            {tasks.map(task => <TaskCard key={task.id} task={task} />)}
          </TabsContent>
        </Tabs>

        {/* AI Scheduling Feature */}
        <Card className="p-6 mt-6 bg-gradient-to-r from-primary/10 to-primary/5">
          <div className="flex items-start space-x-4">
            <Bell className="h-6 w-6 text-primary mt-1" />
            <div className="flex-1">
              <h3 className="font-semibold mb-2">
                {language === 'kn' ? 'AI-ಆಧಾರಿತ ವೇಳಾಪಟ್ಟಿ' : 'AI-Powered Scheduling'}
              </h3>
              <p className="text-sm text-muted-foreground mb-3">
                {language === 'kn'
                  ? 'ಹವಾಮಾನ, ಮಣ್ಣಿನ ಪರಿಸ್ಥಿತಿಗಳು ಮತ್ತು ಬೆಳೆ ಹಂತಗಳ ಆಧಾರದ ಮೇಲೆ ಕಾರ್ಯಗಳನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ವೇಳಾಪಟ್ಟಿ ಮಾಡಿ ಮತ್ತು ರಿಮೈಂಡರ್‌ಗಳನ್ನು ಪಡೆಯಿರಿ.'
                  : 'Get tasks automatically scheduled and reminders based on weather, soil conditions, and crop stages.'
                }
              </p>
              <Button variant="outline" size="sm">
                {language === 'kn' ? 'AI ವೇಳಾಪಟ್ಟಿ ಸಕ್ರಿಯಗೊಳಿಸಿ' : 'Enable AI Scheduling'}
              </Button>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}