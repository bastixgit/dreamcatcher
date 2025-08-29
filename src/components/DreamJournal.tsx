import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { BookOpen, Calendar, Clock, Heart } from 'lucide-react';

interface Dream {
  id: string;
  title: string;
  content: string;
  date: string;
  time: string;
  mood?: string;
}

interface DreamJournalProps {
  dreams: Dream[];
  onDeleteDream?: (id: string) => void;
}

export const DreamJournal = ({ dreams }: DreamJournalProps) => {
  return (
    <Card className="bg-card/50 backdrop-blur-sm border-border/50 shadow-gentle overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-primary" />
          Dream Journal
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Your captured dreams and thoughts
        </p>
      </div>

      <ScrollArea className="h-80">
        <div className="p-6">
          {dreams.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-dream rounded-full flex items-center justify-center">
                <BookOpen className="w-8 h-8 text-primary-foreground" />
              </div>
              <p className="text-muted-foreground">
                No dreams captured yet. When your alarm goes off, you'll be able to document your dreams here! ✨
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {dreams.map((dream) => (
                <div
                  key={dream.id}
                  className="p-4 bg-background/30 rounded-lg border border-border/50 animate-dream-fade hover:bg-background/50 transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-medium text-lg">{dream.title}</h3>
                    <div className="text-xs text-muted-foreground flex items-center gap-2">
                      <Calendar className="w-3 h-3" />
                      {dream.date}
                      <Clock className="w-3 h-3" />
                      {dream.time}
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                    {dream.content}
                  </p>
                  
                  {dream.mood && (
                    <div className="flex items-center gap-2 text-xs text-primary">
                      <Heart className="w-3 h-3" />
                      <span className="italic">{dream.mood}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </ScrollArea>
    </Card>
  );
};