
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ExamSetup } from './components/ExamSetup';
import { TimerDisplay } from './components/TimerDisplay';
import { AudioUploader } from './components/AudioUploader';
import { ThemeToggle } from './components/ThemeToggle';
import { FullscreenToggle } from './components/FullscreenToggle';
import { CompletionModal } from './components/CompletionModal';
import { EXAM_PRESETS } from './constants';
import type { Section, TimerState, ExamType, AudioFile, AlertSound } from './types';

const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const savedTheme = localStorage.getItem('theme');
    return (savedTheme === 'dark' || (savedTheme === null && window.matchMedia('(prefers-color-scheme: dark)').matches)) ? 'dark' : 'light';
  });
  
  const [examType, setExamType] = useState<ExamType>('IELTS');
  const [sections, setSections] = useState<Section[]>(EXAM_PRESETS.IELTS);
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(sections[0].duration * 60);
  const [timerState, setTimerState] = useState<TimerState>('idle');
  const [currentAudioIndex, setCurrentAudioIndex] = useState(0);
  const [customAlertSound, setCustomAlertSound] = useState<AlertSound | null>(null);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const timerIntervalRef = useRef<number | null>(null);
  const alertAudioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);
  
  const loadSavedConfig = useCallback(() => {
    const savedConfig = localStorage.getItem('examConfig');
    if (savedConfig) {
      try {
        const { type, sections: savedSections } = JSON.parse(savedConfig);
        // Reset audio files on load as they can't be persisted reliably
        const sanitizedSections = savedSections.map((s: Section) => ({ ...s, audioFiles: [] }));
        setExamType(type);
        setSections(sanitizedSections);
        setTimeLeft(sanitizedSections[0].duration * 60);
      } catch (error) {
        console.error("Failed to parse saved config:", error);
        localStorage.removeItem('examConfig');
      }
    }
  }, []);
  
  useEffect(() => {
    loadSavedConfig();
  }, [loadSavedConfig]);
  
  const saveConfig = useCallback(() => {
    localStorage.setItem('examConfig', JSON.stringify({ type: examType, sections }));
  }, [examType, sections]);

  const resetTimer = useCallback(() => {
    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    const firstSectionDuration = sections[0]?.duration * 60 || 0;
    setTimeLeft(firstSectionDuration);
    setCurrentSectionIndex(0);
    setCurrentAudioIndex(0);
    setTimerState('idle');
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current.src = '';
    }
  }, [sections]);
  
  useEffect(() => {
    resetTimer();
    saveConfig();
  }, [examType, sections, resetTimer, saveConfig]);

  const handleNextSection = useCallback(() => {
    setCurrentAudioIndex(0);
    if (audioRef.current) audioRef.current.pause();

    if (currentSectionIndex < sections.length - 1) {
      const nextIndex = currentSectionIndex + 1;
      setCurrentSectionIndex(nextIndex);
      setTimeLeft(sections[nextIndex].duration * 60);
      setTimerState(ts => (ts === 'idle' || ts === 'paused' ? 'paused' : 'running'));
    } else {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      setTimerState('finished');
    }
  }, [currentSectionIndex, sections]);

  useEffect(() => {
    const handleAudioEnded = () => {
      setCurrentAudioIndex(prevIndex => prevIndex + 1);
    };

    if (timerState === 'running') {
      const currentSection = sections[currentSectionIndex];
      const currentAudioFile = currentSection?.audioFiles[currentAudioIndex];

      if (currentAudioFile && audioRef.current) {
        if (audioRef.current.src !== currentAudioFile.url) {
            audioRef.current.src = currentAudioFile.url;
        }
        audioRef.current.play().catch(e => console.error("Audio play failed:", e));
        audioRef.current.addEventListener('ended', handleAudioEnded);
      }
      
      timerIntervalRef.current = window.setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleNextSection();
            return 0;
          }
          if (prev === 301) { // 5 minutes alert
            if (alertAudioRef.current) {
                alertAudioRef.current.src = customAlertSound?.url ?? 'data:audio/wav;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YU'+Array(3e4).join('1212');
                alertAudioRef.current.play().catch(e => console.error("Alert sound failed", e));
            }
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      if (timerState === 'paused' && audioRef.current) {
        audioRef.current.pause();
      }
    }
    
    return () => {
      if (audioRef.current) {
        audioRef.current.removeEventListener('ended', handleAudioEnded);
      }
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, [timerState, currentSectionIndex, sections, handleNextSection, currentAudioIndex, customAlertSound]);

  const handleStartPause = () => {
    if (timerState === 'running') {
      setTimerState('paused');
    } else {
      setTimerState('running');
    }
  };
  
  const handleReset = () => {
    resetTimer();
  };
  
  const handleSectionUpdate = (index: number, newDuration: number) => {
    const updatedSections = [...sections];
    updatedSections[index].duration = newDuration;
    setSections(updatedSections);
  };
  
  const handleAudioAdd = (files: FileList) => {
    const newAudioFiles: AudioFile[] = Array.from(files).map(file => ({
        id: `${Date.now()}-${file.name}`,
        file,
        url: URL.createObjectURL(file),
    }));

    const updatedSections = [...sections];
    const currentSection = updatedSections[currentSectionIndex];

    currentSection.audioFiles = [...currentSection.audioFiles, ...newAudioFiles];
    setSections(updatedSections);
  };

  const handleAudioRemove = (fileId: string) => {
      const updatedSections = [...sections];
      const currentSection = updatedSections[currentSectionIndex];
      const fileToRemove = currentSection.audioFiles.find(f => f.id === fileId);
      if (fileToRemove) {
          URL.revokeObjectURL(fileToRemove.url);
      }
      currentSection.audioFiles = currentSection.audioFiles.filter(f => f.id !== fileId);
      setSections(updatedSections);
  };

  const handleAudioReorder = (reorderedFiles: AudioFile[]) => {
      const updatedSections = [...sections];
      updatedSections[currentSectionIndex].audioFiles = reorderedFiles;
      setSections(updatedSections);
  };

  const handleExamTypeChange = (type: ExamType) => {
    setExamType(type);
    setSections(EXAM_PRESETS[type]);
  };

  const handleAlertSoundChange = (file: File | null) => {
    if (customAlertSound) {
        URL.revokeObjectURL(customAlertSound.url);
    }
    if (file) {
        setCustomAlertSound({
            file,
            url: URL.createObjectURL(file),
        });
    } else {
        setCustomAlertSound(null);
    }
  };

  const totalDuration = sections.reduce((acc, section) => acc + section.duration, 0);

  return (
    <div className="bg-navy-light dark:bg-navy-deep min-h-screen text-navy-deep dark:text-navy-light font-sans transition-colors duration-300">
      <div className="container mx-auto p-4 md:p-8">
        <header className="flex justify-between items-center mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-accent-main dark:text-accent-light">Exam Timer Pro</h1>
          <div className="flex items-center space-x-2">
            <FullscreenToggle />
            <ThemeToggle theme={theme} setTheme={setTheme} />
          </div>
        </header>
        
        <main className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <ExamSetup 
              examType={examType}
              setExamType={handleExamTypeChange}
              sections={sections}
              currentSectionIndex={currentSectionIndex}
              onSectionUpdate={handleSectionUpdate}
              customAlertSound={customAlertSound}
              onAlertSoundChange={handleAlertSoundChange}
              alertAudioRef={alertAudioRef}
            />
          </div>
          
          <div className="lg:col-span-2">
            <TimerDisplay
              sections={sections}
              currentSectionIndex={currentSectionIndex}
              timeLeft={timeLeft}
              timerState={timerState}
              onStartPause={handleStartPause}
              onNext={handleNextSection}
              onReset={handleReset}
            />
          </div>
          
          <div className="lg:col-span-1">
            {sections[currentSectionIndex]?.hasAudio && (
              <AudioUploader
                section={sections[currentSectionIndex]}
                onAudioAdd={handleAudioAdd}
                onAudioRemove={handleAudioRemove}
                onAudioReorder={handleAudioReorder}
                audioRef={audioRef}
              />
            )}
          </div>
        </main>
      </div>
      {timerState === 'finished' && <CompletionModal totalTime={totalDuration} onReset={handleReset} />}
      <audio ref={audioRef} className="hidden" />
      <audio ref={alertAudioRef} className="hidden" />
    </div>
  );
};

export default App;
