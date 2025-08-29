import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Clock, Plus, Trash2 } from 'lucide-react';

interface Alarm {
  id: string;
  time: string;
  isActive: boolean;
  label?: string;
}

interface AlarmControlsProps {
  onAlarmSet: (alarm: Alarm) => void;
  onAlarmDelete: (id: string) => void;
  alarms: Alarm[];
}

export const AlarmControls = ({ onAlarmSet, onAlarmDelete, alarms }: AlarmControlsProps) => {
  const [newAlarmTime, setNewAlarmTime] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAddAlarm = () => {
    if (newAlarmTime) {
      const newAlarm: Alarm = {
        id: Date.now().toString(),
        time: newAlarmTime,
        isActive: true,
        label: 'Dream Alarm'
      };
      onAlarmSet(newAlarm);
      setNewAlarmTime('');
      setShowAddForm(false);
    }
  };

  return (
    <div className="space-y-4">
      <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50 shadow-gentle">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            Dream Alarms
          </h3>
          <Button
            onClick={() => setShowAddForm(!showAddForm)}
            variant="outline"
            size="sm"
            className="bg-primary/10 border-primary/30 hover:bg-primary/20"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Alarm
          </Button>
        </div>

        {showAddForm && (
          <div className="mb-4 space-y-3 animate-dream-fade">
            <Input
              type="time"
              value={newAlarmTime}
              onChange={(e) => setNewAlarmTime(e.target.value)}
              className="bg-background/50 border-primary/30 focus:border-primary"
            />
            <div className="flex gap-2">
              <Button 
                onClick={handleAddAlarm}
                className="bg-gradient-alarm border-0 shadow-glow hover:shadow-dream transition-all duration-300"
              >
                Set Dream Alarm
              </Button>
              <Button 
                onClick={() => setShowAddForm(false)}
                variant="outline"
                className="border-border/50"
              >
                Cancel
              </Button>
            </div>
          </div>
        )}

        <div className="space-y-2">
          {alarms.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              No dream alarms set. Add one to start capturing your dreams! ✨
            </p>
          ) : (
            alarms.map((alarm) => (
              <div
                key={alarm.id}
                className="flex items-center justify-between p-3 bg-background/30 rounded-lg border border-border/50"
              >
                <div>
                  <div className="text-lg font-medium">{alarm.time}</div>
                  <div className="text-sm text-muted-foreground">{alarm.label}</div>
                </div>
                <Button
                  onClick={() => onAlarmDelete(alarm.id)}
                  variant="outline"
                  size="sm"
                  className="border-destructive/50 text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
};