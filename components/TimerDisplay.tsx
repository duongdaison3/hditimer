import React from 'react';
import type { Section, TimerState } from '../types';

interface TimerDisplayProps {
  sections: Section[];
  currentSectionIndex: number;
  timeLeft: number;
  timerState: TimerState;
  onStartPause: () => void;
  onNext: () => void;
  onReset: () => void;
}

const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

const PlayIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M7.5 5.625v12.75a.75.75 0 001.24.56l9-6.375a.75.75 0 000-1.12l-9-6.375a.75.75 0 00-1.24.56z" /></svg>
);
const PauseIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M6.75 5.25a.75.75 0 00-.75.75v12a.75.75 0 00.75.75h3a.75.75 0 00.75-.75v-12a.75.75 0 00-.75-.75h-3zm7.5 0a.75.75 0 00-.75.75v12a.75.75 0 00.75.75h3a.75.75 0 00.75-.75v-12a.75.75 0 00-.75-.75h-3z" /></svg>
);
const NextIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 010 1.972l-11.54 6.347a1.125 1.125 0 01-1.667-.986V5.653z" /><path d="M18.75 5.25a.75.75 0 00-1.5 0v13.5a.75.75 0 001.5 0V5.25z" /></svg>
);
const ResetIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}><path fillRule="evenodd" d="M4.755 10.059a7.5 7.5 0 0112.548-3.364l1.903 1.903h-4.5a.75.75 0 00-.75.75v4.5l1.903-1.903a5.997 5.997 0 00-9.664 2.56c.096.241.24.463.4.656a.75.75 0 01-1.12 1.004A7.497 7.497 0 014.755 10.059zM19.245 13.941A7.5 7.5 0 0111.5 21.625a7.497 7.497 0 01-7.5-7.502 7.5 7.5 0 01.554-2.887.75.75 0 111.458.554A5.997 5.997 0 0011.5 20.125a5.997 5.997 0 005.86-4.813.75.75 0 011.489.229z" clipRule="evenodd" /></svg>
);


export const TimerDisplay: React.FC<TimerDisplayProps> = ({
  sections,
  currentSectionIndex,
  timeLeft,
  timerState,
  onStartPause,
  onNext,
  onReset,
}) => {
  const currentSection = sections[currentSectionIndex];
  const sectionDuration = currentSection?.duration * 60 || 1;
  const progress = (sectionDuration - timeLeft) / sectionDuration;
  
  const circumference = 2 * Math.PI * 140;
  const strokeDashoffset = circumference * (1 - progress);

  const isLowTime = timeLeft <= 300 && timerState === 'running';

  return (
    <div className="bg-white dark:bg-navy-dark shadow-lg rounded-xl p-6 flex flex-col items-center justify-center h-full">
      <h2 className="text-2xl md:text-3xl font-semibold mb-2 text-center text-navy-deep dark:text-white">
        {currentSection?.name || 'Exam Finished'}
      </h2>
      <p className="text-gray-500 dark:text-gray-400 mb-6">
        Section {currentSectionIndex + 1} of {sections.length}
      </p>

      <div className="relative w-80 h-80 mb-6">
        <svg className="w-full h-full" viewBox="0 0 300 300">
          <circle
            cx="150"
            cy="150"
            r="140"
            strokeWidth="12"
            className="stroke-navy-medium dark:stroke-gray-700"
            fill="transparent"
          />
          <circle
            cx="150"
            cy="150"
            r="140"
            strokeWidth="12"
            strokeLinecap="round"
            className={`transition-all duration-500 ease-linear ${isLowTime ? 'stroke-red-500' : 'stroke-accent-main dark:stroke-accent-light'}`}
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform="rotate(-90 150 150)"
          />
        </svg>
        <div className={`absolute inset-0 flex items-center justify-center font-mono text-6xl font-bold transition-colors duration-500 ${isLowTime ? 'text-red-500 animate-breathing-glow' : 'text-navy-deep dark:text-white'}`}>
          {formatTime(timeLeft)}
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <button onClick={onReset} className="p-3 rounded-full bg-navy-light dark:bg-navy-deep/50 hover:bg-navy-medium dark:hover:bg-navy-deep transition-colors" aria-label="Reset Timer">
          <ResetIcon className="h-6 w-6" />
        </button>
        <button onClick={onStartPause} className="px-8 py-4 rounded-full bg-accent-main dark:bg-accent-light text-white dark:text-navy-deep font-bold text-lg flex items-center space-x-2 hover:opacity-90 transition-opacity" aria-label={timerState === 'running' ? 'Pause Timer' : 'Start Timer'}>
          {timerState === 'running' ? <PauseIcon className="h-6 w-6"/> : <PlayIcon className="h-6 w-6" />}
          <span>{timerState === 'running' ? 'Pause' : (timerState === 'paused' ? 'Resume' : 'Start')}</span>
        </button>
        <button onClick={onNext} disabled={currentSectionIndex >= sections.length - 1} className="p-3 rounded-full bg-navy-light dark:bg-navy-deep/50 hover:bg-navy-medium dark:hover:bg-navy-deep transition-colors disabled:opacity-50 disabled:cursor-not-allowed" aria-label="Next Section">
          <NextIcon className="h-6 w-6" />
        </button>
      </div>
      <style>{`
        @keyframes breathing-glow {
          0%, 100% {
            transform: scale(1);
            text-shadow: 0 0 5px rgba(239, 68, 68, 0.2);
          }
          50% {
            transform: scale(1.01);
            text-shadow: 0 0 15px rgba(239, 68, 68, 0.5);
          }
        }
        .animate-breathing-glow {
          animation: breathing-glow 2.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};