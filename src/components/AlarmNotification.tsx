import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { AlarmClock, Sparkles } from 'lucide-react';

interface AlarmNotificationProps {
  isActive: boolean;
  onDismiss: () => void;
  onCaptureDream: () => void;
}

export const AlarmNotification = ({ isActive, onDismiss, onCaptureDream }: AlarmNotificationProps) => {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isActive) {
      setIsAnimating(true);
      // Play alarm sound (in a real app, you'd use Web Audio API or capacitor plugins)
      console.log('🔔 Alarm is ringing!');
    } else {
      setIsAnimating(false);
    }
  }, [isActive]);

  if (!isActive) return null;

  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className={`bg-gradient-alarm border-0 shadow-dream p-8 text-center max-w-sm w-full ${isAnimating ? 'animate-pulse-glow' : ''}`}>
        <div className="space-y-6">
          <div className="flex justify-center">
            <AlarmClock className="w-16 h-16 text-primary-foreground animate-pulse-glow" />
          </div>
          
          <div>
            <h2 className="text-2xl font-bold text-primary-foreground mb-2">
              Wake Up, Dreamer! ✨
            </h2>
            <p className="text-primary-foreground/80">
              Time to capture your dreams before they fade away
            </p>
          </div>

          <div className="space-y-3">
            <Button
              onClick={onCaptureDream}
              className="w-full bg-primary-foreground text-primary hover:bg-primary-foreground/90 shadow-glow"
              size="lg"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Capture My Dream
            </Button>
            
            <Button
              onClick={onDismiss}
              variant="outline"
              className="w-full border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
            >
              Dismiss Alarm
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};