import { useState, useEffect } from 'react';
import { DreamClock } from './DreamClock';
import { AlarmControls } from './AlarmControls';
import { DreamCaptureModal } from './DreamCaptureModal';
import { DreamJournal } from './DreamJournal';
import { AlarmNotification } from './AlarmNotification';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Moon, Sun, BookOpen, Clock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Alarm {
  id: string;
  time: string;
  isActive: boolean;
  label?: string;
}

interface Dream {
  id: string;
  title: string;
  content: string;
  date: string;
  time: string;
  mood?: string;
}

export const DreamAlarmApp = () => {
  const [alarms, setAlarms] = useState<Alarm[]>([]);
  const [dreams, setDreams] = useState<Dream[]>([]);
  const [isAlarmRinging, setIsAlarmRinging] = useState(false);
  const [isDreamCaptureOpen, setIsDreamCaptureOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const { toast } = useToast();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Check for alarm triggers
  useEffect(() => {
    const currentTimeString = currentTime.toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit'
    });

    const matchingAlarm = alarms.find(alarm => 
      alarm.isActive && alarm.time === currentTimeString
    );

    if (matchingAlarm && !isAlarmRinging) {
      setIsAlarmRinging(true);
      toast({
        title: "Dream Alarm! ✨",
        description: "Time to capture your dreams!",
      });
    }
  }, [currentTime, alarms, isAlarmRinging, toast]);

  const handleAlarmSet = (alarm: Alarm) => {
    setAlarms(prev => [...prev, alarm]);
    toast({
      title: "Dream Alarm Set! 🌙",
      description: `Your dream alarm is set for ${alarm.time}`,
    });
  };

  const handleAlarmDelete = (id: string) => {
    setAlarms(prev => prev.filter(alarm => alarm.id !== id));
    toast({
      title: "Alarm Deleted",
      description: "Dream alarm has been removed",
    });
  };

  const handleDismissAlarm = () => {
    setIsAlarmRinging(false);
  };

  const handleCaptureDream = () => {
    setIsAlarmRinging(false);
    setIsDreamCaptureOpen(true);
  };

  const handleSaveDream = (dream: Dream) => {
    setDreams(prev => [dream, ...prev]);
    toast({
      title: "Dream Captured! ✨",
      description: "Your dream has been saved to your journal",
    });
  };

  const nextAlarm = alarms.find(alarm => alarm.isActive);

  return (
    <div className="min-h-screen bg-gradient-twilight p-4">
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2 py-6">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Moon className="w-8 h-8 text-primary animate-float" />
            <h1 className="text-3xl font-bold bg-gradient-dream bg-clip-text text-transparent">
              DreamCatcher
            </h1>
            <Sun className="w-8 h-8 text-primary-glow animate-float" style={{ animationDelay: '1s' }} />
          </div>
          <p className="text-muted-foreground">
            Capture your dreams instead of hitting snooze
          </p>
        </div>

        {/* Main Clock */}
        <DreamClock
          alarmTime={nextAlarm?.time}
          isAlarmSet={!!nextAlarm}
        />

        {/* Navigation Tabs */}
        <Tabs defaultValue="alarms" className="space-y-4">
          <TabsList className="grid w-full grid-cols-2 bg-card/50 backdrop-blur-sm">
            <TabsTrigger 
              value="alarms" 
              className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <Clock className="w-4 h-4" />
              Alarms
            </TabsTrigger>
            <TabsTrigger 
              value="journal"
              className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <BookOpen className="w-4 h-4" />
              Journal ({dreams.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="alarms" className="space-y-4">
            <AlarmControls
              onAlarmSet={handleAlarmSet}
              onAlarmDelete={handleAlarmDelete}
              alarms={alarms}
            />
          </TabsContent>

          <TabsContent value="journal" className="space-y-4">
            <DreamJournal dreams={dreams} />
          </TabsContent>
        </Tabs>

        {/* Demo Button for Testing */}
        <div className="text-center pt-4">
          <button
            onClick={() => setIsAlarmRinging(true)}
            className="text-xs text-muted-foreground hover:text-primary transition-colors"
          >
            Test Alarm (Demo)
          </button>
        </div>
      </div>

      {/* Alarm Notification */}
      <AlarmNotification
        isActive={isAlarmRinging}
        onDismiss={handleDismissAlarm}
        onCaptureDream={handleCaptureDream}
      />

      {/* Dream Capture Modal */}
      <DreamCaptureModal
        isOpen={isDreamCaptureOpen}
        onClose={() => setIsDreamCaptureOpen(false)}
        onSaveDream={handleSaveDream}
      />
    </div>
  );
};