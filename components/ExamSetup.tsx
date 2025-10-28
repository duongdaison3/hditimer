
import React, { useRef } from 'react';
import { EXAM_PRESETS } from '../constants';
import type { Section, ExamType, AlertSound } from '../types';

const MusicNoteIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2.25a.75.75 0 01.75.75v10.5a2.25 2.25 0 11-1.5-2.063V3a.75.75 0 01.75-.75z" />
    <path d="M9.75 15.375c.343.43.786.813 1.285 1.14 1.498.97 3.473 1.233 5.222.813.535-.14 1.03-.393 1.483-.734a.75.75 0 00-1.022-1.096c-.36.273-.746.49-1.15.64-1.41.52-3.14.3-4.32-.51-.43-.3-.82-.67-1.14-1.08a.75.75 0 10-1.096 1.022z" />
    <path d="M4.5 5.25a.75.75 0 00-.75.75v10.5a.75.75 0 001.5 0v-10.5a.75.75 0 00-.75-.75z" />
  </svg>
);
const XCircleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm-1.72 6.97a.75.75 0 10-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 101.06 1.06L12 13.06l1.72 1.72a.75.75 0 101.06-1.06L13.06 12l1.72-1.72a.75.75 0 10-1.06-1.06L12 10.94l-1.72-1.72z" clipRule="evenodd" />
  </svg>
);

interface ExamSetupProps {
  examType: ExamType;
  setExamType: (type: ExamType) => void;
  sections: Section[];
  currentSectionIndex: number;
  onSectionUpdate: (index: number, newDuration: number) => void;
  customAlertSound: AlertSound | null;
  onAlertSoundChange: (file: File | null) => void;
  alertAudioRef: React.RefObject<HTMLAudioElement>;
}

export const ExamSetup: React.FC<ExamSetupProps> = ({
  examType,
  setExamType,
  sections,
  currentSectionIndex,
  onSectionUpdate,
  customAlertSound,
  onAlertSoundChange,
  alertAudioRef,
}) => {
  const alertFileInputRef = useRef<HTMLInputElement>(null);

  const handleAlertFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onAlertSoundChange(file);
    }
    e.target.value = ''; // Reset input
  };

  const handleRemoveAlert = () => {
    onAlertSoundChange(null);
  };

  const handleTestAlert = () => {
    if (alertAudioRef.current) {
        alertAudioRef.current.src = customAlertSound?.url ?? 'data:audio/wav;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YU'+Array(3e4).join('1212');
        alertAudioRef.current.play().catch(e => console.error("Test alert sound failed", e));
    }
  };

  return (
    <div className="bg-white dark:bg-navy-dark shadow-lg rounded-xl p-6 h-full">
      <h2 className="text-xl font-bold mb-4 text-navy-deep dark:text-white">Exam Configuration</h2>
      
      <div className="mb-6">
        <label htmlFor="exam-type" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Select Exam
        </label>
        <select
          id="exam-type"
          value={examType}
          onChange={(e) => setExamType(e.target.value as ExamType)}
          className="w-full bg-navy-light dark:bg-navy-deep border border-navy-medium dark:border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-2 focus:ring-accent-main dark:focus:ring-accent-light text-navy-deep dark:text-white"
        >
          {Object.keys(EXAM_PRESETS).map((key) => (
            <option key={key} value={key}>{key}</option>
          ))}
        </select>
      </div>
      
      <div>
        <h3 className="text-lg font-semibold mb-3 text-navy-deep dark:text-white">Sections</h3>
        <ul className="space-y-3">
          {sections.map((section, index) => (
            <li
              key={index}
              className={`p-3 rounded-lg transition-all duration-300 ${
                index === currentSectionIndex
                  ? 'bg-accent-main/20 dark:bg-accent-light/20 ring-2 ring-accent-main dark:ring-accent-light'
                  : 'bg-navy-light dark:bg-navy-deep/50'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className="font-medium text-navy-deep dark:text-white">{section.name}</span>
                <div className="flex items-center space-x-2">
                  <input
                    type="number"
                    value={section.duration}
                    onChange={(e) => onSectionUpdate(index, parseInt(e.target.value, 10))}
                    className="w-16 text-right bg-transparent dark:text-white rounded-md border-0 focus:ring-2 focus:ring-inset focus:ring-accent-main p-1"
                    aria-label={`${section.name} duration in minutes`}
                  />
                  <span className="text-sm text-gray-500 dark:text-gray-400">min</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 pt-6 border-t border-navy-medium dark:border-gray-700">
        <h3 className="text-lg font-semibold mb-3 text-navy-deep dark:text-white">Alert Sound (5 min)</h3>
        <input
          type="file"
          accept="audio/mp3,audio/wav"
          ref={alertFileInputRef}
          onChange={handleAlertFileSelect}
          className="hidden"
          aria-label="Upload custom alert sound"
        />
        {customAlertSound ? (
          <div className="bg-navy-light dark:bg-navy-deep/50 p-2 rounded-md flex items-center justify-between text-sm">
            <span className="truncate" title={customAlertSound.file.name}>{customAlertSound.file.name}</span>
            <button onClick={handleRemoveAlert} className="p-1 text-gray-400 hover:text-red-500" aria-label="Remove custom alert sound">
              <XCircleIcon className="h-5 w-5" />
            </button>
          </div>
        ) : (
          <p className="text-sm text-gray-500 dark:text-gray-400">Using default alert sound.</p>
        )}
        <div className="flex space-x-2 mt-2">
          <button
            onClick={() => alertFileInputRef.current?.click()}
            className="flex-1 py-2 px-3 text-sm bg-navy-light dark:bg-navy-deep/50 hover:bg-navy-medium dark:hover:bg-navy-deep rounded-md transition-colors"
          >
            {customAlertSound ? 'Change Sound' : 'Upload Sound'}
          </button>
          <button
            onClick={handleTestAlert}
            className="flex-1 py-2 px-3 text-sm bg-navy-light dark:bg-navy-deep/50 hover:bg-navy-medium dark:hover:bg-navy-deep rounded-md transition-colors flex items-center justify-center space-x-2"
          >
            <MusicNoteIcon className="h-4 w-4" />
            <span>Test</span>
          </button>
        </div>
      </div>

    </div>
  );
};
