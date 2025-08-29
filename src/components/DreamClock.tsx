import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';

interface DreamClockProps {
  alarmTime?: string;
  isAlarmSet: boolean;
}

export const DreamClock = ({ alarmTime, isAlarmSet }: DreamClockProps) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatSeconds = (date: Date) => {
    return date.getSeconds().toString().padStart(2, '0');
  };

  return (
    <Card className="bg-gradient-dream border-0 shadow-dream p-8 text-center animate-float">
      <div className="space-y-4">
        <div className="text-6xl md:text-8xl font-light text-primary-foreground tracking-wider">
          {formatTime(currentTime)}
        </div>
        <div className="text-xl text-primary-foreground/80">
          :{formatSeconds(currentTime)}
        </div>
        
        {isAlarmSet && alarmTime && (
          <div className="mt-6 p-4 bg-primary-foreground/10 rounded-xl border border-primary-foreground/20">
            <div className="text-sm text-primary-foreground/70 mb-1">Next Alarm</div>
            <div className="text-2xl font-medium text-primary-foreground animate-pulse-glow">
              {alarmTime}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};