import { useState, useRef, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Sparkles, Save, X, Mic, MicOff, Keyboard } from 'lucide-react';

// Extend Window interface for Speech Recognition
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

interface Dream {
  id: string;
  title: string;
  content: string;
  date: string;
  time: string;
  mood?: string;
}

interface DreamCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveDream: (dream: Dream) => void;
}

export const DreamCaptureModal = ({ isOpen, onClose, onSaveDream }: DreamCaptureModalProps) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [mood, setMood] = useState('');
  const [inputMode, setInputMode] = useState<'type' | 'speak'>('type');
  const [isRecording, setIsRecording] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  const handleSave = () => {
    if (content.trim()) {
      const now = new Date();
      const newDream: Dream = {
        id: Date.now().toString(),
        title: title || 'Untitled Dream',
        content: content.trim(),
        date: now.toDateString(),
        time: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        mood
      };
      onSaveDream(newDream);
      handleClose();
    }
  };

  const handleClose = () => {
    stopRecording();
    setTitle('');
    setContent('');
    setMood('');
    setInputMode('type');
    onClose();
  };

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onstart = () => {
        setIsListening(true);
      };

      recognitionRef.current.onresult = (event) => {
        let finalTranscript = '';
        let interimTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript;
          } else {
            interimTranscript += transcript;
          }
        }

        if (finalTranscript) {
          setContent(prev => prev + finalTranscript + ' ');
        }
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
        setIsRecording(false);
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        setIsRecording(false);
      };
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const startRecording = () => {
    if (recognitionRef.current && !isRecording) {
      setIsRecording(true);
      recognitionRef.current.start();
    }
  };

  const stopRecording = () => {
    if (recognitionRef.current && isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
    }
  };

  const toggleRecording = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="bg-gradient-twilight border-primary/30 shadow-dream max-w-md mx-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <Sparkles className="w-6 h-6 text-primary animate-pulse-glow" />
            Capture Your Dream
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 animate-dream-fade">
          <div className="space-y-2">
            <Label htmlFor="dream-title" className="text-sm font-medium">
              Dream Title (optional)
            </Label>
            <Input
              id="dream-title"
              placeholder="Give your dream a title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-background/50 border-primary/30 focus:border-primary"
            />
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-medium">
              How would you like to capture your dream?
            </Label>
            <RadioGroup
              value={inputMode}
              onValueChange={(value: 'type' | 'speak') => setInputMode(value)}
              className="flex gap-6"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="type" id="type" />
                <Label htmlFor="type" className="flex items-center gap-2 cursor-pointer">
                  <Keyboard className="w-4 h-4" />
                  Type
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="speak" id="speak" />
                <Label htmlFor="speak" className="flex items-center gap-2 cursor-pointer">
                  <Mic className="w-4 h-4" />
                  Speak
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label htmlFor="dream-content" className="text-sm font-medium">
              What did you dream about?
            </Label>
            {inputMode === 'type' ? (
              <Textarea
                id="dream-content"
                placeholder="Describe your dream in as much detail as you remember..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={6}
                className="bg-background/50 border-primary/30 focus:border-primary resize-none"
              />
            ) : (
              <div className="space-y-3">
                <div className="relative">
                  <Textarea
                    id="dream-content"
                    placeholder="Click the microphone button below and start speaking about your dream..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows={6}
                    className="bg-background/50 border-primary/30 focus:border-primary resize-none"
                    readOnly={isRecording}
                  />
                  {isListening && (
                    <div className="absolute top-2 right-2 flex items-center gap-1 text-xs text-primary animate-pulse">
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                      Listening...
                    </div>
                  )}
                </div>
                <Button
                  type="button"
                  onClick={toggleRecording}
                  variant={isRecording ? "destructive" : "outline"}
                  className={`w-full ${isRecording ? 'animate-pulse-glow' : ''}`}
                  disabled={!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)}
                >
                  {isRecording ? (
                    <>
                      <MicOff className="w-4 h-4 mr-2" />
                      Stop Recording
                    </>
                  ) : (
                    <>
                      <Mic className="w-4 h-4 mr-2" />
                      Start Recording
                    </>
                  )}
                </Button>
                {!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) && (
                  <p className="text-xs text-muted-foreground text-center">
                    Speech recognition not supported in this browser
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="dream-mood" className="text-sm font-medium">
              How did it feel? (optional)
            </Label>
            <Input
              id="dream-mood"
              placeholder="Peaceful, exciting, mysterious..."
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              className="bg-background/50 border-primary/30 focus:border-primary"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              onClick={handleSave}
              disabled={!content.trim()}
              className="flex-1 bg-gradient-alarm border-0 shadow-glow hover:shadow-dream transition-all duration-300"
            >
              <Save className="w-4 h-4 mr-2" />
              Save Dream
            </Button>
            <Button
              onClick={handleClose}
              variant="outline"
              className="border-border/50 hover:bg-muted/50"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};